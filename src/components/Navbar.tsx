'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  GitCompareArrows,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { CATEGORY_META } from '@/types/catalog';
import { buildTelUrl, buildZaloUrl } from '@/utils/formatters';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { catalog, compareIds } = useStore();
  const { storeInfo } = catalog;

  const [searchInput, setSearchInput] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    setMobileMenuOpen(false);
    if (q) {
      router.push(`/san-pham?q=${encodeURIComponent(q)}`);
    } else {
      router.push('/san-pham');
    }
  };

  const navItems = [
    { href: '/', label: 'Trang chủ' },
    { href: '/san-pham', label: 'Bộ lọc sản phẩm' },
    {
      href:
        compareIds.length > 0
          ? `/so-sanh?ids=${compareIds.join(',')}`
          : '/so-sanh',
      label: `So sánh (${compareIds.length}/3)`,
      isCompare: true,
    },
    { href: '/#cua-hang', label: 'Cửa hàng' },
  ];

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Top blue utility bar */}
      <div className="bg-[#072B5E] text-blue-100 text-xs border-b border-blue-800/70">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 truncate">
            <MapPin className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span className="truncate font-medium">{storeInfo.address}</span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-sky-200 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>{storeInfo.promoTicker}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildTelUrl(storeInfo.hotlinePrimary)}
              className="hover:text-white transition-colors font-semibold tabular-nums"
            >
              Hotline 1: {storeInfo.hotlinePrimary}
            </a>
            <span className="text-blue-400/60 hidden sm:inline">|</span>
            <a
              href={buildTelUrl(storeInfo.hotlineSecondary)}
              className="hidden sm:inline hover:text-white transition-colors font-semibold tabular-nums"
            >
              Hotline 2: {storeInfo.hotlineSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Main crisp white header */}
      <div className="bg-white/95 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0A4DA2] to-[#1D4ED8] text-white font-extrabold text-lg flex items-center justify-center shadow-md ring-2 ring-blue-100 group-hover:scale-105 transition-transform">
              NT
            </div>
            <div>
              <div className="text-base sm:text-lg font-extrabold tracking-tight leading-none text-[#0A4DA2] uppercase">
                {storeInfo.storeName}
              </div>
              <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                {storeInfo.tagline}
              </div>
            </div>
          </Link>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="order-3 lg:order-2 w-full lg:flex-1 lg:max-w-md relative"
          >
            <Search className="w-4 h-4 text-blue-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Tìm Tivi, Tủ lạnh, Máy giặt, Điều hòa..."
              aria-label="Tìm kiếm sản phẩm"
              className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-blue-50/70 hover:bg-blue-50 focus:bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium border border-blue-200 focus:outline-none focus:ring-2 focus:ring-[#0A4DA2]"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#0A4DA2] hover:bg-[#083C82] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Tìm
            </button>
          </form>

          {/* Desktop Nav + Contacts + Mobile Drawer Button */}
          <div className="order-2 lg:order-3 flex items-center gap-2">
            <nav className="hidden xl:flex items-center gap-1 mr-1">
              {navItems.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : item.href.startsWith('/san-pham')
                      ? pathname.startsWith('/san-pham')
                      : item.href.startsWith('/so-sanh')
                        ? pathname.startsWith('/so-sanh')
                        : false;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-[#0A4DA2] border border-blue-200'
                        : 'text-slate-700 hover:text-[#0A4DA2] hover:bg-blue-50/60'
                    }`}
                  >
                    {item.isCompare && (
                      <GitCompareArrows className="w-4 h-4 text-[#0A4DA2]" />
                    )}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <a
              href={buildTelUrl(storeInfo.hotlinePrimary)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>{storeInfo.hotlinePrimary}</span>
            </a>

            <a
              href={buildZaloUrl(storeInfo.zaloPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0068FF] hover:bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Zalo</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'
              }
              className="xl:hidden w-10 h-10 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#0A4DA2] flex items-center justify-center border border-blue-200 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-blue-100 bg-white px-4 py-4 space-y-3 shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-blue-50/80 hover:bg-blue-100 text-[#0A4DA2] text-sm font-bold border border-blue-100"
                >
                  {item.isCompare && <GitCompareArrows className="w-4 h-4" />}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>

            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                Danh mục loại máy
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORY_META.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/san-pham?loai=${cat.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-[#0A4DA2] text-xs font-bold"
                  >
                    {cat.shortLabel}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
