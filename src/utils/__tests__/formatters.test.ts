import { describe, expect, it } from 'vitest';
import { FALLBACK_CATALOG } from '@/data/fallbackCatalog';
import { filterProducts, getAvailableBrands } from '@/utils/catalogFilter';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsUrl,
  buildProductInquiryText,
  buildTelUrl,
  buildZaloUrl,
  calculateDiscountPercent,
  calculateInstallment,
  evaluateSpaceFit,
  formatDimensionValue,
  formatVnd,
  normalizeVietnamese,
} from '@/utils/formatters';

describe('formatters, space-fit & catalogFilter', () => {
  it('formats VND currency and cm/mm dimensions accurately', () => {
    expect(formatVnd(8980000)).toBe('8.980.000đ');
    expect(formatVnd(3980000)).toBe('3.980.000đ');
    expect(formatDimensionValue(123, 'cm')).toBe('123 cm');
    expect(formatDimensionValue(123.5, 'mm')).toBe('1235 mm');
  });

  it('evaluates space fit for fit, tight, and no-fit cases', () => {
    const tv = FALLBACK_CATALOG.products[0];
    expect(
      evaluateSpaceFit(tv.dimensionsCm, tv.clearanceCm, {
        width: 150,
        height: 95,
        depth: 40,
      }).status,
    ).toBe('fit');

    expect(
      evaluateSpaceFit(tv.dimensionsCm, tv.clearanceCm, {
        width: 125,
        height: 85,
        depth: 30,
      }).status,
    ).toBe('tight');

    expect(
      evaluateSpaceFit(tv.dimensionsCm, tv.clearanceCm, {
        width: 110,
        height: 85,
        depth: 30,
      }).status,
    ).toBe('no-fit');
  });

  it('calculates discount percent and installment 0% accurately', () => {
    expect(calculateDiscountPercent(12990000, 8980000)).toBe(30.9);
    expect(calculateDiscountPercent(7340000, 3980000)).toBe(45.8);
    expect(calculateDiscountPercent(undefined, 1000000)).toBeNull();

    const plan = calculateInstallment(8980000, 20, 6);
    expect(plan.downPayment).toBe(1796000);
    expect(plan.financedAmount).toBe(7184000);
    expect(plan.monthlyPayment).toBe(1197333);
  });

  it('normalizes Vietnamese text and builds URLs', () => {
    expect(normalizeVietnamese('Điện Máy Ngọc Thành - Đỏ')).toBe(
      'dien may ngoc thanh - do',
    );
    expect(buildTelUrl('0912 894 260')).toBe('tel:0912894260');
    expect(buildZaloUrl('0912 894 260')).toBe('https://zalo.me/0912894260');

    const officialMapsUrl = FALLBACK_CATALOG.storeInfo.mapsQuery;
    expect(buildGoogleMapsUrl(officialMapsUrl)).toBe(officialMapsUrl);
    expect(buildGoogleMapsEmbedUrl(officialMapsUrl)).toBe(
      'https://maps.google.com/maps?cid=3892499658753420306&hl=vi&z=17&ie=UTF8&iwloc=B&output=embed',
    );
    expect(
      buildGoogleMapsUrl('Thôn Hồng Thuận, Xã Giao Hoà, Tỉnh Ninh Bình'),
    ).toContain('google.com/maps/search/');
    expect(
      buildGoogleMapsEmbedUrl('https://www.google.com/maps/@20.2650369,106.4909848,17z'),
    ).toContain('q=20.2650369,106.4909848');

    const tv = FALLBACK_CATALOG.products[0];
    const msg = buildProductInquiryText(tv);
    expect(msg).toContain('Samsung Smart Tivi 55 Inch 4K');
    expect(msg).toContain('7.999.000đ');
  });

  it('filters catalog across categories, AC search, and price sorting', () => {
    const byQuery = filterProducts(FALLBACK_CATALOG.products, {
      category: 'all',
      brand: 'all',
      query: 'dieu hoa',
      pricedOnly: false,
      installmentOnly: false,
    });
    expect(byQuery.map((p) => p.id)).toContain('dh-inverter-9000');

    const sortedPriced = filterProducts(FALLBACK_CATALOG.products, {
      category: 'all',
      brand: 'all',
      query: '',
      pricedOnly: true,
      installmentOnly: false,
      sortBy: 'price-asc',
    });
    expect(sortedPriced.length).toBeGreaterThanOrEqual(10);
    for (let i = 1; i < sortedPriced.length; i++) {
      expect(sortedPriced[i].salePrice!).toBeGreaterThanOrEqual(
        sortedPriced[i - 1].salePrice!,
      );
    }

    const brands = getAvailableBrands(FALLBACK_CATALOG.products, 'tivi');
    expect(brands).toEqual(
      expect.arrayContaining(['Samsung', 'LG', 'Sony', 'Toshiba', 'TCL', 'Hisense']),
    );
  });

  it('filters expanded Washer and Water Purifier specs, price ranges, and household sizes', () => {
    const washersGiatSay = filterProducts(FALLBACK_CATALOG.products, {
      category: 'may-giat',
      brand: 'all',
      query: '',
      pricedOnly: false,
      installmentOnly: false,
      washerType: 'giat-say',
    });
    expect(washersGiatSay.map((p) => p.id)).toEqual(
      expect.arrayContaining(['mg-giat-say-2in1', 'kv-sp004902', 'kv-sp004878']),
    );

    const largeWashers = filterProducts(FALLBACK_CATALOG.products, {
      category: 'may-giat',
      brand: 'all',
      query: '',
      pricedOnly: false,
      installmentOnly: false,
      washerCapacityBand: 'over-11',
    });
    expect(largeWashers.map((p) => p.id)).toContain('mg-gia-dinh-lon-13kg');
    expect(largeWashers.every((p) => (p.washerCapacityKg ?? 0) > 11)).toBe(true);

    const underSinkPurifiers = filterProducts(FALLBACK_CATALOG.products, {
      category: 'may-loc-nuoc',
      brand: 'all',
      query: '',
      pricedOnly: false,
      installmentOnly: false,
      purifierInstallType: 'am-tu',
    });
    expect(underSinkPurifiers.map((p) => p.id)).toContain('mln-am-tu-de-gam');
    expect(
      underSinkPurifiers.every((p) => p.purifierInstallType === 'am-tu'),
    ).toBe(true);

    const hydrogenPurifiers = filterProducts(FALLBACK_CATALOG.products, {
      category: 'may-loc-nuoc',
      brand: 'all',
      query: '',
      pricedOnly: false,
      installmentOnly: false,
      purifierTech: 'hydrogen-ion-kiem',
    });
    expect(hydrogenPurifiers.map((p) => p.id)).toContain(
      'mln-hydrogen-ion-kiem',
    );
    expect(
      hydrogenPurifiers.every((p) => p.purifierTech === 'hydrogen-ion-kiem'),
    ).toBe(true);

    const under5M = filterProducts(FALLBACK_CATALOG.products, {
      category: 'may-loc-nuoc',
      brand: 'all',
      query: '',
      pricedOnly: false,
      installmentOnly: false,
      priceRange: 'under-5',
    });
    expect(under5M.every((p) => (p.salePrice ?? 0) < 5000000)).toBe(true);
    expect(under5M.map((p) => p.id)).toContain('mln-mutosi-11');

    const family6Plus = filterProducts(FALLBACK_CATALOG.products, {
      category: 'all',
      brand: 'all',
      query: '',
      pricedOnly: false,
      installmentOnly: false,
      householdSize: '6+',
    });
    expect(family6Plus.map((p) => p.id)).toEqual(
      expect.arrayContaining([
        'mln-hydrogen-ion-kiem',
        'mg-gia-dinh-lon-13kg',
      ]),
    );
    expect(family6Plus.every((p) => p.householdSize === '6+')).toBe(true);
  });

  it('includes newly added promo products with accurate pricing and cooler specs', () => {
    expect(FALLBACK_CATALOG.products).toHaveLength(1086);
    expect(FALLBACK_CATALOG.posters).toHaveLength(20);

    const dm103 = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'gd-daikiosan-dm103',
    );
    expect(dm103?.salePrice).toBe(3190000);
    expect(dm103?.listPrice).toBe(5000000);

    const dm105 = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'gd-daikiosan-dm105',
    );
    expect(dm105?.salePrice).toBe(4900000);

    const toshiba461 = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'tl-toshiba-sbs-461',
    );
    expect(toshiba461?.salePrice).toBe(10900000);

    const panasonicWasher = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'kv-sp046245',
    );
    expect(panasonicWasher?.salePrice).toBe(5970000);
    expect(panasonicWasher?.brand).toBe('Panasonic');

    const dm208 = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'gd-daikiosan-dm208',
    );
    expect(dm208?.salePrice).toBe(6600000);
    expect(dm208?.dimensionsCm).toEqual({ width: 64.5, height: 131.5, depth: 44 });
    expect(dm208?.weightKg).toBe(19.5);

    const dm206 = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'gd-daikiosan-dm206',
    );
    expect(dm206?.salePrice).toBe(16300000);
    expect(dm206?.dimensionsCm).toEqual({ width: 71.5, height: 195, depth: 44.5 });

    const dm101 = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'gd-daikiosan-dm101',
    );
    expect(dm101?.salePrice).toBe(3600000);

    const sunhouse = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'bep-sunhouse-doi',
    );
    expect(sunhouse?.salePrice).toBe(2780000);
    expect(sunhouse?.listPrice).toBe(5590000);

    const panasonicAc = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'dh-panasonic-ru12akh',
    );
    expect(panasonicAc?.salePrice).toBe(12390000);
  });
});
