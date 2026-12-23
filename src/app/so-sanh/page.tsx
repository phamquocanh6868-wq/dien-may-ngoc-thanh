'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  Check,
  GitCompareArrows,
  MessageCircle,
  Plus,
  Ruler,
  Trash2,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { CATEGORY_META, type Product } from '@/types/catalog';
import { formatVnd } from '@/utils/formatters';

const PRESET_COMPARISONS = [
  {
    label: 'So sánh 3 Máy giặt (Ngang / Đứng / Giặt sấy)',
    ids: ['mg-cua-truoc', 'mg-cua-tren', 'mg-giat-say-2in1'],
  },
  {
    label: 'So sánh 3 Máy lọc nước (Tủ đứng / Để bàn / Âm tủ)',
    ids: ['mln-mutosi-11', 'mln-daikiosan-de-ban', 'mln-am-tu-de-gam'],
  },
  {
    label: 'So sánh 3 Smart Tivi 4K',
    ids: ['tv-samsung-55', 'tv-lg-55', 'tv-sony-55'],
  },
  {
    label: 'So sánh 3 Tủ lạnh Inverter',
    ids: ['tl-4-canh', 'tl-2-canh', 'tl-ngan-da-duoi'],
  },
];

interface ComparisonRow {
  key: string;
  label: string;
  render: (p: Product) => string;
  isDifferent: (items: Product[]) => boolean;
}

