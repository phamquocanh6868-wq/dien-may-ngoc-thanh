'use client';

import { useState } from 'react';
import { BadgePercent, CheckCircle2, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { useStore } from '@/context/StoreContext';
import { CATEGORY_META } from '@/types/catalog';
import {
  buildInstallmentInquiryText,
  calculateInstallment,
  formatVnd,
} from '@/utils/formatters';

const DOWN_PAYMENT_OPTIONS = [0, 20, 30, 50];
const MONTH_OPTIONS = [3, 6, 9, 12];

export function InstallmentEstimator() {
  const { catalog, copyAndOpenZalo } = useStore();
  const { products, storeInfo } = catalog;

  const pricedProducts = products.filter(
    (p) =>
      p.active &&
      typeof p.salePrice === 'number' &&
      p.salePrice >= 3000000,
  );

  const featuredShortcuts = pricedProducts.slice(0, 3);

  const [selectedProductId, setSelectedProductId] = useState<string>(
    pricedProducts[0]?.id ?? 'custom',
  );
  const [customAmount, setCustomAmount] = useState<number>(10000000);
  const [downPercent, setDownPercent] = useState<number>(20);
  const [months, setMonths] = useState<number>(6);

  const selectedProduct = pricedProducts.find((p) => p.id === selectedProductId);
  const effectivePrice =
    selectedProduct?.salePrice ?? Math.max(2000000, customAmount);
  const effectiveLabel = selectedProduct
    ? selectedProduct.name
    : `Ngân sách dự kiến (${formatVnd(effectivePrice)})`;

  const result = calculateInstallment(effectivePrice, downPercent, months);
  const zaloMsg = buildInstallmentInquiryText(
    effectiveLabel,
    effectivePrice,
    downPercent,
    months,
    result.monthlyPayment,
    storeInfo.storeName,
  );

  return (
    <section
      id="tra-gop"
      className="bg-gradient-to-br from-[#072B5E] via-[#0A4DA2] to-[#0284C7] text-white py-12 border-y border-blue-800"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <ScrollReveal direction="left" className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0A4DA2] text-xs font-extrabold uppercase tracking-wide">
              <BadgePercent className="w-4 h-4" />
              <span>Hỗ trợ trả góp 0% lãi suất</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Mua sắm nhẹ nhàng — Trả góp 0% lãi suất
            </h2>

            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Áp dụng cho nhiều dòng Tivi, Tủ lạnh, Máy giặt, Điều hòa, Ghế
              massage Daikiosan, Bếp từ - Hút mùi và Máy lọc nước chính hãng.
            </p>

            <ul className="space-y-2.5 text-sm text-blue-50 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
                <span>Lãi suất 0% — minh bạch từng kỳ hạn 3–12 tháng</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
                <span>Trả trước linh hoạt 0%, 20%, 30% hoặc 50%</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
                <span>Giao hàng & lắp đặt tận nhà ngay khi duyệt</span>
              </li>
            </ul>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delayMs={80}
            showSplitBar
            className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-5 sm:p-7 shadow-2xl"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="installment-product-select"
                  className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2"
                >
                  1. Chọn sản phẩm có giá hoặc mức ngân sách dự kiến
                </label>

                <div className="flex flex-wrap gap-2 mb-2.5">
                  {featuredShortcuts.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedProductId(item.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedProductId === item.id
                          ? 'bg-[#0A4DA2] text-white shadow-sm'
                          : 'bg-blue-50 text-slate-700 hover:bg-blue-100 border border-blue-100'
                      }`}
                    >
                      {item.name} ({formatVnd(item.salePrice ?? 0)})
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedProductId('custom')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedProductId === 'custom'
                        ? 'bg-[#0284C7] text-white shadow-sm'
                        : 'bg-blue-50 text-slate-700 hover:bg-blue-100 border border-blue-100'
                    }`}
                  >
                    Tự chọn mức giá dự kiến
                  </button>
                </div>

                <select
                  id="installment-product-select"
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0A4DA2]"
                >
                  {CATEGORY_META.map((cat) => {
                    const groupItems = pricedProducts.filter(
                      (p) => p.category === cat.id,
                    );
                    if (groupItems.length === 0) return null;
                    return (
                      <optgroup key={cat.id} label={cat.label}>
                        {groupItems.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} — {formatVnd(item.salePrice ?? 0)}
                            {item.isReferencePrice ? ' (Tham khảo)' : ''}
                          </option>
                        ))}
                      </optgroup>
                    );
                  })}
                  <option value="custom">
                    Tự chọn mức ngân sách dự kiến ({formatVnd(customAmount)})
                  </option>
                </select>

                {selectedProductId === 'custom' && (
                  <div className="mt-3 p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                      <span>Giá trị sản phẩm dự kiến:</span>
                      <span className="text-base font-extrabold text-[#0A4DA2] tabular-nums">
                        {formatVnd(customAmount)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={3000000}
                      max={50000000}
                      step={500000}
                      value={customAmount}
                      onChange={(e) => setCustomAmount(Number(e.target.value))}
                      aria-label="Ngân sách dự kiến"
                      className="w-full accent-[#0A4DA2] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400 mt-1 tabular-nums">
                      <span>3.000.000đ</span>
                      <span>25.000.000đ</span>
                      <span>50.000.000đ</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                    2. Tỷ lệ trả trước
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {DOWN_PAYMENT_OPTIONS.map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setDownPercent(pct)}
                        className={`py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          downPercent === pct
                            ? 'bg-slate-900 text-white'
                            : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
                        }`}
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                    3. Kỳ hạn trả góp
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {MONTH_OPTIONS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        className={`py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          months === m
                            ? 'bg-[#0A4DA2] text-white'
                            : 'bg-blue-50 text-slate-700 hover:bg-blue-100'
                        }`}
                      >
                        {m} tháng
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                <div>
                  <div className="text-[11px] font-bold text-slate-500 uppercase">
                    Số tiền trả trước ({downPercent}%)
                  </div>
                  <div className="text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
                    {formatVnd(result.downPayment)}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold text-slate-500 uppercase">
                    Khoản còn lại (0% lãi)
                  </div>
                  <div className="text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
                    {formatVnd(result.financedAmount)}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold text-[#0A4DA2] uppercase">
                    Góp mỗi tháng ({months} kỳ)
                  </div>
                  <div className="text-2xl font-extrabold text-[#0A4DA2] tabular-nums mt-0.5">
                    {formatVnd(result.monthlyPayment)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => copyAndOpenZalo(zaloMsg)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#0068FF] hover:bg-blue-600 text-white font-extrabold text-sm shadow-md transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Gửi phương án trả góp này qua Zalo</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
