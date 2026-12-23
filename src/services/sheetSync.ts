import { SHEET_CONFIG } from '@/config/sheetConfig';
import { FALLBACK_CATALOG } from '@/data/fallbackCatalog';
import {
  CATEGORY_META,
  type CatalogBundle,
  type CategoryId,
  type DiagramType,
  type HeroBanner,
  type HouseholdSize,
  type InstallationClearance,
  type Product,
  type ProductDimensions,
  type PromoPoster,
  type PurifierInstallType,
  type PurifierTech,
  type StoreInfo,
  type WasherType,
} from '@/types/catalog';

interface GvizCell {
  v?: string | number | boolean | null;
}

interface GvizCol {
  label?: string;
}

interface GvizPayload {
  status?: string;
  table?: {
    cols?: GvizCol[];
    rows?: Array<{ c?: Array<GvizCell | null> }>;
  };
}

export type SheetRow = Record<string, string | number | boolean | null>;

const VALID_CATEGORIES = new Set<CategoryId>(CATEGORY_META.map((c) => c.id));

const DEFAULT_DIAGRAM_BY_CATEGORY: Record<CategoryId, DiagramType> = {
  tivi: 'tv',
  'am-thanh': 'appliance',
  'tu-lanh': 'fridge',
  'may-giat': 'washer',
  'dieu-hoa': 'ac',
  'may-loc-nuoc': 'purifier',
  'bep-hut-mui': 'cooktop',
  'ghe-massage': 'massage',
  'gia-dung': 'appliance',
  'phu-kien': 'appliance',
};

const DEFAULT_CATEGORY_IMAGE: Record<CategoryId, string> = {
  tivi: '/images/products/samsung-tv-55.jpg',
  'am-thanh': '/images/products/am-thanh-karaoke.jpg',
  'tu-lanh': '/images/products/tu-lanh-2-canh.jpg',
  'may-giat': '/images/products/may-giat-cua-truoc.jpg',
  'dieu-hoa': '/images/products/dieu-hoa-inverter.jpg',
  'may-loc-nuoc': '/images/products/mutosi-11-loi.jpg',
  'bep-hut-mui': '/images/products/bep-tu-hut-mui.jpg',
  'ghe-massage': '/images/products/daikiosan-ghe-massage.jpg',
  'gia-dung': '/images/products/gia-dung-bep.jpg',
  'phu-kien': '/images/products/camera-ket-phu-kien.jpg',
};

const DEFAULT_SPECS_BY_CATEGORY: Record<
  CategoryId,
  {
    dimensionsCm: ProductDimensions;
    clearanceCm: InstallationClearance;
    weightKg: number;
    capacityOrSize: string;
    powerSpec: string;
  }
> = {
  tivi: {
    dimensionsCm: { width: 123, height: 78, depth: 25 },
    clearanceCm: { top: 10, sides: 10, back: 8 },
    weightKg: 14.5,
    capacityOrSize: '55 Inch 4K',
    powerSpec: '145W • 4K UHD',
  },
  'tu-lanh': {
    dimensionsCm: { width: 65, height: 170, depth: 66 },
    clearanceCm: { top: 10, sides: 5, back: 10 },
    weightKg: 65,
    capacityOrSize: '300 – 450 Lít',
    powerSpec: 'Inverter tiết kiệm điện',
  },
  'may-giat': {
    dimensionsCm: { width: 60, height: 85, depth: 58 },
    clearanceCm: { top: 5, sides: 3, back: 10 },
    weightKg: 65,
    capacityOrSize: '9 – 10 kg',
    powerSpec: 'Inverter êm ái',
  },
  'dieu-hoa': {
    dimensionsCm: { width: 79, height: 28, depth: 20 },
    clearanceCm: { top: 15, sides: 15, back: 5 },
    weightKg: 9,
    capacityOrSize: '9.000 – 12.000 BTU',
    powerSpec: 'Inverter 5 sao',
  },
  'may-loc-nuoc': {
    dimensionsCm: { width: 32, height: 100, depth: 40 },
    clearanceCm: { top: 35, sides: 5, back: 10 },
    weightKg: 26,
    capacityOrSize: '10–11 lõi RO',
    powerSpec: '35W • Lọc RO trực tiếp',
  },
  'bep-hut-mui': {
    dimensionsCm: { width: 73, height: 7, depth: 43 },
    clearanceCm: { top: 65, sides: 5, back: 5 },
    weightKg: 11,
    capacityOrSize: 'Bếp đôi + Hút mùi 70 cm',
    powerSpec: '4400W Cảm ứng',
  },
  'ghe-massage': {
    dimensionsCm: { width: 76, height: 114, depth: 145 },
    clearanceCm: { top: 20, sides: 10, back: 25 },
    weightKg: 78,
    capacityOrSize: 'Toàn thân 4D',
    powerSpec: '150W Zero Gravity',
  },
  'gia-dung': {
    dimensionsCm: { width: 36, height: 34, depth: 34 },
    clearanceCm: { top: 20, sides: 10, back: 10 },
    weightKg: 6,
    capacityOrSize: 'Tiêu chuẩn gia đình',
    powerSpec: '700W – 1800W',
  },
  'am-thanh': {
    dimensionsCm: { width: 44, height: 22, depth: 35 },
    clearanceCm: { top: 15, sides: 10, back: 10 },
    weightKg: 10,
    capacityOrSize: 'Âm thanh Karaoke',
    powerSpec: 'Âm thanh sống động',
  },
  'phu-kien': {
    dimensionsCm: { width: 22, height: 15, depth: 12 },
    clearanceCm: { top: 10, sides: 5, back: 5 },
    weightKg: 1.5,
    capacityOrSize: 'Chính hãng Ngọc Thành',
    powerSpec: 'Phụ kiện chuẩn hãng',
  },
};

