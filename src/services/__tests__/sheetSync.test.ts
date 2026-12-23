import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  fetchLiveCatalog,
  mapProductsFromRows,
  mapStoreInfoFromRows,
  mergeSheetWithFallback,
  parseGvizResponse,
  resolveImageUrl,
} from '@/services/sheetSync';

describe('sheetSync', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it('normalizes Google Drive sharing links to direct lh3 URLs', () => {
    expect(
      resolveImageUrl(
        'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOp/view?usp=sharing',
      ),
    ).toBe('https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOp');

    expect(
      resolveImageUrl('https://drive.google.com/open?id=99887766'),
    ).toBe('https://lh3.googleusercontent.com/d/99887766');

    expect(resolveImageUrl('/images/products/samsung-tv-55.jpg')).toBe(
      '/images/products/samsung-tv-55.jpg',
    );
    expect(resolveImageUrl('   ')).toBe('/images/storefront.jpg');
    expect(resolveImageUrl('', 'am-thanh')).toBe(
      '/images/products/am-thanh-karaoke.jpg',
    );
    expect(
      resolveImageUrl(
        'https://cdn-images.kiotviet.vn/a/1.jpg,https://cdn-images.kiotviet.vn/a/2.jpg',
      ),
    ).toBe('https://cdn-images.kiotviet.vn/a/1.jpg');
  });

  it('parses gviz JSON when headers are in cols[].label including expanded washer/purifier columns', () => {
    const raw = `/*O_o*/\ngoogle.visualization.Query.setResponse({"status":"ok","table":{"cols":[{"label":"id"},{"label":"name"},{"label":"category"},{"label":"brand"},{"label":"sale_price"},{"label":"is_reference_price"},{"label":"highlights"},{"label":"active"},{"label":"household_size"},{"label":"washer_type"},{"label":"washer_capacity_kg"}],"rows":[{"c":[{"v":"mg-test"},{"v":"Máy giặt test"},{"v":"may-giat"},{"v":"Samsung"},{"v":8490000},{"v":"TRUE"},{"v":"Inverter|Êm"},{"v":"TRUE"},{"v":"4-5"},{"v":"long-ngang"},{"v":9.5}]},{"c":[{"v":"tv-2"},{"v":"TV Hidden"},{"v":"tivi"},{"v":"LG"},{"v":null},{"v":"FALSE"},{"v":""},{"v":"FALSE"},{"v":""},{"v":""},{"v":null}]}]}});`;

    const rows = parseGvizResponse(raw);
    expect(rows).toHaveLength(2);

    const products = mapProductsFromRows(rows);
    expect(products).toHaveLength(1);
    expect(products[0].id).toBe('mg-test');
    expect(products[0].salePrice).toBe(8490000);
    expect(products[0].isReferencePrice).toBe(true);
    expect(products[0].householdSize).toBe('4-5');
    expect(products[0].washerType).toBe('long-ngang');
    expect(products[0].washerCapacityKg).toBe(9.5);
    expect(products[0].highlights).toEqual(['Inverter', 'Êm']);
  });

  it('parses gviz JSON when headers sit in first data row', () => {
    const raw = `google.visualization.Query.setResponse({"status":"ok","table":{"cols":[{"label":""},{"label":""}],"rows":[{"c":[{"v":"key"},{"v":"value"}]},{"c":[{"v":"address"},{"v":"Hồng Thuận, Giao Hoà"}]}]}});`;

    const rows = parseGvizResponse(raw);
    const info = mapStoreInfoFromRows(rows);
    expect(info.address).toBe('Hồng Thuận, Giao Hoà');
  });

  it('falls back cleanly to FALLBACK_CATALOG when fetch fails (e.g. private sheet)', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('HTTP 403'));

    const bundle = await fetchLiveCatalog({ forceRefresh: true });
    expect(bundle.source).toBe('fallback');
    expect(bundle.products.length).toBeGreaterThanOrEqual(10);
    expect(bundle.storeInfo.hotlinePrimary).toBe('0912 894 260');
  });

  it('recovers household_size when Google Sheets auto-converts 4-5 or 2-3 to a Date literal', () => {
    const raw = `google.visualization.Query.setResponse({"status":"ok","table":{"cols":[{"label":"id"},{"label":"name"},{"label":"category"},{"label":"household_size"}],"rows":[{"c":[{"v":"mln-mutosi-11"},{"v":"Máy lọc nước Mutosi 11 lõi"},{"v":"may-loc-nuoc"},{"v":"Date(2026,4,4)"}]},{"c":[{"v":"mln-mini"},{"v":"Máy mini"},{"v":"may-loc-nuoc"},{"v":"Date(2026,2,2)"}]}]}});`;

    const products = mapProductsFromRows(parseGvizResponse(raw));
    expect(products[0].householdSize).toBe('4-5');
    expect(products[1].householdSize).toBe('2-3');
  });

  it('merges missing fallback items without re-enabling items marked inactive in Sheet', () => {
    const rawRows = [
      { id: 'item-1', active: 'TRUE' },
      { id: 'item-disabled', active: 'FALSE' },
    ];
    const sheetItems = [{ id: 'item-1', sortOrder: 1, active: true }];
    const fallbackItems = [
      { id: 'item-1', sortOrder: 1, active: true },
      { id: 'item-disabled', sortOrder: 2, active: true },
      { id: 'item-new', sortOrder: 3, active: true },
    ];

    const merged = mergeSheetWithFallback(sheetItems, rawRows, fallbackItems);
    expect(merged.map((i) => i.id)).toEqual(['item-1', 'item-new']);
  });
});
