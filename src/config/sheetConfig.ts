export const SHEET_CONFIG = {
  spreadsheetId:
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_ID ||
    '1OEn0d-JT5wrHi4uA8tUqqc6_UdB83Yl57K2cUqVN-NA',
  tabs: {
    products: 'Products',
    banners: 'Banners',
    posters: 'Posters',
    storeInfo: 'StoreInfo',
  },
  cacheKey: 'dmnt_sheet_catalog_v6',
  cacheTtlMs: 5 * 60 * 1000,
  requestTimeoutMs: 15000,
} as const;

export function getGoogleSheetEditUrl(
  spreadsheetId = SHEET_CONFIG.spreadsheetId,
): string {
  return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;
}