const VALID_HOUSEHOLD_SIZES = new Set<HouseholdSize>(['2-3', '4-5', '6+']);

function toHouseholdSize(
  val: unknown,
  fallback?: HouseholdSize,
): HouseholdSize | undefined {
  const s = toStringValue(val);
  if (VALID_HOUSEHOLD_SIZES.has(s as HouseholdSize)) {
    return s as HouseholdSize;
  }
  const dateMatch = s.match(/^Date\(\d+,(\d+),(\d+)\)$/i);
  if (dateMatch) {
    const a = Number(dateMatch[1]) + 1;
    const b = Number(dateMatch[2]);
    const pair = `${Math.min(a, b)}-${Math.max(a, b)}`;
    if (pair === '2-3' || pair === '4-5') {
      return pair;
    }
    if (a === 5 && b === 4) return '4-5';
    if (a === 3 && b === 2) return '2-3';
  }
  return fallback;
}

export function resolveImageUrl(rawUrl: string, category?: CategoryId): string {
  const firstEntry =
    rawUrl
      .split(',')
      .map((part) => part.trim())
      .find((part) => part.length > 0) ?? '';
  if (!firstEntry) {
    return category ? DEFAULT_CATEGORY_IMAGE[category] : '/images/storefront.jpg';
  }

  const driveFileMatch = firstEntry.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveFileMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveFileMatch[1]}`;
  }

  const driveOpenMatch = firstEntry.match(
    /drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([^&]+)/i,
  );
  if (driveOpenMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveOpenMatch[1]}`;
  }

  return firstEntry;
}

function toStringValue(val: unknown): string {
  if (val === null || val === undefined) return '';
  return String(val).trim();
}

function toBooleanValue(val: unknown, defaultVal = false): boolean {
  if (typeof val === 'boolean') return val;
  const s = toStringValue(val).toLowerCase();
  if (!s) return defaultVal;
  return s === 'true' || s === '1' || s === 'yes' || s === 'có';
}

function toNumberValue(val: unknown): number | undefined {
  if (typeof val === 'number') {
    return Number.isFinite(val) && val > 0 ? val : undefined;
  }
  const raw = toStringValue(val);
  if (!raw) return undefined;
  const num = Number(raw.replace(',', '.'));
  if (Number.isFinite(num) && num > 0) return num;
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return undefined;
  const intVal = Number(digits);
  return Number.isFinite(intVal) && intVal > 0 ? intVal : undefined;
}

