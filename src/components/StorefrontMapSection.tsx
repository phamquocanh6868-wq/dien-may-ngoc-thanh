'use client';

import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Store,
  Users,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { useStore } from '@/context/StoreContext';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsUrl,
  buildTelUrl,
  buildZaloUrl,
} from '@/utils/formatters';

export function StorefrontMapSection() {
  const { catalog } = useStore();
  const { storeInfo } = catalog;

  return (
    <section
      id="cua-hang"
      className="bg-white border-t border-blue-100 py-12"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-7">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0A4DA2]">
            <Store className="w-3.5 h-3.5" />
            <span>Cửa hàng thực tế & Chỉ đường</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Đến trải nghiệm trực tiếp tại {storeInfo.storeName}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Không gian trưng bày đa dạng mẫu mã chính hãng, đội ngũ kỹ thuật
            giao lắp tận nhà nhanh chóng.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <ScrollReveal
            direction="left"
            className="lg:col-span-5 flex flex-col bg-[#072B5E] rounded-3xl overflow-hidden shadow-lg text-white"
          >
            <div className="relative flex-1 min-h-[280px] h-full overflow-hidden">
              <img
                src="/images/storefront.jpg"
                alt={`Mặt tiền cửa hàng ${storeInfo.storeName}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#072B5E] via-[#072B5E]/75 to-transparent p-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#0A4DA2] text-xs font-extrabold">
                  <Users className="w-3.5 h-3.5" />
                  <span>Đông đảo bà con địa phương tin chọn</span>
                </div>
                <p className="text-sm text-blue-50 font-medium mt-2 leading-relaxed">
                  Phân phối chính hãng Samsung, Sony, LG, Toshiba, Panasonic,
                  Mutosi, Daikiosan... ngay tại Hồng Thuận, Giao Hoà.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delayMs={80}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-blue-50/70 rounded-3xl p-5 border border-blue-100">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white text-[#0A4DA2] border border-blue-100 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-500">
                      Địa chỉ cửa hàng
                    </div>
                    <div className="text-sm font-bold text-slate-900 mt-0.5">
                      {storeInfo.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white text-[#0A4DA2] border border-blue-100 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-500">
                      Giờ mở cửa
                    </div>
                    <div className="text-sm font-bold text-slate-900 mt-0.5">
                      {storeInfo.openingHours}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 flex flex-col justify-center">
                <a
                  href={buildTelUrl(storeInfo.hotlinePrimary)}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0A4DA2] hover:bg-[#083C82] text-white text-sm font-bold shadow-sm transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hotline 1: {storeInfo.hotlinePrimary}</span>
                </a>

                <a
                  href={buildTelUrl(storeInfo.hotlineSecondary)}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-sm transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hotline 2: {storeInfo.hotlineSecondary}</span>
                </a>

                <div className="flex items-center gap-2">
                  <a
                    href={buildZaloUrl(storeInfo.zaloPhone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#0068FF] hover:bg-blue-600 text-white text-xs font-bold shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat Zalo</span>
                  </a>

                  {storeInfo.facebookUrl && (
                    <a
                      href={storeInfo.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white hover:bg-blue-50 text-[#0A4DA2] border border-blue-200 text-xs font-bold transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Facebook</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="relative flex-1 min-h-[260px] rounded-3xl overflow-hidden border border-blue-100 shadow-sm bg-blue-50">
              <iframe
                title={`Bản đồ ${storeInfo.storeName}`}
                src={buildGoogleMapsEmbedUrl(storeInfo.mapsQuery)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[260px] border-0"
              />
              <a
                href={buildGoogleMapsUrl(storeInfo.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/95 hover:bg-white text-[#0A4DA2] text-xs font-extrabold shadow-lg border border-blue-200 transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Mở chỉ đường Google Maps</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
