'use client';

import Link from 'next/link';
import {
  BadgePercent,
  Check,
  GitCompareArrows,
  MessageCircle,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import {
  ScrollReveal,
  SplitFillRow,
  type RevealDirection,
} from '@/components/ScrollReveal';
import { useStore } from '@/context/StoreContext';
import { CATEGORY_META, type Product } from '@/types/catalog';
import { calculateDiscountPercent, formatVnd } from '@/utils/formatters';

interface ProductCardProps {
  product: Product;
  revealDirection?: RevealDirection;
  revealDelayMs?: number;
}

export function ProductCard({
  product,
  revealDirection = 'center',
  revealDelayMs = 0,
}: ProductCardProps) {
  const { isInCompare, toggleCompare, contactProductZalo } = useStore();
  const selected = isInCompare(product.id);

  const categoryLabel =
    CATEGORY_META.find((c) => c.id === product.category)?.shortLabel ??
    product.category;
  const computedDiscount = calculateDiscountPercent(
    product.listPrice,
    product.salePrice,
  );
  const badgeText =
    product.discountLabel ||
    (computedDiscount ? `Giảm ${computedDiscount}%` : undefined);

  return (
    <ScrollReveal
      direction={revealDirection}
      delayMs={revealDelayMs}
      showSplitBar
      className="h-full"
    >
      <article className="group h-full bg-white rounded-2xl border border-blue-100 hover:border-[#0A4DA2] shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col overflow-hidden">
      {/* Image Link -> Detail Page */}
      <Link
        href={`/san-pham/${product.id}`}
        className="relative aspect-[4/3] w-full bg-white p-4 overflow-hidden border-b border-blue-50 block"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          referrerPolicy="no-referrer"
          onError={(e) => {
            const el = e.currentTarget;
            if (!el.dataset.fb) {
              el.dataset.fb = '1';
              el.src = '/images/storefront.jpg';
            }
          }}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-2 pointer-events-none">
          {badgeText ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#0A4DA2] text-white text-[11px] font-extrabold shadow-sm">
              {badgeText}
            </span>
          ) : (
            <span />
          )}

          {product.installment0 && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sky-100 text-[#0A4DA2] border border-sky-200 text-[11px] font-extrabold shadow-xs">
              <BadgePercent className="w-3 h-3" />
              Trả góp 0%
            </span>
          )}
        </div>
      </Link>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col">
        <SplitFillRow
          delayMs={revealDelayMs}
          className="px-2 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider"
          left={<span className="text-[#0A4DA2]">{product.brand}</span>}
          right={<span className="text-slate-500">{categoryLabel}</span>}
        />

        <h3 className="mt-1.5 text-base font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.75rem]">
          <Link
            href={`/san-pham/${product.id}`}
            className="hover:text-[#0A4DA2] transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        {/* Technical quick spec pills */}
        <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#0A4DA2] border border-blue-100">
            {product.capacityOrSize}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 tabular-nums">
            <Ruler className="w-3 h-3 text-blue-600" />
            {product.dimensionsCm.width}×{product.dimensionsCm.height}×
            {product.dimensionsCm.depth} cm
          </span>
          {product.householdSize && (
            <span className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200">
              Nhà {product.householdSize} người
            </span>
          )}
        </div>

        {/* Highlights */}
        {product.highlights.length > 0 && (
          <ul className="mt-2.5 space-y-1 text-xs text-slate-600">
            {product.highlights.slice(0, 2).map((hl) => (
              <li key={hl} className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{hl}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Pricing */}
        <div className="mt-auto pt-3.5">
          {product.salePrice ? (
            <div className="p-2.5 rounded-xl bg-blue-50/80 border border-blue-100">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-xl font-extrabold text-[#0A4DA2] tabular-nums">
                  {formatVnd(product.salePrice)}
                </span>
                {product.listPrice && product.listPrice > product.salePrice && (
                  <span className="text-xs text-slate-400 line-through tabular-nums">
                    {formatVnd(product.listPrice)}
                  </span>
                )}
              </div>
              {computedDiscount && (
                <div className="text-[11px] font-semibold text-sky-700 mt-0.5 flex flex-wrap items-center gap-1.5">
                  <span>
                    Tiết kiệm{' '}
                    {formatVnd((product.listPrice ?? 0) - product.salePrice)}
                  </span>
                  {product.isReferencePrice && (
                    <span className="px-1.5 py-0.5 rounded bg-white text-slate-600 border border-blue-200 text-[10px] font-bold">
                      Giá tham khảo
                    </span>
                  )}
                </div>
              )}
              {!computedDiscount && product.isReferencePrice && (
                <div className="text-[10px] font-semibold text-slate-500 mt-0.5">
                  Giá tham khảo • Nhắn Zalo chốt giá tốt
                </div>
              )}
            </div>
          ) : (
            <div className="p-2.5 rounded-xl bg-slate-50 border border-blue-100">
              <div className="text-base font-extrabold text-[#0A4DA2]">
                Liên hệ tới cửa hàng
              </div>
              <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                {product.discountLabel
                  ? `${product.discountLabel} • Nhắn Zalo báo giá tốt`
                  : 'Nhắn Zalo hoặc gọi Hotline để nhận báo giá tốt'}
              </div>
            </div>
          )}

          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0A4DA2] shrink-0" />
            <span className="truncate">{product.warranty}</span>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-12 gap-1.5 mt-3">
            <Link
              href={`/san-pham/${product.id}`}
              className="col-span-5 inline-flex items-center justify-center gap-1 py-2.5 px-1.5 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-[11px] font-bold transition-colors text-center whitespace-nowrap"
            >
              <Ruler className="w-3.5 h-3.5 shrink-0" />
              <span>Chi tiết</span>
            </Link>

            <button
              type="button"
              onClick={() => toggleCompare(product)}
              className={`col-span-4 inline-flex items-center justify-center gap-1 py-2.5 px-1.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer border whitespace-nowrap ${
                selected
                  ? 'bg-sky-100 border-[#0A4DA2] text-[#0A4DA2]'
                  : 'bg-white border-blue-200 hover:bg-blue-50 text-slate-700'
              }`}
            >
              <GitCompareArrows className="w-3.5 h-3.5 shrink-0" />
              <span>{selected ? 'Đã chọn' : 'So sánh'}</span>
            </button>

            <button
              type="button"
              onClick={() => contactProductZalo(product)}
              aria-label={`Chat Zalo tư vấn ${product.name}`}
              className="col-span-3 inline-flex items-center justify-center gap-1 py-2.5 px-1.5 rounded-xl bg-[#0068FF] hover:bg-blue-600 text-white text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Zalo</span>
            </button>
          </div>
        </div>
      </div>
    </article>
    </ScrollReveal>
  );
}