export function parseGvizResponse(rawText: string): SheetRow[] {
  const match = rawText.match(
    /google\.visualization\.Query\.setResponse\(([\s\S]*)\);?\s*$/,
  );
  const jsonText = match?.[1] ?? rawText;
  const payload = JSON.parse(jsonText) as GvizPayload;

  if (payload.status === 'error' || !payload.table) {
    throw new Error('Google Sheet response error');
  }

  const cols = payload.table.cols ?? [];
  const rows = payload.table.rows ?? [];
  if (rows.length === 0) return [];

  const colLabels = cols.map((c) => toStringValue(c.label).toLowerCase());
  const hasColumnLabels = colLabels.some((label) => label.length > 0);

  let headers = colLabels;
  let dataStartIndex = 0;

  if (!hasColumnLabels) {
    const firstRowCells = rows[0]?.c ?? [];
    headers = firstRowCells.map((cell) => toStringValue(cell?.v).toLowerCase());
    dataStartIndex = 1;
  }

  const result: SheetRow[] = [];
  for (let i = dataStartIndex; i < rows.length; i++) {
    const cells = rows[i]?.c ?? [];
    const record: SheetRow = {};
    let hasAnyValue = false;

    for (let colIdx = 0; colIdx < headers.length; colIdx++) {
      const header = headers[colIdx];
      if (!header) continue;
      const cell = cells[colIdx];
      const value = cell?.v ?? null;
      if (value !== null && toStringValue(value) !== '') {
        hasAnyValue = true;
      }
      record[header] = value;
    }

    if (hasAnyValue) {
      result.push(record);
    }
  }

  return result;
}

export function mapProductsFromRows(rows: SheetRow[]): Product[] {
  const fallbackById = new Map(
    FALLBACK_CATALOG.products.map((p) => [p.id, p]),
  );

  return rows
    .map((row, idx): Product | null => {
      const id = toStringValue(row.id);
      const name = toStringValue(row.name);
      const rawCat = toStringValue(row.category).toLowerCase() as CategoryId;
      if (!id || !name || !VALID_CATEGORIES.has(rawCat)) {
        return null;
      }

      const active = toBooleanValue(row.active, true);
      if (!active) return null;

      const highlightsRaw = toStringValue(row.highlights);
      const highlights = highlightsRaw
        ? highlightsRaw
            .split('|')
            .map((h) => h.trim())
            .filter(Boolean)
        : [];

      const fallbackItem = fallbackById.get(id);
      const catDefaults = DEFAULT_SPECS_BY_CATEGORY[rawCat];

      const width =
        toNumberValue(row.width_cm) ??
        fallbackItem?.dimensionsCm.width ??
        catDefaults.dimensionsCm.width;
      const height =
        toNumberValue(row.height_cm) ??
        fallbackItem?.dimensionsCm.height ??
        catDefaults.dimensionsCm.height;
      const depth =
        toNumberValue(row.depth_cm) ??
        fallbackItem?.dimensionsCm.depth ??
        catDefaults.dimensionsCm.depth;

      const clearanceTop =
        toNumberValue(row.clearance_top_cm) ??
        fallbackItem?.clearanceCm.top ??
        catDefaults.clearanceCm.top;
      const clearanceSides =
        toNumberValue(row.clearance_sides_cm) ??
        fallbackItem?.clearanceCm.sides ??
        catDefaults.clearanceCm.sides;
      const clearanceBack =
        toNumberValue(row.clearance_back_cm) ??
        fallbackItem?.clearanceCm.back ??
        catDefaults.clearanceCm.back;

      const householdVal = toHouseholdSize(
        row.household_size,
        fallbackItem?.householdSize,
      );
      const washerTypeVal = toStringValue(row.washer_type) || fallbackItem?.washerType;
      const purifierInstallVal =
        toStringValue(row.purifier_install_type) || fallbackItem?.purifierInstallType;
      const purifierTechVal =
        toStringValue(row.purifier_tech) || fallbackItem?.purifierTech;

      return {
        id,
        name,
        category: rawCat,
        brand: toStringValue(row.brand) || 'Nhiều hãng',
        listPrice: toNumberValue(row.list_price),
        salePrice: toNumberValue(row.sale_price),
        isReferencePrice: toBooleanValue(
          row.is_reference_price,
          fallbackItem?.isReferencePrice ?? false,
        ),
        discountLabel: toStringValue(row.discount_label) || undefined,
        warranty: toStringValue(row.warranty) || 'Bảo hành chính hãng',
        installment0: toBooleanValue(row.installment_0, false),
        gifts: toStringValue(row.gifts) || undefined,
        highlights,
        imageUrl: resolveImageUrl(toStringValue(row.image_url), rawCat),
        featured: toBooleanValue(row.featured, false),
        active,
        sortOrder: toNumberValue(row.sort_order) ?? idx + 1,
        diagramType:
          (toStringValue(row.diagram_type) as DiagramType) ||
          fallbackItem?.diagramType ||
          DEFAULT_DIAGRAM_BY_CATEGORY[rawCat],
        dimensionsCm: { width, height, depth },
        clearanceCm: {
          top: clearanceTop,
          sides: clearanceSides,
          back: clearanceBack,
        },
        weightKg:
          toNumberValue(row.weight_kg) ??
          fallbackItem?.weightKg ??
          catDefaults.weightKg,
        capacityOrSize:
          toStringValue(row.capacity_spec) ||
          fallbackItem?.capacityOrSize ||
          catDefaults.capacityOrSize,
        powerSpec:
          toStringValue(row.power_spec) ||
          fallbackItem?.powerSpec ||
          catDefaults.powerSpec,
        dimensionNote:
          toStringValue(row.dimension_note) || fallbackItem?.dimensionNote,
        householdSize: (householdVal || undefined) as HouseholdSize | undefined,
        washerType: (washerTypeVal || undefined) as WasherType | undefined,
        washerCapacityKg:
          toNumberValue(row.washer_capacity_kg) ?? fallbackItem?.washerCapacityKg,
        purifierInstallType: (purifierInstallVal || undefined) as
          | PurifierInstallType
          | undefined,
        purifierTech: (purifierTechVal || undefined) as PurifierTech | undefined,
        purifierStages:
          toNumberValue(row.purifier_stages) ?? fallbackItem?.purifierStages,
      };
    })
    .filter((item): item is Product => item !== null)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function mergeSheetWithFallback<
  T extends { id: string; sortOrder: number; active: boolean },
>(sheetItems: T[], rawRows: SheetRow[], fallbackItems: T[]): T[] {
  const presentInSheet = new Set(
    rawRows.map((row) => toStringValue(row.id)).filter(Boolean),
  );
  const missingItems = fallbackItems.filter(
    (item) => item.active && !presentInSheet.has(item.id),
  );
  if (missingItems.length === 0) return sheetItems;
  return [...missingItems, ...sheetItems].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );
}