function ComparePageContent() {
  const searchParams = useSearchParams();
  const {
    catalog,
    compareIds,
    compareProducts,
    setCompareSlot,
    setCompareIdsDirect,
    clearCompare,
    contactProductZalo,
  } = useStore();

  const [diffOnly, setDiffOnly] = useState(false);

  const idsParam = searchParams.get('ids') ?? '';

  useEffect(() => {
    if (idsParam) {
      const parsed = idsParam
        .split(',')
        .map((s) => s.trim())
        .filter((id) => catalog.products.some((p) => p.id === id))
        .slice(0, 3);
      if (parsed.length > 0) {
        setCompareIdsDirect(parsed);
      }
    }
  }, [idsParam, catalog.products, setCompareIdsDirect]);

  const rows: ComparisonRow[] = [
    {
      key: 'brand',
      label: 'Thương hiệu',
      render: (p) => p.brand,
      isDifferent: (items) => new Set(items.map((i) => i.brand)).size > 1,
    },
    {
      key: 'category',
      label: 'Loại máy',
      render: (p) =>
        CATEGORY_META.find((c) => c.id === p.category)?.label ?? p.category,
      isDifferent: (items) => new Set(items.map((i) => i.category)).size > 1,
    },
    {
      key: 'price',
      label: 'Giá bán / Ưu đãi',
      render: (p) =>
        p.salePrice
          ? `${formatVnd(p.salePrice)}${p.isReferencePrice ? ' (Tham khảo)' : ''}${p.listPrice ? ` • Niêm yết ${formatVnd(p.listPrice)}` : ''}`
          : 'Liên hệ tới cửa hàng',
      isDifferent: (items) =>
        new Set(items.map((i) => i.salePrice ?? 'contact')).size > 1,
    },
    {
      key: 'household',
      label: 'Phù hợp gia đình',
      render: (p) =>
        p.householdSize ? `${p.householdSize} người` : 'Mọi gia đình',
      isDifferent: (items) =>
        new Set(items.map((i) => i.householdSize ?? '')).size > 1,
    },
    {
      key: 'installment',
      label: 'Trả góp 0%',
      render: (p) => (p.installment0 ? 'Có hỗ trợ trả góp 0%' : 'Thanh toán trực tiếp'),
      isDifferent: (items) =>
        new Set(items.map((i) => i.installment0)).size > 1,
    },
    {
      key: 'capacity',
      label: 'Dung tích / Kích cỡ',
      render: (p) => p.capacityOrSize,
      isDifferent: (items) =>
        new Set(items.map((i) => i.capacityOrSize)).size > 1,
    },
    {
      key: 'power',
      label: 'Công suất & Công nghệ',
      render: (p) => p.powerSpec,
      isDifferent: (items) => new Set(items.map((i) => i.powerSpec)).size > 1,
    },
    {
      key: 'dimensions',
      label: 'Kích thước (R × C × S)',
      render: (p) =>
        `${p.dimensionsCm.width} × ${p.dimensionsCm.height} × ${p.dimensionsCm.depth} cm`,
      isDifferent: (items) =>
        new Set(
          items.map(
            (i) =>
              `${i.dimensionsCm.width}x${i.dimensionsCm.height}x${i.dimensionsCm.depth}`,
          ),
        ).size > 1,
    },
    {
      key: 'clearance',
      label: 'Khoảng hở khuyến nghị',
      render: (p) =>
        `Trên ${p.clearanceCm.top} cm • 2 bên ${p.clearanceCm.sides} cm • Sau ${p.clearanceCm.back} cm`,
      isDifferent: (items) =>
        new Set(
          items.map(
            (i) =>
              `${i.clearanceCm.top}-${i.clearanceCm.sides}-${i.clearanceCm.back}`,
          ),
        ).size > 1,
    },
    {
      key: 'weight',
      label: 'Trọng lượng',
      render: (p) => `${p.weightKg} kg`,
      isDifferent: (items) => new Set(items.map((i) => i.weightKg)).size > 1,
    },
    {
      key: 'warranty',
      label: 'Chế độ bảo hành',
      render: (p) => p.warranty,
      isDifferent: (items) => new Set(items.map((i) => i.warranty)).size > 1,
    },
    {
      key: 'gifts',
      label: 'Ưu đãi & Quà tặng',
      render: (p) => p.gifts || 'Giao hàng & lắp đặt tận nơi',
      isDifferent: (items) => new Set(items.map((i) => i.gifts ?? '')).size > 1,
    },
  ];

  const visibleRows =
    diffOnly && compareProducts.length >= 2
      ? rows.filter((row) => row.isDifferent(compareProducts))
      : rows;

  const slotIndices = [0, 1, 2];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Card */}
      <div className="bg-white rounded-3xl border border-blue-100 p-5 sm:p-7 shadow-xs mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0A4DA2]">
              <GitCompareArrows className="w-4 h-4" />
              <span>Công cụ đối chiếu thông số</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              So sánh tối đa 3 sản phẩm cùng lúc
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Chọn tối đa 3 thiết bị điện tử – điện lạnh để xem nhanh sự khác
              biệt về giá, công suất, kích thước lắp đặt và bảo hành.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {compareProducts.length >= 2 && (
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50 border border-blue-200 text-xs font-bold text-[#0A4DA2] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={diffOnly}
                  onChange={(e) => setDiffOnly(e.target.checked)}
                  className="w-4 h-4 accent-[#0A4DA2] rounded"
                />
                <span>Chỉ hiện điểm khác biệt</span>
              </label>
            )}

            {compareProducts.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa danh sách</span>
              </button>
            )}
          </div>
        </div>

        {/* Preset Quick Compare Pills */}
        <div className="mt-4 pt-4 border-t border-blue-50 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500">
            Gợi ý so sánh nhanh:
          </span>
          {PRESET_COMPARISONS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setCompareIdsDirect(preset.ids)}
              className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-[#0A4DA2] text-[#0A4DA2] hover:text-white border border-blue-200 text-xs font-bold transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Product Slot Pickers + Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {slotIndices.map((slotIdx) => {
          const item = compareProducts[slotIdx];
          return (
            <div
              key={slotIdx}
              className="bg-white rounded-2xl border border-blue-200 p-4 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-extrabold uppercase text-[#0A4DA2]">
                    Sản phẩm {slotIdx + 1}
                  </span>
                  {item && (
                    <button
                      type="button"
                      onClick={() => setCompareSlot(slotIdx, null)}
                      className="text-xs font-semibold text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      Bỏ chọn
                    </button>
                  )}
                </div>

                {item ? (
                  <div className="flex gap-3 items-center">
                    <Link
                      href={`/san-pham/${item.id}`}
                      className="w-20 h-20 rounded-xl bg-blue-50/50 border border-blue-100 p-2 shrink-0 flex items-center justify-center"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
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
                    </Link>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#0A4DA2] uppercase">
                        {item.brand}
                      </div>
                      <Link
                        href={`/san-pham/${item.id}`}
                        className="text-sm font-extrabold text-slate-900 hover:text-[#0A4DA2] line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      <div className="text-sm font-extrabold text-[#0A4DA2] mt-1 tabular-nums">
                        {item.salePrice
                          ? formatVnd(item.salePrice)
                          : item.discountLabel || 'Báo giá Zalo'}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-5 text-center border border-dashed border-blue-200 rounded-xl bg-blue-50/40">
                    <Plus className="w-6 h-6 text-[#0A4DA2] mx-auto mb-1" />
                    <div className="text-xs font-bold text-slate-600">
                      Chọn sản phẩm để so sánh
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 pt-3 border-t border-blue-50">
                <select
                  value={item?.id ?? ''}
                  onChange={(e) =>
                    setCompareSlot(slotIdx, e.target.value || null)
                  }
                  aria-label={`Chọn sản phẩm cho ô so sánh ${slotIdx + 1}`}
                  className="w-full px-3 py-2 rounded-xl bg-blue-50/70 border border-blue-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0A4DA2]"
                >
                  <option value="">
                    {item ? 'Đổi sang sản phẩm khác...' : '-- Chọn một sản phẩm --'}
                  </option>
                  {CATEGORY_META.map((cat) => {
                    const catOpts = catalog.products.filter(
                      (p) => p.active && p.category === cat.id,
                    );
                    if (catOpts.length === 0) return null;
                    return (
                      <optgroup key={cat.id} label={cat.label}>
                        {catOpts.map((opt) => (
                          <option
                            key={opt.id}
                            value={opt.id}
                            disabled={
                              compareIds.includes(opt.id) &&
                              opt.id !== item?.id
                            }
                          >
                            {opt.name} ({opt.brand})
                          </option>
                        ))}
                      </optgroup>
                    );
                  })}
                </select>
              </div>
            </div>
          );
        })}
      </div>

      {/* Side-by-Side Comparison Matrix */}
      {compareProducts.length > 0 ? (
        <div className="bg-white rounded-3xl border border-blue-200 shadow-sm overflow-hidden">
          <div className="md:hidden px-4 py-2 bg-blue-50 text-[11px] font-bold text-[#0A4DA2] border-b border-blue-100">
            Mẹo trên điện thoại: Vuốt ngang bảng để xem hết cả {compareProducts.length} cột sản phẩm →
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#072B5E] text-white">
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider w-44 sticky left-0 bg-[#072B5E] z-10 border-r border-blue-800">
                    Tiêu chí so sánh
                  </th>
                  {compareProducts.map((p) => (
                    <th
                      key={p.id}
                      className="p-4 text-sm font-extrabold min-w-[200px] border-r border-blue-800/50 last:border-r-0"
                    >
                      <Link
                        href={`/san-pham/${p.id}`}
                        className="hover:text-sky-300 transition-colors"
                      >
                        {p.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-blue-100 text-xs sm:text-sm">
                {visibleRows.map((row) => {
                  const differs =
                    compareProducts.length >= 2 &&
                    row.isDifferent(compareProducts);
                  return (
                    <tr
                      key={row.key}
                      className={differs ? 'bg-blue-50/35' : 'bg-white'}
                    >
                      <td className="p-4 font-bold text-slate-700 sticky left-0 bg-blue-50/95 backdrop-blur-xs z-10 border-r border-blue-100">
                        <div className="flex items-center justify-between gap-2">
                          <span>{row.label}</span>
                          {differs && (
                            <span className="px-1.5 py-0.5 rounded bg-sky-100 text-[#0A4DA2] text-[10px] font-extrabold shrink-0">
                              Khác
                            </span>
                          )}
                        </div>
                      </td>
                      {compareProducts.map((p) => (
                        <td
                          key={p.id}
                          className={`p-4 border-r border-blue-50 last:border-r-0 ${
                            row.key === 'price'
                              ? 'font-extrabold text-[#0A4DA2] tabular-nums'
                              : row.key === 'dimensions'
                                ? 'font-bold text-slate-900 tabular-nums'
                                : 'text-slate-700 font-medium'
                          }`}
                        >
                          {row.render(p)}
                        </td>
                      ))}
                    </tr>
                  );
                })}

                {/* Highlights comparison row */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 sticky left-0 bg-blue-50/95 z-10 border-r border-blue-100 align-top">
                    Điểm nổi bật
                  </td>
                  {compareProducts.map((p) => (
                    <td
                      key={p.id}
                      className="p-4 border-r border-blue-50 last:border-r-0 align-top"
                    >
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {p.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Actions row */}
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-700 sticky left-0 bg-blue-50 z-10 border-r border-blue-100">
                    Thao tác nhanh
                  </td>
                  {compareProducts.map((p) => (
                    <td
                      key={p.id}
                      className="p-4 border-r border-blue-50 last:border-r-0"
                    >
                      <div className="flex flex-col gap-2">
                        <Link
                          href={`/san-pham/${p.id}`}
                          className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-xs font-bold"
                        >
                          <Ruler className="w-3.5 h-3.5" />
                          <span>Sơ đồ kích thước</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => contactProductZalo(p)}
                          className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#0068FF] hover:bg-blue-600 text-white text-xs font-bold cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Tư vấn Zalo máy này</span>
                        </button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-dashed border-blue-200 p-10 text-center">
          <GitCompareArrows className="w-10 h-10 text-[#0A4DA2] mx-auto mb-3" />
          <h2 className="text-lg font-extrabold text-slate-900">
            Chưa có sản phẩm nào trong danh sách so sánh
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-lg mx-auto">
            Bạn có thể chọn trực tiếp từ 3 ô phía trên, chọn một bộ so sánh gợi
            ý, hoặc quay lại Bộ lọc để tích chọn sản phẩm.
          </p>
          <Link
            href="/san-pham"
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-sm font-bold"
          >
            <span>Đi tới Bộ lọc sản phẩm</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-sm text-slate-500">
          Đang tải bảng so sánh...
        </div>
      }
    >
      <ComparePageContent />
    </Suspense>
  );
}
