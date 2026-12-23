'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowUpDown,
  BadgePercent,
  Droplets,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Users,
  WashingMachine,
  X,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import {
  CATEGORY_META,
  type CategoryId,
  type CategoryMeta,
  type HouseholdSize,
  type PurifierInstallType,
  type PurifierTech,
  type WasherType,
} from '@/types/catalog';
import {
  filterProducts,
  getAvailableBrands,
  type PriceRangeBand,
  type SortMode,
  type WasherCapacityBand,
} from '@/utils/catalogFilter';

const GROUP_OPTIONS: Array<{
  id: 'all' | CategoryMeta['group'];
  label: string;
}> = [
  { id: 'all', label: 'Tất cả nhóm' },
  { id: 'dien-tu', label: 'Điện tử & Âm thanh (Tivi, Loa, Karaoke)' },
  { id: 'dien-lanh', label: 'Điện lạnh (Tủ lạnh, Máy giặt, Điều hòa)' },
  { id: 'gia-dung', label: 'Lọc nước, Bếp, Ghế, Gia dụng & Phụ kiện' },
];

const ITEMS_PER_PAGE = 24;

const PRICE_RANGE_OPTIONS: Array<{ id: PriceRangeBand; label: string }> = [
  { id: 'all', label: 'Tất cả mức giá' },
  { id: 'under-5', label: 'Dưới 5 triệu' },
  { id: '5-to-10', label: '5 – 10 triệu' },
  { id: 'over-10', label: 'Trên 10 triệu' },
];

const HOUSEHOLD_OPTIONS: Array<{ id: HouseholdSize | 'all'; label: string }> = [
  { id: 'all', label: 'Mọi gia đình' },
  { id: '2-3', label: '2–3 người' },
  { id: '4-5', label: '4–5 người' },
  { id: '6+', label: '6+ người' },
];

const WASHER_TYPE_OPTIONS: Array<{ id: WasherType | 'all'; label: string }> = [
  { id: 'all', label: 'Tất cả kiểu' },
  { id: 'long-ngang', label: 'Lồng ngang' },
  { id: 'long-dung', label: 'Lồng đứng' },
  { id: 'giat-say', label: 'Giặt sấy 2in1' },
  { id: 'may-say', label: 'Máy / Tủ sấy' },
];

const WASHER_KG_OPTIONS: Array<{ id: WasherCapacityBand; label: string }> = [
  { id: 'all', label: 'Tất cả kg' },
  { id: 'under-9', label: 'Dưới 9 kg' },
  { id: '9-to-11', label: '9 – 11 kg' },
  { id: 'over-11', label: '12 – 14 kg' },
];

const PURIFIER_INSTALL_OPTIONS: Array<{
  id: PurifierInstallType | 'all';
  label: string;
}> = [
  { id: 'all', label: 'Tất cả kiểu' },
  { id: 'tu-dung', label: 'Tủ đứng' },
  { id: 'de-ban', label: 'Để bàn gọn' },
  { id: 'am-tu', label: 'Âm tủ / Để gầm' },
  { id: 'bo-loi', label: 'Bộ lõi lọc' },
];

const PURIFIER_TECH_OPTIONS: Array<{
  id: PurifierTech | 'all';
  label: string;
}> = [
  { id: 'all', label: 'Tất cả công nghệ' },
  { id: 'ro-tieu-chuan', label: 'Màng RO chuẩn' },
  { id: 'hydrogen-ion-kiem', label: 'Hydrogen Ion Kiềm' },
  { id: 'loi-thay-the', label: 'Lõi lọc thay thế' },
];

function FilterCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { catalog } = useStore();

  const paramCat = (searchParams.get('loai') ?? 'all') as CategoryId | 'all';
  const paramQ = searchParams.get('q') ?? '';

  const [selectedGroup, setSelectedGroup] = useState<
    'all' | CategoryMeta['group']
  >('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    CATEGORY_META.some((c) => c.id === paramCat) ? paramCat : 'all',
  );
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>(paramQ);
  const [pricedOnly, setPricedOnly] = useState(false);
  const [installmentOnly, setInstallmentOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortMode>('featured');
  const [priceRange, setPriceRange] = useState<PriceRangeBand>('all');
  const [householdSize, setHouseholdSize] = useState<HouseholdSize | 'all'>('all');
  const [washerType, setWasherType] = useState<WasherType | 'all'>('all');
  const [washerCapacityBand, setWasherCapacityBand] =
    useState<WasherCapacityBand>('all');
  const [purifierInstallType, setPurifierInstallType] = useState<
    PurifierInstallType | 'all'
  >('all');
  const [purifierTech, setPurifierTech] = useState<PurifierTech | 'all'>('all');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(ITEMS_PER_PAGE);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [
    selectedGroup,
    selectedCategory,
    selectedBrand,
    searchQuery,
    pricedOnly,
    installmentOnly,
    sortBy,
    priceRange,
    householdSize,
    washerType,
    washerCapacityBand,
    purifierInstallType,
    purifierTech,
  ]);

  const resetSubCategoryFilters = () => {
    setWasherType('all');
    setWasherCapacityBand('all');
    setPurifierInstallType('all');
    setPurifierTech('all');
  };

  useEffect(() => {
    if (paramCat === 'all' || CATEGORY_META.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
      setSelectedBrand('all');
      resetSubCategoryFilters();
    }
    setSearchQuery(paramQ);
  }, [paramCat, paramQ]);

  const visibleCategories = useMemo(() => {
    if (selectedGroup === 'all') return CATEGORY_META;
    return CATEGORY_META.filter((c) => c.group === selectedGroup);
  }, [selectedGroup]);

  const availableBrands = useMemo(
    () => getAvailableBrands(catalog.products, selectedCategory),
    [catalog.products, selectedCategory],
  );

  const filteredProducts = useMemo(() => {
    const base = filterProducts(catalog.products, {
      category: selectedCategory,
      brand: selectedBrand,
      query: searchQuery,
      pricedOnly,
      installmentOnly,
      sortBy,
      priceRange,
      householdSize,
      washerType: selectedCategory === 'may-giat' ? washerType : 'all',
      washerCapacityBand:
        selectedCategory === 'may-giat' ? washerCapacityBand : 'all',
      purifierInstallType:
        selectedCategory === 'may-loc-nuoc' ? purifierInstallType : 'all',
      purifierTech: selectedCategory === 'may-loc-nuoc' ? purifierTech : 'all',
    });
    if (selectedGroup === 'all' || selectedCategory !== 'all') {
      return base;
    }
    const allowedIds = new Set(
      CATEGORY_META.filter((c) => c.group === selectedGroup).map((c) => c.id),
    );
    return base.filter((p) => allowedIds.has(p.category));
  }, [
    catalog.products,
    selectedCategory,
    selectedBrand,
    searchQuery,
    pricedOnly,
    installmentOnly,
    sortBy,
    selectedGroup,
    priceRange,
    householdSize,
    washerType,
    washerCapacityBand,
    purifierInstallType,
    purifierTech,
  ]);

  const countByCategory = (catId: CategoryId) =>
    catalog.products.filter((p) => p.active && p.category === catId).length;

  const activeFilterCount =
    (selectedGroup !== 'all' ? 1 : 0) +
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedBrand !== 'all' ? 1 : 0) +
    (pricedOnly ? 1 : 0) +
    (installmentOnly ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (householdSize !== 'all' ? 1 : 0) +
    (washerType !== 'all' ? 1 : 0) +
    (washerCapacityBand !== 'all' ? 1 : 0) +
    (purifierInstallType !== 'all' ? 1 : 0) +
    (purifierTech !== 'all' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetFilters = () => {
    setSelectedGroup('all');
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSearchQuery('');
    setPricedOnly(false);
    setInstallmentOnly(false);
    setSortBy('featured');
    setPriceRange('all');
    setHouseholdSize('all');
    resetSubCategoryFilters();
    if (searchParams.toString()) {
      router.replace('/san-pham');
    }
  };

  const selectCategory = (cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    setSelectedBrand('all');
    resetSubCategoryFilters();
  };

  const filterPanel = (
    <div className="space-y-5">
      {/* Quick search */}
      <div>
        <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
          Tìm kiếm nhanh
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-blue-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tên máy, hãng, công suất..."
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-blue-50/70 border border-blue-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A4DA2]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                if (searchParams.get('q')) {
                  const nextParams = new URLSearchParams(searchParams.toString());
                  nextParams.delete('q');
                  const qs = nextParams.toString();
                  router.replace(qs ? `/san-pham?${qs}` : '/san-pham');
                }
              }}
              aria-label="Xóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Group Filter */}
      <div>
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
          Nhóm sản phẩm
        </div>
        <div className="space-y-1.5">
          {GROUP_OPTIONS.map((grp) => (
            <button
              key={grp.id}
              type="button"
              onClick={() => {
                setSelectedGroup(grp.id);
                selectCategory('all');
              }}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                selectedGroup === grp.id
                  ? 'bg-[#0A4DA2] text-white'
                  : 'bg-blue-50/60 hover:bg-blue-50 text-slate-700'
              }`}
            >
              {grp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
          Loại máy chi tiết
        </div>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => selectCategory('all')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-sky-100 text-[#0A4DA2] border border-blue-300'
                : 'bg-white hover:bg-blue-50 text-slate-700 border border-blue-100'
            }`}
          >
            <span>Tất cả loại máy</span>
            <span className="tabular-nums">{catalog.products.length}</span>
          </button>

          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-sky-100 text-[#0A4DA2] border border-blue-300'
                  : 'bg-white hover:bg-blue-50 text-slate-700 border border-blue-100'
              }`}
            >
              <span>{cat.label}</span>
              <span className="tabular-nums">{countByCategory(cat.id)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
          Khoảng giá
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {PRICE_RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPriceRange(opt.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer text-center ${
                priceRange === opt.id
                  ? 'bg-[#0A4DA2] text-white'
                  : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Specialized Washer Filters inside sidebar/drawer */}
      {selectedCategory === 'may-giat' && (
        <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-3">
          <div className="text-xs font-extrabold text-[#0A4DA2] flex items-center gap-1.5">
            <WashingMachine className="w-3.5 h-3.5" />
            <span>Thông số Máy giặt</span>
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 mb-1.5">
              Kiểu lồng giặt
            </div>
            <div className="flex flex-wrap gap-1.5">
              {WASHER_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWasherType(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    washerType === opt.id
                      ? 'bg-[#0A4DA2] text-white'
                      : 'bg-white text-slate-700 border border-blue-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 mb-1.5">
              Khối lượng giặt
            </div>
            <div className="flex flex-wrap gap-1.5">
              {WASHER_KG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWasherCapacityBand(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    washerCapacityBand === opt.id
                      ? 'bg-[#0A4DA2] text-white'
                      : 'bg-white text-slate-700 border border-blue-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Specialized Water Purifier Filters inside sidebar/drawer */}
      {selectedCategory === 'may-loc-nuoc' && (
        <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-3">
          <div className="text-xs font-extrabold text-[#0A4DA2] flex items-center gap-1.5">
            <Droplets className="w-3.5 h-3.5" />
            <span>Thông số Máy lọc nước</span>
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 mb-1.5">
              Kiểu lắp đặt
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PURIFIER_INSTALL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPurifierInstallType(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    purifierInstallType === opt.id
                      ? 'bg-[#0A4DA2] text-white'
                      : 'bg-white text-slate-700 border border-blue-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 mb-1.5">
              Công nghệ lọc
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PURIFIER_TECH_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPurifierTech(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    purifierTech === opt.id
                      ? 'bg-[#0A4DA2] text-white'
                      : 'bg-white text-slate-700 border border-blue-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Brand Filter */}
      <div>
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
          Thương hiệu
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedBrand('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              selectedBrand === 'all'
                ? 'bg-[#0A4DA2] text-white'
                : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
            }`}
          >
            Tất cả
          </button>
          {availableBrands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setSelectedBrand(brand)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                selectedBrand === brand
                  ? 'bg-[#0A4DA2] text-white'
                  : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-2.5 pt-2 border-t border-blue-100">
        <label className="flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={pricedOnly}
            onChange={(e) => setPricedOnly(e.target.checked)}
            className="w-4 h-4 accent-[#0A4DA2] rounded"
          />
          <span>Chỉ hiện sản phẩm có giá hiển thị</span>
        </label>

        <label className="flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={installmentOnly}
            onChange={(e) => setInstallmentOnly(e.target.checked)}
            className="w-4 h-4 accent-[#0A4DA2] rounded"
          />
          <span className="inline-flex items-center gap-1">
            <BadgePercent className="w-3.5 h-3.5 text-[#0A4DA2]" />
            Hỗ trợ trả góp 0% lãi suất
          </span>
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#0A4DA2] text-xs font-extrabold border border-blue-200 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Xóa toàn bộ bộ lọc</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-blue-100 p-5 sm:p-7 shadow-xs mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0A4DA2]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Bộ lọc sản phẩm theo từng loại máy</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Tất cả thiết bị Điện tử – Điện lạnh & Gia dụng
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Lọc theo loại máy, thông số chuyên sâu Máy giặt / Máy lọc nước,
              số thành viên gia đình và tích chọn tối đa 3 máy so sánh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A4DA2] text-white text-xs font-extrabold shadow-sm cursor-pointer"
            >
              <Filter className="w-4 h-4" />
              <span>Bộ lọc ({activeFilterCount})</span>
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-blue-50 border border-blue-200">
              <ArrowUpDown className="w-4 h-4 text-[#0A4DA2]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                aria-label="Sắp xếp sản phẩm"
                className="bg-transparent text-xs sm:text-sm font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="featured">Sắp xếp: Nổi bật</option>
                <option value="name-asc">Tên A → Z</option>
                <option value="price-asc">Giá bán thấp → cao</option>
                <option value="price-desc">Giá bán cao → thấp</option>
              </select>
            </div>
          </div>
        </div>

        {/* Quick Horizontal Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-4 mt-4 border-t border-blue-50">
          <button
            type="button"
            onClick={() => selectCategory('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0A4DA2] text-white'
                : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
            }`}
          >
            Tất cả ({catalog.products.length})
          </button>
          {CATEGORY_META.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#0A4DA2] text-white'
                  : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
              }`}
            >
              {cat.shortLabel} ({countByCategory(cat.id)})
            </button>
          ))}
        </div>

        {/* Household Size Quick Guide Banner (shown especially for Washer & Purifier or all) */}
        <div className="mt-4 pt-4 border-t border-blue-50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#0A4DA2]">
            <Users className="w-4 h-4 shrink-0" />
            <span>Gợi ý chọn nhanh theo số thành viên gia đình:</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {HOUSEHOLD_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setHouseholdSize(opt.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  householdSize === opt.id
                    ? 'bg-[#0A4DA2] text-white shadow-xs'
                    : 'bg-sky-50 text-sky-900 hover:bg-sky-100 border border-sky-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Specialized Inline Quick-Filter Bar when viewing Máy giặt or Máy lọc nước */}
      {selectedCategory === 'may-giat' && (
        <div className="mb-5 p-4 rounded-2xl bg-white border border-blue-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-extrabold text-[#0A4DA2] inline-flex items-center gap-1.5">
              <WashingMachine className="w-4 h-4" />
              Bộ lọc chuyên sâu Máy giặt & Giặt sấy
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              Đủ 10 hãng: Samsung, LG, Toshiba, Panasonic, Electrolux, Aqua, Sharp, Beko, Midea, Casper
            </span>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500">Kiểu lồng:</span>
              {WASHER_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWasherType(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    washerType === opt.id
                      ? 'bg-[#0A4DA2] text-white'
                      : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500">Khối lượng:</span>
              {WASHER_KG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWasherCapacityBand(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    washerCapacityBand === opt.id
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedCategory === 'may-loc-nuoc' && (
        <div className="mb-5 p-4 rounded-2xl bg-white border border-blue-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-extrabold text-[#0A4DA2] inline-flex items-center gap-1.5">
              <Droplets className="w-4 h-4" />
              Bộ lọc chuyên sâu Máy lọc nước & Lõi lọc
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              Đa dạng Tủ đứng, Để bàn gọn, Âm gầm tủ & Bộ 11 lõi thay thế
            </span>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500">Kiểu lắp:</span>
              {PURIFIER_INSTALL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPurifierInstallType(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    purifierInstallType === opt.id
                      ? 'bg-[#0A4DA2] text-white'
                      : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500">Công nghệ:</span>
              {PURIFIER_TECH_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPurifierTech(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    purifierTech === opt.id
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-white rounded-3xl border border-blue-100 p-5 shadow-xs sticky top-28">
          {filterPanel}
        </aside>

        <div className="lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-sm font-semibold text-slate-600">
            <span>
              Hiển thị{' '}
              <strong className="text-[#0A4DA2] tabular-nums">
                {Math.min(visibleCount, filteredProducts.length)}
              </strong>{' '}
              /{' '}
              <strong className="text-[#0A4DA2] tabular-nums">
                {filteredProducts.length}
              </strong>{' '}
              sản phẩm phù hợp
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-[#0A4DA2] hover:underline cursor-pointer"
              >
                Đặt lại bộ lọc
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.slice(0, visibleCount).map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    revealDirection={idx % 2 === 0 ? 'left' : 'right'}
                    revealDelayMs={(idx % 2) * 60}
                  />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + ITEMS_PER_PAGE)}
                    className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-sm font-extrabold shadow-md cursor-pointer transition-colors"
                  >
                    Xem thêm{' '}
                    {Math.min(
                      ITEMS_PER_PAGE,
                      filteredProducts.length - visibleCount,
                    )}{' '}
                    sản phẩm (còn {filteredProducts.length - visibleCount})
                  </button>
                  {filteredProducts.length - visibleCount <= 96 && (
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filteredProducts.length)}
                      className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-blue-50 hover:bg-blue-100 text-[#0A4DA2] border border-blue-200 text-sm font-bold cursor-pointer transition-colors"
                    >
                      Hiển thị tất cả ({filteredProducts.length})
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="p-10 rounded-3xl bg-white border border-dashed border-blue-200 text-center">
              <p className="text-base font-bold text-slate-800">
                Không có sản phẩm phù hợp với bộ lọc đang chọn
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Hãy xóa bớt điều kiện lọc hoặc nhắn Zalo để shop kiểm tra model
                tại kho.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Xem tất cả sản phẩm</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Bộ lọc sản phẩm"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end lg:hidden"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white h-full overflow-y-auto p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-blue-100">
              <span className="text-base font-extrabold text-[#0A4DA2]">
                Bộ lọc sản phẩm
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Đóng bộ lọc"
                className="w-9 h-9 rounded-full bg-blue-50 text-[#0A4DA2] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {filterPanel}

            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-[#0A4DA2] text-white text-sm font-extrabold cursor-pointer"
            >
              Xem {filteredProducts.length} kết quả
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SanPhamPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-sm text-slate-500">
          Đang tải bộ lọc sản phẩm...
        </div>
      }
    >
      <FilterCatalogContent />
    </Suspense>
  );
}
