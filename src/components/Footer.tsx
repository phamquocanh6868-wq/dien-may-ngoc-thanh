'use client';

import Link from 'next/link';
import { Database, GitCompareArrows, MapPin, Phone, RefreshCw } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { CATEGORY_META } from '@/types/catalog';
import { buildTelUrl, buildZaloUrl } from '@/utils/formatters';

export function Footer() {
  const { catalog, isSyncing, refreshCatalog, compareIds } = useStore();
  const { storeInfo, source } = catalog;

  return (
    <footer className="bg-[#072B5E] text-blue-100 pt-12 pb-24 md:pb-10 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-blue-800/70">
          {/* Store brand */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white text-[#0A4DA2] font-extrabold text-lg flex items-center justify-center shadow">
                NT
              </div>
              <div>
                <div className="text-lg font-extrabold text-white uppercase">
                  {storeInfo.storeName}
                </div>
                <div className="text-xs text-sky-300">{storeInfo.tagline}</div>
              </div>
            </div>
            <p className="text-sm text-blue-200/90 leading-relaxed">
              Hệ thống điện tử – điện lạnh chính hãng: Tivi, Tủ lạnh, Máy giặt,
              Điều hòa, Máy lọc nước Mutosi & Daikiosan, Bếp từ - Máy hút mùi,
              Ghế massage và Thiết bị gia dụng.
            </p>
            <div className="flex items-start gap-2 text-sm text-white">
              <MapPin className="w-4 h-4 text-sky-300 shrink-0 mt-1" />
              <span>{storeInfo.address}</span>
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-sky-300 mb-3">
              Bộ lọc theo loại máy & Tính năng
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {CATEGORY_META.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/san-pham?loai=${cat.id}`}
                  className="hover:text-white transition-colors"
                >
                  {cat.shortLabel}
                </Link>
              ))}
              <Link
                href={
                  compareIds.length > 0
                    ? `/so-sanh?ids=${compareIds.join(',')}`
                    : '/so-sanh'
                }
                className="inline-flex items-center gap-1 text-sky-300 hover:text-white font-bold"
              >
                <GitCompareArrows className="w-3.5 h-3.5" />
                <span>So sánh 3 sản phẩm</span>
              </Link>
            </div>
          </div>

          {/* Contacts */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
              Hotline & Zalo tư vấn
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href={buildTelUrl(storeInfo.hotlinePrimary)}
                className="flex items-center gap-2 text-white hover:text-sky-300 font-bold tabular-nums"
              >
                <Phone className="w-4 h-4 text-sky-300" />
                <span>Hotline 1: {storeInfo.hotlinePrimary}</span>
              </a>
              <a
                href={buildTelUrl(storeInfo.hotlineSecondary)}
                className="flex items-center gap-2 text-blue-100 hover:text-white font-bold tabular-nums"
              >
                <Phone className="w-4 h-4 text-sky-300" />
                <span>Hotline 2: {storeInfo.hotlineSecondary}</span>
              </a>
              <a
                href={buildZaloUrl(storeInfo.zaloPhone)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sky-300 hover:text-white font-semibold"
              >
                Chat Zalo: {storeInfo.hotlinePrimary} →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 md:pr-52 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/80">
          <div>
            © {new Date().getFullYear()} {storeInfo.storeName}. Hàng chính hãng
            100% — Giao lắp miễn phí.
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-sky-300" />
              <span>
                {source === 'google-sheet'
                  ? 'Đồng bộ trực tiếp Google Sheets'
                  : 'Dữ liệu chuẩn cửa hàng (cục bộ)'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => {
                void refreshCatalog();
              }}
              disabled={isSyncing}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-900/70 hover:bg-blue-800 text-white border border-blue-700 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`}
              />
              <span>{isSyncing ? 'Đang tải...' : 'Cập nhật'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
