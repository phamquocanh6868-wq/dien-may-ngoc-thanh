import { describe, expect, it } from 'vitest';
import { FALLBACK_CATALOG } from '@/data/fallbackCatalog';
import { filterProducts, getAvailableBrands } from '@/utils/catalogFilter';
import {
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

    const tv = FALLBACK_CATALOG.products[0];
    const msg = buildProductInquiryText(tv);
    expect(msg).toContain('Samsung Smart Tivi 55 Inch 4K');
    expect(msg).toContain('8.980.000đ');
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
    expect(brands).toEqual(['Samsung', 'LG', 'Sony']);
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
    expect(washersGiatSay.map((p) => p.id)).toEqual(['mg-giat-say-2in1']);

    const largeWashers = filterProducts(FALLBACK_CATALOG.products, {
      category: 'may-giat',
      brand: 'all',
      query: '',
      pricedOnly: false,
      installmentOnly: false,
      washerCapacityBand: 'over-11',
    });
    expect(largeWashers.map((p) => p.id)).toEqual(['mg-gia-dinh-lon-13kg']);

    const underSinkPurifiers = filterProducts(FALLBACK_CATALOG.products, {
      category: 'may-loc-nuoc',
      brand: 'all',
      query: '',
      pricedOnly: false,
      installmentOnly: false,
      purifierInstallType: 'am-tu',
    });
    expect(underSinkPurifiers.map((p) => p.id)).toEqual(['mln-am-tu-de-gam']);

    const hydrogenPurifiers = filterProducts(FALLBACK_CATALOG.products, {
      category: 'may-loc-nuoc',
      brand: 'all',
      query: '',
      pricedOnly: false,
      installmentOnly: false,
      purifierTech: 'hydrogen-ion-kiem',
    });
    expect(hydrogenPurifiers.map((p) => p.id)).toEqual(['mln-hydrogen-ion-kiem']);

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
    expect(family6Plus.map((p) => p.id)).toEqual([
      'mln-hydrogen-ion-kiem',
      'mg-gia-dinh-lon-13kg',
    ]);
  });
});
