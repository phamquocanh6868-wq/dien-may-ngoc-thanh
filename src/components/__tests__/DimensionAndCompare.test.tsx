import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ComparePage from '@/app/so-sanh/page';
import { DimensionDiagram } from '@/components/DimensionDiagram';
import { ProductDetailView } from '@/components/ProductDetailView';
import { StoreProvider } from '@/context/StoreContext';
import { FALLBACK_CATALOG } from '@/data/fallbackCatalog';

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const mockSearchParams = new URLSearchParams(
  'ids=tv-samsung-55,tv-lg-55,tv-sony-55',
);

vi.mock('next/navigation', () => ({
  useSearchParams: () => mockSearchParams,
}));

describe('DimensionDiagram, ProductDetailView & ComparePage', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Offline test'));
    window.sessionStorage?.clear?.();
    window.localStorage?.clear?.();
  });

  it('toggles cm/mm units and evaluates available space dynamically', () => {
    const tv = FALLBACK_CATALOG.products[0];
    render(<DimensionDiagram product={tv} />);

    expect(screen.getAllByText('123 cm').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByText('Đơn vị mm'));
    expect(screen.getAllByText('1230 mm').length).toBeGreaterThan(0);

    const widthInput = screen.getByLabelText('Chiều rộng vị trí đặt máy');
    fireEvent.change(widthInput, { target: { value: '100' } });
    expect(
      screen.getByText(/Không vừa vị trí hiện tại/i),
    ).toBeInTheDocument();
  });

  it('renders product detail page with compare toggle and dimension blueprint', async () => {
    render(
      <StoreProvider>
        <ProductDetailView productId="tv-samsung-55" />
      </StoreProvider>,
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Bản vẽ thông số & Sơ đồ kích thước kỹ thuật/i),
      ).toBeInTheDocument();
    });

    expect(
      screen.getAllByText('Samsung Smart Tivi 55 Inch 4K').length,
    ).toBeGreaterThan(0);
    expect(screen.getByText('7.999.000đ')).toBeInTheDocument();

    const compareBtn = screen.getByText('+ Thêm vào so sánh');
    fireEvent.click(compareBtn);
    expect(screen.getByText('Đã thêm so sánh')).toBeInTheDocument();
  });

  it('renders dedicated SVG blueprints for top-load washer, desktop purifier, undersink purifier, and filter kit', () => {
    const targetIds = [
      'mg-cua-tren',
      'mln-daikiosan-de-ban',
      'mln-am-tu-de-gam',
      'mln-bo-11-loi-ro',
    ];
    for (const id of targetIds) {
      const product = FALLBACK_CATALOG.products.find((p) => p.id === id)!;
      const { unmount } = render(<DimensionDiagram product={product} />);
      expect(
        screen.getByLabelText(`Sơ đồ mặt trước ${product.name}`),
      ).toBeInTheDocument();
      unmount();
    }
  });

  it('renders 3-product comparison matrix and toggles differences', async () => {
    render(
      <StoreProvider>
        <ComparePage />
      </StoreProvider>,
    );

    await waitFor(() => {
      expect(
        screen.getAllByText('Samsung Smart Tivi 55 Inch 4K').length,
      ).toBeGreaterThan(0);
    });

    expect(
      screen.getAllByText('LG Smart Tivi 4K ThinQ AI (55–65 Inch)').length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText('Sony Google TV 4K Bravia Chính hãng').length,
    ).toBeGreaterThan(0);

    // Dimensions row & contact-for-price fallback are visible
    expect(screen.getByText('Kích thước (R × C × S)')).toBeInTheDocument();
    expect(screen.getAllByText('Liên hệ tới cửa hàng').length).toBeGreaterThanOrEqual(2);

    // Toggle "Chỉ hiện điểm khác biệt": identical "Loại máy" row should disappear while "Thương hiệu" stays
    fireEvent.click(screen.getByLabelText('Chỉ hiện điểm khác biệt'));
    expect(screen.queryByText('Loại máy')).not.toBeInTheDocument();
    expect(screen.getByText('Thương hiệu')).toBeInTheDocument();
  });

  it('displays Liên hệ tới cửa hàng on unpriced product detail page and accurate mm dimensions on DM208', async () => {
    const { unmount } = render(
      <StoreProvider>
        <ProductDetailView productId="gm-daikiosan-vip" />
      </StoreProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText('Liên hệ tới cửa hàng')).toBeInTheDocument();
    });
    unmount();

    const dm208 = FALLBACK_CATALOG.products.find(
      (p) => p.id === 'gd-daikiosan-dm208',
    )!;
    render(<DimensionDiagram product={dm208} />);
    fireEvent.click(screen.getByText('Đơn vị mm'));
    expect(screen.getAllByText('645 mm').length).toBeGreaterThan(0);
    expect(screen.getAllByText('1315 mm').length).toBeGreaterThan(0);
  });
});
