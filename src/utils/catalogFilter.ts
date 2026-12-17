import type {
  CategoryId,
  HouseholdSize,
  Product,
  PurifierInstallType,
  PurifierTech,
  WasherType,
} from '@/types/catalog';
import { normalizeVietnamese } from '@/utils/formatters';

export type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
export type PriceRangeBand = 'all' | 'under-5' | '5-to-10' | 'over-10';
export type WasherCapacityBand = 'all' | 'under-9' | '9-to-11' | 'over-11';

export interface CatalogFilterOptions {
  category: CategoryId | 'all';
  brand: string;
  query: string;
  pricedOnly: boolean;
  installmentOnly: boolean;
  sortBy?: SortMode;
  priceRange?: PriceRangeBand;
  householdSize?: HouseholdSize | 'all';
  washerType?: WasherType | 'all';
  washerCapacityBand?: WasherCapacityBand;
  purifierInstallType?: PurifierInstallType | 'all';
  purifierTech?: PurifierTech | 'all';
}

export function filterProducts(
  products: Product[],
  options: CatalogFilterOptions,
): Product[] {
  const normalizedQuery = normalizeVietnamese(options.query);
  const priceRange = options.priceRange ?? 'all';
  const householdSize = options.householdSize ?? 'all';
  const washerType = options.washerType ?? 'all';
  const washerCapacityBand = options.washerCapacityBand ?? 'all';
  const purifierInstallType = options.purifierInstallType ?? 'all';
  const purifierTech = options.purifierTech ?? 'all';

  const filtered = products.filter((product) => {
    if (!product.active) return false;

    if (options.category !== 'all' && product.category !== options.category) {
      return false;
    }

    if (options.brand !== 'all' && product.brand !== options.brand) {
      return false;
    }

    if (options.pricedOnly && !product.salePrice) {
      return false;
    }

    if (options.installmentOnly && !product.installment0) {
      return false;
    }

    if (priceRange !== 'all') {
      if (!product.salePrice) return false;
      if (priceRange === 'under-5' && product.salePrice >= 5000000) {
        return false;
      }
      if (
        priceRange === '5-to-10' &&
        (product.salePrice < 5000000 || product.salePrice > 10000000)
      ) {
        return false;
      }
      if (priceRange === 'over-10' && product.salePrice <= 10000000) {
        return false;
      }
    }

    if (householdSize !== 'all' && product.householdSize !== householdSize) {
      return false;
    }

    if (washerType !== 'all' && product.washerType !== washerType) {
      return false;
    }

    if (washerCapacityBand !== 'all') {
      const kg = product.washerCapacityKg;
      if (!kg) return false;
      if (washerCapacityBand === 'under-9' && kg >= 9) return false;
      if (washerCapacityBand === '9-to-11' && (kg < 9 || kg > 11)) return false;
      if (washerCapacityBand === 'over-11' && kg <= 11) return false;
    }

    if (
      purifierInstallType !== 'all' &&
      product.purifierInstallType !== purifierInstallType
    ) {
      return false;
    }

    if (purifierTech !== 'all' && product.purifierTech !== purifierTech) {
      return false;
    }

    if (normalizedQuery) {
      const searchable = normalizeVietnamese(
        [
          product.name,
          product.brand,
          product.capacityOrSize,
          product.powerSpec,
          product.discountLabel ?? '',
          product.warranty,
          product.gifts ?? '',
          ...product.highlights,
        ].join(' '),
      );
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  const sortBy = options.sortBy ?? 'featured';
  if (sortBy === 'featured') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    if (sortBy === 'name-asc') {
      return a.name.localeCompare(b.name, 'vi');
    }
    const priceA = a.salePrice ?? Number.MAX_SAFE_INTEGER;
    const priceB = b.salePrice ?? Number.MAX_SAFE_INTEGER;
    if (sortBy === 'price-asc') {
      return priceA - priceB;
    }
    const descA = a.salePrice ?? -1;
    const descB = b.salePrice ?? -1;
    return descB - descA;
  });
}

export function getAvailableBrands(
  products: Product[],
  category: CategoryId | 'all',
): string[] {
  const seen = new Set<string>();
  for (const product of products) {
    if (!product.active) continue;
    if (category !== 'all' && product.category !== category) continue;
    if (product.brand) {
      seen.add(product.brand);
    }
  }
  return Array.from(seen);
}
