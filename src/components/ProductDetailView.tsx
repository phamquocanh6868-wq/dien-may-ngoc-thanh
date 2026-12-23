'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BadgePercent,
  Check,
  Copy,
  Gift,
  GitCompareArrows,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { DimensionDiagram } from '@/components/DimensionDiagram';
import { ProductCard } from '@/components/ProductCard';
import { ScrollReveal, SplitFillRow } from '@/components/ScrollReveal';
import { useStore } from '@/context/StoreContext';
import { CATEGORY_META } from '@/types/catalog';
import {
  buildProductInquiryText,
  buildTelUrl,
  calculateDiscountPercent,
  calculateInstallment,
  formatVnd,
} from '@/utils/formatters';

const TERM_OPTIONS = [3, 6, 9, 12];

export function ProductDetailView({ productId }: { productId: string }) {
  const {
    catalog,
    isInCompare,
    toggleCompare,
    copyText,
    copyAndOpenZalo,
  } = useStore();
  const { products, storeInfo } = catalog;

  const [months, setMonths] = useState(6);
  const [downPercent, setDownPercent] = useState(0);

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl border border-blue-100 p-8 shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Không tìm thấy sản phẩm này
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Sản phẩm có thể đã thay đổi mã hoặc chưa được bật hiển thị trên
            Google Sheet.
          </p>
          <Link
            href="/san-pham"
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A4DA2] text-white text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại Bộ lọc sản phẩm</span>
          </Link>
        </div>
      </div>
    );
  }

  const categoryMeta = CATEGORY_META.find((c) => c.id === product.category);
  const discountPct = calculateDiscountPercent(
    product.listPrice,
    product.salePrice,
  );
  const inquiryMessage = buildProductInquiryText(product, storeInfo.storeName);
  const installment = product.salePrice
    ? calculateInstallment(product.salePrice, downPercent, months)
    : null;
  const inCompare = isInCompare(product.id);

  const peerProducts = products
    .filter(
      (p) => p.active && p.category === product.category && p.id !== product.id,
    )
    .slice(0, 2);

  const quickCompareIds = [product.id, ...peerProducts.map((p) => p.id)].slice(
    0,
    3,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500"
      >
        <Link href="/" className="hover:text-[#0A4DA2]">
          Trang chủ
        </Link>
        <span>/</span>
        <Link
          href={`/san-pham?loai=${product.category}`}
          className="hover:text-[#0A4DA2]"
        >
          {categoryMeta?.label ?? product.category}
        </Link>
        <span>/</span>
        <span className="text-[#0A4DA2] font-bold truncate max-w-xs sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main Product Showcase */}
      <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Image Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative aspect-square w-full rounded-2xl bg-white border border-blue-100 p-6 flex items-center justify-center">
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
              className="w-full h-full object-contain"
            />
            {product.discountLabel && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-[#0A4DA2] text-white text-xs font-extrabold shadow-sm">
                {product.discountLabel}
              </span>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-2.5 text-xs sm:text-sm text-slate-700">
            <div className="flex items-center gap-2 font-bold text-[#0A4DA2]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{product.warranty}</span>
            </div>
            {product.gifts && (
              <div className="flex items-start gap-2 font-medium text-slate-700">
                <Gift className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <span>{product.gifts}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Specification & CTA Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0A4DA2]">
              <span>{product.brand}</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">
                {categoryMeta?.label ?? product.category}
              </span>
            </div>

            <button
              type="button"
              onClick={() => toggleCompare(product)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                inCompare
                  ? 'bg-sky-100 border-[#0A4DA2] text-[#0A4DA2]'
                  : 'bg-white border-blue-200 hover:bg-blue-50 text-slate-700'
              }`}
            >
              <GitCompareArrows className="w-4 h-4" />
              <span>{inCompare ? 'Đã thêm so sánh' : '+ Thêm vào so sánh'}</span>
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 leading-tight">
            {product.name}
          </h1>

          {/* Quick Tech Summary Pills */}
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="px-3 py-1 rounded-lg bg-blue-50 text-[#0A4DA2] border border-blue-100 text-xs font-bold">
              {product.capacityOrSize}
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
              {product.powerSpec}
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold tabular-nums">
              {product.dimensionsCm.width} × {product.dimensionsCm.height} ×{' '}
              {product.dimensionsCm.depth} cm
            </span>
            {product.householdSize && (
              <span className="px-3 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 text-xs font-bold">
                Phù hợp gia đình {product.householdSize} người
              </span>
            )}
          </div>

          {/* Pricing Block */}
          <div className="mt-5">
            {product.salePrice ? (
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-[#0A4DA2]">
                    {product.isReferencePrice
                      ? 'Giá tham khảo ước tính (có thể chỉnh trên Sheet)'
                      : 'Giá bán ưu đãi tại cửa hàng'}
                  </span>
                  {product.isReferencePrice && (
                    <span className="px-2 py-0.5 rounded bg-white text-slate-600 border border-blue-200 text-[11px] font-bold">
                      Nhắn Zalo để báo giá chính xác hôm nay
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-3 flex-wrap mt-1">
                  <span className="text-3xl font-extrabold text-[#0A4DA2] tabular-nums">
                    {formatVnd(product.salePrice)}
                  </span>
                  {product.listPrice && product.listPrice > product.salePrice && (
                    <span className="text-base text-slate-400 line-through tabular-nums">
                      {formatVnd(product.listPrice)}
                    </span>
                  )}
                  {discountPct && !product.discountLabel?.includes('%') && (
                    <span className="px-2 py-0.5 rounded-md bg-[#0A4DA2] text-white text-xs font-extrabold">
                      -{discountPct}%
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200">
                <div className="text-xs font-bold uppercase text-[#0A4DA2]">
                  {product.discountLabel || 'Sản phẩm chính hãng'}
                </div>
                <div className="text-2xl font-extrabold text-[#0A4DA2] mt-1">
                  Liên hệ tới cửa hàng
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Nhắn Zalo hoặc gọi Hotline 0912 894 260 để nhận báo giá theo model
                  và diện tích phòng/không gian thực tế.
                </p>
              </div>
            )}
          </div>

          {/* Inline 0% Installment Estimator */}
          {installment && product.salePrice && (
            <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-blue-100">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0A4DA2]">
                  <BadgePercent className="w-4 h-4" />
                  Ước tính Trả góp 0% lãi suất
                </span>
                <div className="flex items-center gap-1">
                  {[0, 20].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setDownPercent(pct)}
                      className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${
                        downPercent === pct
                          ? 'bg-[#0A4DA2] text-white'
                          : 'bg-white text-slate-700 border border-blue-200'
                      }`}
                    >
                      Trả trước {pct}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 mt-2.5">
                {TERM_OPTIONS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      months === m
                        ? 'bg-[#0A4DA2] text-white'
                        : 'bg-white text-slate-700 border border-blue-200'
                    }`}
                  >
                    {m} tháng
                  </button>
                ))}
              </div>

              <SplitFillRow
                className="mt-2.5 px-3 py-2 rounded-xl text-xs"
                left={
                  <span className="text-slate-600">
                    Trả trước:{' '}
                    <strong className="text-slate-900 tabular-nums">
                      {formatVnd(installment.downPayment)}
                    </strong>
                  </span>
                }
                right={
                  <span className="text-slate-700">
                    Góp mỗi tháng:{' '}
                    <strong className="text-base text-[#0A4DA2] tabular-nums">
                      {formatVnd(installment.monthlyPayment)}
                    </strong>
                  </span>
                }
              />
            </div>
          )}

          {/* Highlights */}
          <div className="mt-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Tính năng & Ưu điểm nổi bật
            </h2>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {product.highlights.map((hl, idx) => (
                <li key={hl}>
                  <ScrollReveal
                    direction={idx % 2 === 0 ? 'left' : 'right'}
                    delayMs={idx * 45}
                  >
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </div>

          {/* Pre-filled Zalo Inquiry Box */}
          <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 border border-blue-100">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-bold text-slate-600">
                Tin nhắn mẫu gửi Zalo:
              </span>
              <button
                type="button"
                onClick={() => {
                  void copyText(inquiryMessage);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0A4DA2] hover:underline cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy mẫu</span>
              </button>
            </div>
            <p className="text-xs text-slate-700 bg-white p-2.5 rounded-xl border border-blue-100 leading-relaxed">
              {inquiryMessage}
            </p>
          </div>

          {/* Primary Contact CTAs */}
          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={() => copyAndOpenZalo(inquiryMessage)}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#0068FF] hover:bg-blue-600 text-white font-extrabold text-sm shadow-md transition-colors cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Copy tin nhắn & Mở Chat Zalo ({storeInfo.hotlinePrimary})</span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={buildTelUrl(storeInfo.hotlinePrimary)}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white font-bold text-xs sm:text-[13px] whitespace-nowrap shadow-sm tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Hotline 1: {storeInfo.hotlinePrimary}</span>
              </a>
              <a
                href={buildTelUrl(storeInfo.hotlineSecondary)}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-[13px] whitespace-nowrap shadow-sm tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Hotline 2: {storeInfo.hotlineSecondary}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Dimension Diagram Section */}
      <DimensionDiagram product={product} />

      {/* Peer Comparison Section */}
      {peerProducts.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Sản phẩm cùng nhóm để đối chiếu & so sánh
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Đặt cạnh nhau để xem rõ chênh lệch kích thước và tính năng.
              </p>
            </div>
            <Link
              href={`/so-sanh?ids=${quickCompareIds.join(',')}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-xs sm:text-sm font-bold shadow-xs self-start"
            >
              <GitCompareArrows className="w-4 h-4" />
              <span>So sánh {quickCompareIds.length} máy này ngay</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {peerProducts.map((peer, idx) => (
              <ProductCard
                key={peer.id}
                product={peer}
                revealDirection={idx % 2 === 0 ? 'left' : 'right'}
                revealDelayMs={idx * 70}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
