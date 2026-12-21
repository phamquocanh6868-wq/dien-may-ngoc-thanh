'use client';

import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Image as ImageIcon,
  Maximize2,
  MessageCircle,
  X,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { useStore } from '@/context/StoreContext';
import { buildPosterInquiryText } from '@/utils/formatters';

export function PosterGallerySection() {
  const { catalog, copyAndOpenZalo } = useStore();
  const { posters, storeInfo } = catalog;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + posters.length) % posters.length,
        );
      }
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % posters.length,
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedIndex, posters.length]);

  if (posters.length === 0) return null;

  const activePoster =
    selectedIndex !== null ? posters[selectedIndex] : undefined;

  return (
    <section id="poster-uu-dai" className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0A4DA2]">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Ấn phẩm & Bảng tin khuyến mãi</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Thư viện Poster Khuyến Mãi Tại Cửa Hàng
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Bấm vào từng poster để xem phóng to sắc nét, lưu ảnh hoặc hỏi ngay
          chương trình qua Zalo.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {posters.map((poster, idx) => (
          <ScrollReveal
            key={poster.id}
            direction={idx % 2 === 0 ? 'left' : 'right'}
            delayMs={(idx % 2) * 60}
            showSplitBar
            className="h-full"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative w-full h-full bg-white rounded-2xl border border-blue-100 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#0A4DA2] transition-all text-left cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-blue-50/70">
                <img
                  src={poster.imageUrl}
                  alt={poster.title}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#072B5E]/0 group-hover:bg-[#072B5E]/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#0A4DA2] text-xs font-bold shadow-md">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Phóng to</span>
                  </span>
                </div>
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-[#0A4DA2]/90 text-white text-[11px] font-bold">
                  {poster.category}
                </span>
              </div>

              <div className="p-3">
                <h3 className="text-sm font-bold text-slate-900 line-clamp-1">
                  {poster.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 mt-0.5">
                  {poster.campaignNote}
                </p>
              </div>
            </button>
          </ScrollReveal>
        ))}
      </div>

      {activePoster && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePoster.title}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white gap-3">
              <div>
                <span className="text-xs font-bold uppercase text-sky-300">
                  {activePoster.category} ({selectedIndex + 1}/{posters.length})
                </span>
                <h3 className="text-base sm:text-lg font-extrabold">
                  {activePoster.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Đóng xem poster"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              {posters.length > 1 && (
                <button
                  type="button"
                  aria-label="Poster trước"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + posters.length) % posters.length,
                    )
                  }
                  className="absolute left-0 sm:left-2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              <img
                src={activePoster.imageUrl}
                alt={activePoster.title}
                className="max-h-[70vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain bg-white"
              />

              {posters.length > 1 && (
                <button
                  type="button"
                  aria-label="Poster tiếp theo"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % posters.length)
                  }
                  className="absolute right-0 sm:right-2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  copyAndOpenZalo(
                    buildPosterInquiryText(activePoster, storeInfo.storeName),
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0068FF] hover:bg-blue-600 text-white font-bold text-sm shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hỏi ưu đãi trong poster qua Zalo</span>
              </button>

              <a
                href={activePoster.imageUrl}
                download={`${activePoster.id}.jpg`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Tải ảnh về máy</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
