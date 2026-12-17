import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { FloatingCompareAndContact } from '@/components/FloatingCompareAndContact';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { StoreProvider } from '@/context/StoreContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Điện Máy Ngọc Thành — Siêu Thị Điện Tử & Điện Lạnh Chính Hãng',
  description:
    'Website bán hàng điện tử - điện lạnh Điện Máy Ngọc Thành tại Thôn Hồng Thuận, Xã Giao Hoà, Tỉnh Ninh Bình. Lọc theo từng loại máy, so sánh 3 sản phẩm và xem sơ đồ kích thước chi tiết.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F8FAFC] text-slate-900 antialiased selection:bg-[#0A4DA2] selection:text-white">
        <StoreProvider>
          <div className="min-h-screen flex flex-col overflow-x-clip">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingCompareAndContact />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
