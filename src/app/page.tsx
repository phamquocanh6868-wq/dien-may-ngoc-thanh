'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Armchair,
  ArrowRight,
  Droplets,
  Flame,
  GitCompareArrows,
  Home,
  LayoutGrid,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  Speaker,
  Tv,
  WashingMachine,
  Wind,
} from 'lucide-react';
import { HeroSection } from '@/components/HeroSection';
import { InstallmentEstimator } from '@/components/InstallmentEstimator';
import { PosterGallerySection } from '@/components/PosterGallerySection';
import { ProductCard } from '@/components/ProductCard';
import { ScrollReveal } from '@/components/ScrollReveal';
import { StorefrontMapSection } from '@/components/StorefrontMapSection';
import { useStore } from '@/context/StoreContext';
import { CATEGORY_META, type CategoryId } from '@/types/catalog';

const CATEGORY_ICONS: Record<CategoryId, typeof Tv> = {
  tivi: Tv,
  'am-thanh': Speaker,
  'tu-lanh': Snowflake,
  'may-giat': WashingMachine,
  'dieu-hoa': Wind,
  'may-loc-nuoc': Droplets,
  'bep-hut-mui': Flame,
  'ghe-massage': Armchair,
  'gia-dung': Home,
  'phu-kien': ShieldCheck,
};

const COMPARE_PRESETS = [
  {
    title: 'So sánh 3 Điều hòa Hè 30% OFF',
    subtitle: 'Midea 9.000 • Daikin FTKB 2025 • Panasonic 12.000',
    href: '/so-sanh?ids=dh-midea-10crn8,dh-daikin-ftkb25,dh-panasonic-ru12akh',
  },
  {
    title: 'So sánh 3 Máy giặt bán chạy',
    subtitle: 'Hisense 9kg cửa trên • Toshiba 9.5kg • Giặt sấy 2in1',
    href: '/so-sanh?ids=mg-hisense-9kg,mg-toshiba-95kg,mg-giat-say-2in1',
  },
  {
    title: 'So sánh 3 Máy làm mát Daikiosan',
    subtitle: 'DM104 (45L) • DM208 (80L) • DM205 (90L)',
    href: '/so-sanh?ids=gd-daikiosan-dm104,gd-daikiosan-dm208,gd-daikiosan-dm205',
  },
];

export default function HomePage() {
  const { catalog } = useStore();
  const { products } = catalog;
  const [quickCategory, setQuickCategory] = useState<CategoryId | 'all'>('all');

  const countByCategory = (catId: CategoryId) =>
    products.filter((p) => p.active && p.category === catId).length;

  const featuredProducts = [...products]
    .filter((p) => p.active && p.featured)
    .sort((a, b) => {
      const aConfirmed = a.salePrice && !a.isReferencePrice ? 0 : 1;
      const bConfirmed = b.salePrice && !b.isReferencePrice ? 0 : 1;
      if (aConfirmed !== bConfirmed) return aConfirmed - bConfirmed;
      return a.sortOrder - b.sortOrder;
    })
    .slice(0, 12);

  const displayedProducts =
    quickCategory === 'all'
      ? featuredProducts
      : products.filter((p) => p.active && p.category === quickCategory);

  return (
    <>
      <HeroSection />

      {/* 8 Loại Máy Cards */}
      <section className="max-w-7xl mx-auto px-4 pt-10 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0A4DA2]">
              Danh mục điện tử – điện lạnh
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Chọn nhanh theo loại máy
            </h2>
          </div>

          <Link
            href="/san-pham"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A4DA2] hover:text-[#083C82]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Mở Bộ lọc chi tiết</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {CATEGORY_META.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const count = countByCategory(cat.id);
            return (
              <ScrollReveal
                key={cat.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delayMs={(idx % 2) * 60}
                showSplitBar
                className="h-full"
              >
                <Link
                  href={`/san-pham?loai=${cat.id}`}
                  className="group h-full p-3.5 rounded-2xl bg-white border border-blue-100 hover:border-[#0A4DA2] hover:bg-blue-50/50 shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center"
                >
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 group-hover:bg-[#0A4DA2] text-[#0A4DA2] group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="mt-2.5 text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0A4DA2]">
                    {cat.shortLabel}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                    {count} mẫu
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Featured Products + Quick Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0A4DA2]">
              Sản phẩm nổi bật & Kích thước chuẩn
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Sản phẩm tiêu biểu tại cửa hàng
            </h2>
          </div>

          <Link
            href={
              quickCategory === 'all'
                ? '/san-pham'
                : `/san-pham?loai=${quickCategory}`
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-xs sm:text-sm font-bold shadow-sm self-start md:self-auto"
          >
            <span>Xem toàn bộ & Lọc nâng cao</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category quick pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          <button
            type="button"
            onClick={() => setQuickCategory('all')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
              quickCategory === 'all'
                ? 'bg-[#0A4DA2] text-white shadow-sm'
                : 'bg-white text-slate-700 border border-blue-100 hover:border-[#0A4DA2]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Nổi bật</span>
          </button>

          {CATEGORY_META.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const active = quickCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setQuickCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#0A4DA2] text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-blue-100 hover:border-[#0A4DA2]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
          {displayedProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              revealDirection={idx % 2 === 0 ? 'left' : 'right'}
              revealDelayMs={(idx % 2) * 70}
            />
          ))}
        </div>
      </section>

      {/* 3-Product Compare Spotlight */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="rounded-3xl bg-white border border-blue-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0A4DA2] text-xs font-extrabold border border-blue-200">
                <GitCompareArrows className="w-3.5 h-3.5" />
                <span>So sánh trực quan tối đa 3 máy</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Phân vân giữa các model? So sánh ngay 3 sản phẩm cạnh nhau
              </h2>
              <p className="text-sm text-slate-600">
                Đối chiếu nhanh giá bán, kích thước Rộng × Cao × Sâu, công suất,
                khoảng hở lắp đặt và bảo hành trên cùng một bảng.
              </p>
            </div>

            <Link
              href="/so-sanh"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-sm font-extrabold shadow-sm shrink-0"
            >
              <GitCompareArrows className="w-4 h-4" />
              <span>Mở trang So sánh 3 sản phẩm</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COMPARE_PRESETS.map((preset, idx) => (
              <ScrollReveal
                key={preset.title}
                direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'center'}
                delayMs={idx * 60}
                showSplitBar
                className="h-full"
              >
                <Link
                  href={preset.href}
                  className="group h-full p-4 rounded-2xl bg-blue-50/60 hover:bg-blue-50 border border-blue-100 hover:border-[#0A4DA2] transition-all flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 group-hover:text-[#0A4DA2]">
                      {preset.title}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      {preset.subtitle}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#0A4DA2] shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <InstallmentEstimator />
      <PosterGallerySection />
      <StorefrontMapSection />
    </>
  );
}