export function mapBannersFromRows(rows: SheetRow[]): HeroBanner[] {
  const validThemes = new Set(['ocean-blue', 'royal-blue', 'sky-navy']);
  return rows
    .map((row, idx): HeroBanner | null => {
      const id = toStringValue(row.id);
      const title = toStringValue(row.title);
      if (!id || !title) return null;

      const active = toBooleanValue(row.active, true);
      if (!active) return null;

      const rawCat = toStringValue(row.cta_category).toLowerCase();
      const ctaCategory =
        rawCat === 'all' || VALID_CATEGORIES.has(rawCat as CategoryId)
          ? (rawCat as CategoryId | 'all')
          : 'all';

      const rawTheme = toStringValue(row.theme);
      const theme = validThemes.has(rawTheme)
        ? (rawTheme as HeroBanner['theme'])
        : 'ocean-blue';

      return {
        id,
        title,
        subtitle: toStringValue(row.subtitle),
        badge: toStringValue(row.badge) || 'ƯU ĐÃI',
        ctaText: toStringValue(row.cta_text) || 'Xem ngay',
        ctaCategory,
        imageUrl: resolveImageUrl(toStringValue(row.image_url)),
        theme,
        active,
        sortOrder: toNumberValue(row.sort_order) ?? idx + 1,
      };
    })
    .filter((item): item is HeroBanner => item !== null)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function mapPostersFromRows(rows: SheetRow[]): PromoPoster[] {
  return rows
    .map((row, idx): PromoPoster | null => {
      const id = toStringValue(row.id);
      const title = toStringValue(row.title);
      if (!id || !title) return null;

      const active = toBooleanValue(row.active, true);
      if (!active) return null;

      return {
        id,
        title,
        category: toStringValue(row.category) || 'Khuyến mãi',
        campaignNote: toStringValue(row.campaign_note),
        imageUrl: resolveImageUrl(toStringValue(row.image_url)),
        active,
        sortOrder: toNumberValue(row.sort_order) ?? idx + 1,
      };
    })
    .filter((item): item is PromoPoster => item !== null)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function mapStoreInfoFromRows(
  rows: SheetRow[],
  base: StoreInfo = FALLBACK_CATALOG.storeInfo,
): StoreInfo {
  const dict: Record<string, string> = {};
  for (const row of rows) {
    const key = toStringValue(row.key).toLowerCase();
    const value = toStringValue(row.value);
    if (key) {
      dict[key] = value;
    }
  }

  return {
    storeName: dict.store_name || base.storeName,
    tagline: dict.tagline || base.tagline,
    address: dict.address || base.address,
    hotlinePrimary: dict.hotline_primary || base.hotlinePrimary,
    hotlineSecondary: dict.hotline_secondary || base.hotlineSecondary,
    zaloPhone: dict.zalo_phone || base.zaloPhone,
    openingHours: dict.opening_hours || base.openingHours,
    facebookUrl: dict.facebook_url ?? base.facebookUrl,
    mapsQuery: dict.maps_query || base.mapsQuery,
    promoTicker: dict.promo_ticker || base.promoTicker,
  };
}

async function fetchSheetTab(
  spreadsheetId: string,
  tabName: string,
  timeoutMs: number,
): Promise<SheetRow[]> {
  const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(spreadsheetId)}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(tabName)}`;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const text = await res.text();
    return parseGvizResponse(text);
  } finally {
    window.clearTimeout(timer);
  }
}

export async function fetchLiveCatalog(options?: {
  forceRefresh?: boolean;
  spreadsheetId?: string;
}): Promise<CatalogBundle> {
  const spreadsheetId = options?.spreadsheetId ?? SHEET_CONFIG.spreadsheetId;

  if (!options?.forceRefresh && typeof window !== 'undefined') {
    try {
      const cachedRaw = sessionStorage.getItem(SHEET_CONFIG.cacheKey);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw) as {
          expiresAt: number;
          data: CatalogBundle;
        };
        if (cached.expiresAt > Date.now() && cached.data?.products?.length > 0) {
          return cached.data;
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  try {
    const [productRows, bannerRows, posterRows, storeRows] = await Promise.all([
      fetchSheetTab(
        spreadsheetId,
        SHEET_CONFIG.tabs.products,
        SHEET_CONFIG.requestTimeoutMs,
      ),
      fetchSheetTab(
        spreadsheetId,
        SHEET_CONFIG.tabs.banners,
        SHEET_CONFIG.requestTimeoutMs,
      ),
      fetchSheetTab(
        spreadsheetId,
        SHEET_CONFIG.tabs.posters,
        SHEET_CONFIG.requestTimeoutMs,
      ),
      fetchSheetTab(
        spreadsheetId,
        SHEET_CONFIG.tabs.storeInfo,
        SHEET_CONFIG.requestTimeoutMs,
      ),
    ]);

    const sheetProducts = mapProductsFromRows(productRows);
    const sheetBanners = mapBannersFromRows(bannerRows);
    const sheetPosters = mapPostersFromRows(posterRows);
    const storeInfo = mapStoreInfoFromRows(storeRows);

    if (sheetProducts.length === 0) {
      throw new Error('Sheet trả về danh sách sản phẩm trống');
    }

    const products = mergeSheetWithFallback(
      sheetProducts,
      productRows,
      FALLBACK_CATALOG.products,
    );
    const banners =
      sheetBanners.length > 0
        ? mergeSheetWithFallback(sheetBanners, bannerRows, FALLBACK_CATALOG.banners)
        : FALLBACK_CATALOG.banners;
    const posters =
      sheetPosters.length > 0
        ? mergeSheetWithFallback(sheetPosters, posterRows, FALLBACK_CATALOG.posters)
        : FALLBACK_CATALOG.posters;

    const liveBundle: CatalogBundle = {
      products,
      banners,
      posters,
      storeInfo,
      source: 'google-sheet',
      syncedAt: new Date().toISOString(),
    };

    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem(
          SHEET_CONFIG.cacheKey,
          JSON.stringify({
            expiresAt: Date.now() + SHEET_CONFIG.cacheTtlMs,
            data: liveBundle,
          }),
        );
      } catch {
        // Ignore cache write errors
      }
    }

    return liveBundle;
  } catch (err) {
    const reason =
      err instanceof Error ? err.message : 'Không thể đọc Google Sheet';
    return {
      ...FALLBACK_CATALOG,
      source: 'fallback',
      syncedAt: new Date().toISOString(),
      syncNote: `Đang hiển thị dữ liệu cục bộ (${reason}).`,
    };
  }
}
