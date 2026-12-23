import type {
  InstallationClearance,
  Product,
  ProductDimensions,
  PromoPoster,
} from '@/types/catalog';

export function formatVnd(amount: number): string {
  const rounded = Math.round(amount);
  return `${rounded.toLocaleString('vi-VN')}đ`;
}

export function formatDimensionValue(
  cm: number,
  unit: 'cm' | 'mm',
): string {
  if (unit === 'mm') {
    return `${Math.round(cm * 10)} mm`;
  }
  return `${Number(cm.toFixed(1))} cm`;
}

export function calculateDiscountPercent(
  listPrice?: number,
  salePrice?: number,
): number | null {
  if (!listPrice || !salePrice || listPrice <= 0 || salePrice >= listPrice) {
    return null;
  }
  const pct = ((listPrice - salePrice) / listPrice) * 100;
  return Math.round(pct * 10) / 10;
}

export function calculateInstallment(
  price: number,
  downPaymentPercent: number,
  months: number,
): {
  downPayment: number;
  financedAmount: number;
  monthlyPayment: number;
} {
  const safePrice = Math.max(0, price);
  const safeDownPct = Math.min(90, Math.max(0, downPaymentPercent));
  const safeMonths = Math.max(1, Math.round(months));

  const downPayment = Math.round((safePrice * safeDownPct) / 100);
  const financedAmount = Math.max(0, safePrice - downPayment);
  const monthlyPayment = Math.round(financedAmount / safeMonths);

  return {
    downPayment,
    financedAmount,
    monthlyPayment,
  };
}

export type SpaceFitStatus = 'fit' | 'tight' | 'no-fit';

export interface SpaceFitEvaluation {
  status: SpaceFitStatus;
  requiredWithClearance: ProductDimensions;
  issues: string[];
}

/**
 * Kiểm tra xem vị trí đặt máy tại nhà khách (cm) có vừa kích thước thân máy + khoảng hở kỹ thuật hay không.
 */
export function evaluateSpaceFit(
  dimensions: ProductDimensions,
  clearance: InstallationClearance,
  availableSpace: ProductDimensions,
): SpaceFitEvaluation {
  const requiredWidth = Number((dimensions.width + clearance.sides * 2).toFixed(1));
  const requiredHeight = Number((dimensions.height + clearance.top).toFixed(1));
  const requiredDepth = Number((dimensions.depth + clearance.back).toFixed(1));

  const issues: string[] = [];
  let fitsBody = true;

  if (availableSpace.width < dimensions.width) {
    fitsBody = false;
    issues.push(
      `Chiều rộng vị trí (${availableSpace.width} cm) nhỏ hơn thân máy (${dimensions.width} cm).`,
    );
  } else if (availableSpace.width < requiredWidth) {
    issues.push(
      `Vừa thân máy nhưng thiếu khoảng hở 2 bên (khuyến nghị tối thiểu ${requiredWidth} cm).`,
    );
  }

  if (availableSpace.height < dimensions.height) {
    fitsBody = false;
    issues.push(
      `Chiều cao vị trí (${availableSpace.height} cm) thấp hơn thân máy (${dimensions.height} cm).`,
    );
  } else if (availableSpace.height < requiredHeight) {
    issues.push(
      `Vừa thân máy nhưng thiếu khoảng thoáng phía trên (khuyến nghị tối thiểu ${requiredHeight} cm).`,
    );
  }

  if (availableSpace.depth < dimensions.depth) {
    fitsBody = false;
    issues.push(
      `Chiều sâu vị trí (${availableSpace.depth} cm) nông hơn thân máy (${dimensions.depth} cm).`,
    );
  } else if (availableSpace.depth < requiredDepth) {
    issues.push(
      `Vừa thân máy nhưng thiếu khoảng hở phía sau đi dây/tản nhiệt (khuyến nghị ${requiredDepth} cm).`,
    );
  }

  let status: SpaceFitStatus = 'fit';
  if (!fitsBody) {
    status = 'no-fit';
  } else if (issues.length > 0) {
    status = 'tight';
  }

  return {
    status,
    requiredWithClearance: {
      width: requiredWidth,
      height: requiredHeight,
      depth: requiredDepth,
    },
    issues,
  };
}

export function normalizeVietnamese(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function buildTelUrl(phone: string): string {
  return `tel:${normalizePhoneDigits(phone)}`;
}

export function buildZaloUrl(zaloPhone: string): string {
  const digits = zaloPhone.replace(/\D/g, '');
  return `https://zalo.me/${digits}`;
}

const OFFICIAL_MAPS_PLACE_QUERY =
  /0x[0-9a-f]+:0x([0-9a-f]+)/i;
const COORDS_IN_URL_REGEX = /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/;
const AT_COORDS_REGEX = /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/;

export function buildGoogleMapsUrl(query: string): string {
  const trimmed = query.trim();
  if (/^https?:\/\/(?:www\.|maps\.)?google\.[^/]+\/maps/i.test(trimmed)) {
    return trimmed;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trimmed)}`;
}

export function buildGoogleMapsEmbedUrl(query: string): string {
  const trimmed = query.trim();
  if (/^https?:\/\/(?:www\.|maps\.)?google\.[^/]+\/maps/i.test(trimmed)) {
    const cidMatch = trimmed.match(OFFICIAL_MAPS_PLACE_QUERY);
    if (cidMatch?.[1]) {
      try {
        const cid = BigInt(`0x${cidMatch[1]}`).toString();
        return `https://maps.google.com/maps?cid=${cid}&hl=vi&z=17&ie=UTF8&iwloc=B&output=embed`;
      } catch {
        // Fallback to coordinates extraction below
      }
    }
    const exactCoords =
      trimmed.match(COORDS_IN_URL_REGEX) ?? trimmed.match(AT_COORDS_REGEX);
    if (exactCoords) {
      return `https://maps.google.com/maps?q=${exactCoords[1]},${exactCoords[2]}&hl=vi&z=17&ie=UTF8&iwloc=&output=embed`;
    }
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function buildProductInquiryText(
  product: Pick<Product, 'name' | 'brand' | 'salePrice' | 'discountLabel'>,
  storeName = 'Điện Máy Ngọc Thành',
): string {
  const priceText = product.salePrice
    ? `giá ưu đãi ${formatVnd(product.salePrice)}`
    : product.discountLabel
      ? `chương trình ${product.discountLabel}`
      : 'báo giá tốt nhất';
  return `Chào ${storeName}, mình muốn tư vấn sản phẩm "${product.name}" (Hãng ${product.brand}, ${priceText}). Shop hỗ trợ báo giá & lắp đặt giúp mình nhé!`;
}

export function buildPosterInquiryText(
  poster: Pick<PromoPoster, 'title' | 'campaignNote'>,
  storeName = 'Điện Máy Ngọc Thành',
): string {
  return `Chào ${storeName}, mình quan tâm chương trình "${poster.title}" (${poster.campaignNote}). Tư vấn chi tiết giúp mình nhé!`;
}

export function buildInstallmentInquiryText(
  productName: string,
  price: number,
  downPercent: number,
  months: number,
  monthlyPayment: number,
  storeName = 'Điện Máy Ngọc Thành',
): string {
  return `Chào ${storeName}, mình muốn tư vấn trả góp 0% cho "${productName}" (giá ${formatVnd(price)}), trả trước ${downPercent}% trong ${months} tháng (dự kiến ${formatVnd(monthlyPayment)}/tháng).`;
}
