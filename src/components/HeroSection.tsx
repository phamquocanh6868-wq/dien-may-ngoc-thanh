'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgePercent,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  MessageCircle,
  RefreshCw,
  Ruler,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { useStore } from '@/context/StoreContext';
import type { HeroBanner } from '@/types/catalog';
import { buildZaloUrl } from '@/utils/formatters';

const THEME_CLASSES: Record<HeroBanner['theme'], string> = {
  'ocean-blue':
    'bg-gradient-to-br from-[#072B5E] via-[#0A4DA2] to-[#0284C7] text-white',
  'royal-blue':
    'bg-gradient-to-br from-[#0A4DA2] via-[#1D4ED8] to-[#0EA5E9] text-white',
  'sky-navy':
    'bg-gradient-to-br from-[#0369A1] via-[#0A4DA2] to-[#0F172A] text-white',
};

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Hàng chính hãng 100%',
    desc: 'Samsung, LG, Sony, Toshiba, Daikiosan, Mutosi...',
  },
  {
    icon: RefreshCw,
    title: 'Bảo hành lỗi 1 đổi 1',
    desc: 'Từ 7 ngày đến 12 tháng tùy dòng sản phẩm',
  },
  {
    icon: Truck,
    title: 'Giao & lắp đặt miễn phí',
    desc: 'Lắp đặt chuẩn kỹ thuật, kiểm tra tận nơi',
  },
  {
    icon: Ruler,
    title: 'Sơ đồ kích thước chi tiết',
    desc: 'Đo đạc & kiểm tra vừa không gian nhà bạn',
  },
];

export function HeroSection() {
  const { catalog } = useStore();
  const { banners, storeInfo } = catalog;
  const [activeIndex, setActiveIndex] = useState(0);

  const currentIndex = banners.length > 0 ? activeIndex % banners.length : 0;
  const activeBanner = banners[currentIndex];

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [banners.length]);

  if (!activeBanner) return null;

  const isStorefrontSlide = activeBanner.imageUrl.includes('storefront');
  const ctaHref =
    activeBanner.ctaCategory === 'all'
      ? '/san-pham'
      : `/san-pham?loai=${activeBanner.ctaCategory}`;

  return (
    <section className="bg-white border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 pt-5 pb-6">
        <div
          className={`relative rounded-3xl overflow-hidden shadow-lg ${THEME_CLASSES[activeBanner.theme]}`}
        >
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_top_right,_#FFFFFF,_transparent_55%)]" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8 lg:p-10 min-h-[340px]">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#0A4DA2] text-xs font-extrabold tracking-wide uppercase shadow-sm">
                <BadgePercent className="w-3.5 h-3.5" />
                <span>{activeBanner.badge}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight">
                {activeBanner.title}
              </h1>

              <p className="text-sm sm:text-base text-blue-50 max-w-2xl leading-relaxed">
                {activeBanner.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-blue-50 text-[#0A4DA2] font-extrabold text-sm shadow-md transition-all"
                >
                  <span>{activeBanner.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/so-sanh?ids=tv-samsung-55,tv-lg-55,tv-sony-55"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 backdrop-blur-sm text-white font-bold text-sm ring-1 ring-white/35 transition-all"
                >
                  <GitCompareArrows className="w-4 h-4 text-sky-200" />
                  <span>So sánh 3 máy</span>
                </Link>

                <a
                  href={buildZaloUrl(storeInfo.zaloPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0068FF] hover:bg-blue-600 text-white font-bold text-sm ring-1 ring-white/25 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Nhắn Zalo</span>
                </a>
              </div>
            </div>

            {/* Framed Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md rounded-2xl overflow-hidden bg-white shadow-2xl ring-4 ring-white/25">
                <div className="aspect-[4/3] w-full overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={activeBanner.imageUrl}
                    alt={activeBanner.title}
                    className={
                      isStorefrontSlide
                        ? 'w-full h-full object-cover'
                        : 'w-full h-full object-contain p-4'
                    }
                  />
                </div>
                <div className="bg-[#072B5E] text-white px-4 py-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold truncate">
                    {isStorefrontSlide
                      ? 'Cửa hàng thực tế tại Hồng Thuận, Giao Hoà'
                      : activeBanner.badge}
                  </span>
                  <span className="text-sky-300 font-bold shrink-0 ml-2 tabular-nums">
                    {storeInfo.hotlinePrimary}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {banners.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Banner trước"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + banners.length) % banners.length,
                  )
                }
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/25 hover:bg-black/45 text-white items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label="Banner tiếp theo"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % banners.length)
                }
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/25 hover:bg-black/45 text-white items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 pb-4">
                {banners.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-label={`Chọn slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === currentIndex
                        ? 'w-7 bg-white'
                        : 'w-2 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* 4 Blue-White Trust Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          {TRUST_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={item.title}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delayMs={(idx % 2) * 70}
                showSplitBar
                className="h-full"
              >
                <div className="h-full flex items-start gap-3 p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#0A4DA2] border border-blue-100 shadow-xs flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
