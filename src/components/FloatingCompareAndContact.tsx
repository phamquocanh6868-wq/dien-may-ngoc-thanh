'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ArrowUp,
  GitCompareArrows,
  Home,
  MessageCircle,
  Phone,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { buildTelUrl, buildZaloUrl } from '@/utils/formatters';

export function FloatingCompareAndContact() {
  const pathname = usePathname();
  const { catalog, compareProducts, compareIds, toggleCompare, clearCompare } =
    useStore();
  const { storeInfo } = catalog;

  const [showHotlines, setShowHotlines] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showCompareTray = compareProducts.length > 0 && pathname !== '/so-sanh';
  const compareHref =
    compareIds.length > 0 ? `/so-sanh?ids=${compareIds.join(',')}` : '/so-sanh';

  return (
    <>
      {/* Sticky Compare Bar (Desktop only; mobile uses bottom nav compare badge to keep viewport clear) */}
      {showCompareTray && (
        <div className="hidden md:block fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[92vw] max-w-2xl bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border-2 border-[#0A4DA2] px-3.5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0A4DA2] shrink-0">
                <GitCompareArrows className="w-4 h-4" />
                <span>So sánh ({compareProducts.length}/3):</span>
              </div>

              {compareProducts.map((p) => (
                <div
                  key={p.id}
                  className="inline-flex items-center gap-1.5 pl-1.5 pr-2 py-1 rounded-xl bg-blue-50 border border-blue-200 shrink-0"
                >
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-7 h-7 rounded-lg object-contain bg-white"
                  />
                  <span className="text-[11px] font-bold text-slate-800 max-w-[95px] truncate">
                    {p.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(p)}
                    aria-label={`Bỏ so sánh ${p.name}`}
                    className="text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 ml-auto shrink-0">
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Xóa hết
              </button>
              <Link
                href={compareHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-xs font-extrabold shadow-sm"
              >
                <span>So sánh ngay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Floating Contact Buttons */}
      <div className="hidden md:flex fixed right-5 bottom-5 z-40 flex-col items-end gap-2.5">
        {showHotlines && (
          <div className="mb-1 p-3 rounded-2xl bg-white shadow-2xl border border-blue-200 w-60 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Chọn Hotline gọi ngay</span>
              <button
                type="button"
                onClick={() => setShowHotlines(false)}
                aria-label="Đóng danh sách số điện thoại"
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <a
              href={buildTelUrl(storeInfo.hotlinePrimary)}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#0A4DA2] font-extrabold text-sm tabular-nums"
            >
              <span>Hotline 1</span>
              <span>{storeInfo.hotlinePrimary}</span>
            </a>
            <a
              href={buildTelUrl(storeInfo.hotlineSecondary)}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-extrabold text-sm tabular-nums"
            >
              <span>Hotline 2</span>
              <span>{storeInfo.hotlineSecondary}</span>
            </a>
          </div>
        )}

        <a
          href={buildZaloUrl(storeInfo.zaloPhone)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0068FF] hover:bg-blue-600 text-white font-extrabold text-sm shadow-xl ring-2 ring-white transition-transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Chat Zalo</span>
        </a>

        <button
          type="button"
          onClick={() => setShowHotlines((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0A4DA2] hover:bg-[#083C82] text-white font-extrabold text-sm shadow-xl ring-2 ring-white transition-transform hover:scale-105 cursor-pointer"
        >
          <Phone className="w-5 h-5" />
          <span className="tabular-nums">{storeInfo.hotlinePrimary}</span>
        </button>

        {showScrollTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Lên đầu trang"
            className="w-11 h-11 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shadow-lg ring-2 ring-white cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Mobile Sticky Bottom Navigation & Contact Bar */}
      <nav
        aria-label="Thanh điều hướng nhanh điện thoại"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-blue-100 px-2 py-1.5 shadow-2xl"
      >
        <div className="grid grid-cols-5 gap-1">
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold ${
              pathname === '/' ? 'text-[#0A4DA2] bg-blue-50' : 'text-slate-600'
            }`}
          >
            <Home className="w-4 h-4 mb-0.5" />
            <span>Trang chủ</span>
          </Link>

          <Link
            href="/san-pham"
            className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold ${
              pathname.startsWith('/san-pham')
                ? 'text-[#0A4DA2] bg-blue-50'
                : 'text-slate-600'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4 mb-0.5" />
            <span>Bộ lọc</span>
          </Link>

          <Link
            href={compareHref}
            className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold ${
              pathname === '/so-sanh'
                ? 'text-[#0A4DA2] bg-blue-50'
                : 'text-slate-600'
            }`}
          >
            <GitCompareArrows className="w-4 h-4 mb-0.5" />
            <span>So sánh ({compareIds.length})</span>
          </Link>

          <a
            href={buildZaloUrl(storeInfo.zaloPhone)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-extrabold bg-[#0068FF] text-white"
          >
            <MessageCircle className="w-4 h-4 mb-0.5" />
            <span>Zalo</span>
          </a>

          <a
            href={buildTelUrl(storeInfo.hotlinePrimary)}
            className="flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-extrabold bg-[#0A4DA2] text-white"
          >
            <Phone className="w-4 h-4 mb-0.5" />
            <span>Gọi ngay</span>
          </a>
        </div>
      </nav>
    </>
  );
}
