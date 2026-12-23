export type CategoryId =
  | 'tivi'
  | 'am-thanh'
  | 'tu-lanh'
  | 'may-giat'
  | 'dieu-hoa'
  | 'may-loc-nuoc'
  | 'bep-hut-mui'
  | 'ghe-massage'
  | 'gia-dung'
  | 'phu-kien';

export type DiagramType =
  | 'tv'
  | 'fridge'
  | 'washer'
  | 'washer-top'
  | 'ac'
  | 'purifier'
  | 'purifier-desktop'
  | 'purifier-undersink'
  | 'filter-kit'
  | 'cooktop'
  | 'massage'
  | 'appliance';

export type HouseholdSize = '2-3' | '4-5' | '6+';
export type WasherType = 'long-ngang' | 'long-dung' | 'giat-say' | 'may-say';
export type PurifierInstallType = 'tu-dung' | 'de-ban' | 'am-tu' | 'bo-loi';
export type PurifierTech = 'ro-tieu-chuan' | 'hydrogen-ion-kiem' | 'loi-thay-the';

export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface InstallationClearance {
  top: number;
  sides: number;
  back: number;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  group: 'dien-tu' | 'dien-lanh' | 'gia-dung';
}

export const CATEGORY_META: CategoryMeta[] = [
  {
    id: 'tivi',
    label: 'Smart Tivi 4K & Đầu thu',
    shortLabel: 'Tivi',
    description: 'Samsung, LG, Sony, Toshiba, Hisense, TCL',
    group: 'dien-tu',
  },
  {
    id: 'am-thanh',
    label: 'Âm thanh & Karaoke',
    shortLabel: 'Âm thanh',
    description: 'Loa kéo, loa full, vang số, đẩy công suất, micro',
    group: 'dien-tu',
  },
  {
    id: 'tu-lanh',
    label: 'Tủ lạnh, Tủ đông & Tủ mát',
    shortLabel: 'Tủ lạnh - Đông',
    description: 'Toshiba, Panasonic, LG, Samsung, Sanaky, Hòa Phát',
    group: 'dien-lanh',
  },
  {
    id: 'may-giat',
    label: 'Máy giặt & Máy sấy',
    shortLabel: 'Máy giặt - Sấy',
    description: 'Lồng ngang, lồng đứng, giặt sấy & máy sấy quần áo',
    group: 'dien-lanh',
  },
  {
    id: 'dieu-hoa',
    label: 'Điều hòa Inverter',
    shortLabel: 'Điều hòa',
    description: 'Panasonic, Daikin, Midea, Casper, Funiki, Hisense',
    group: 'dien-lanh',
  },
  {
    id: 'may-loc-nuoc',
    label: 'Máy lọc nước & Lõi lọc',
    shortLabel: 'Máy lọc nước',
    description: 'Mutosi, Kangaroo, Daikiosan, Karofi, A.O. Smith',
    group: 'gia-dung',
  },
  {
    id: 'bep-hut-mui',
    label: 'Bếp từ, Bếp gas, Lò & Hút mùi',
    shortLabel: 'Bếp & Hút mùi',
    description: 'Sunhouse, Kocher, Spelier, BlueStone, Mutosi',
    group: 'gia-dung',
  },
  {
    id: 'ghe-massage',
    label: 'Ghế massage & Máy chạy bộ',
    shortLabel: 'Ghế massage',
    description: 'Daikiosan, Fujikima toàn thân & máy chạy bộ',
    group: 'gia-dung',
  },
  {
    id: 'gia-dung',
    label: 'Gia dụng, Nồi, Quạt & Bình nóng lạnh',
    shortLabel: 'Gia dụng',
    description: 'Máy làm mát, nồi cơm, chảo, bình nóng lạnh, hút ẩm...',
    group: 'gia-dung',
  },
  {
    id: 'phu-kien',
    label: 'Camera, Két bạc & Phụ kiện',
    shortLabel: 'Camera & Phụ kiện',
    description: 'Camera WiFi, két vân tay, ổn áp, chân giá & dây cáp',
    group: 'gia-dung',
  },
];

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  brand: string;
  listPrice?: number;
  salePrice?: number;
  isReferencePrice?: boolean;
  discountLabel?: string;
  warranty: string;
  installment0: boolean;
  gifts?: string;
  highlights: string[];
  imageUrl: string;
  featured: boolean;
  active: boolean;
  sortOrder: number;
  diagramType: DiagramType;
  dimensionsCm: ProductDimensions;
  clearanceCm: InstallationClearance;
  weightKg: number;
  capacityOrSize: string;
  powerSpec: string;
  dimensionNote?: string;
  householdSize?: HouseholdSize;
  washerType?: WasherType;
  washerCapacityKg?: number;
  purifierInstallType?: PurifierInstallType;
  purifierTech?: PurifierTech;
  purifierStages?: number;
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  ctaText: string;
  ctaCategory: CategoryId | 'all';
  imageUrl: string;
  theme: 'ocean-blue' | 'royal-blue' | 'sky-navy';
  active: boolean;
  sortOrder: number;
}

export interface PromoPoster {
  id: string;
  title: string;
  category: string;
  campaignNote: string;
  imageUrl: string;
  active: boolean;
  sortOrder: number;
}

export interface StoreInfo {
  storeName: string;
  tagline: string;
  address: string;
  hotlinePrimary: string;
  hotlineSecondary: string;
  zaloPhone: string;
  openingHours: string;
  facebookUrl: string;
  mapsQuery: string;
  promoTicker: string;
}

export type DataSourceMode = 'google-sheet' | 'fallback';

export interface CatalogBundle {
  products: Product[];
  banners: HeroBanner[];
  posters: PromoPoster[];
  storeInfo: StoreInfo;
  source: DataSourceMode;
  syncedAt: string;
  syncNote?: string;
}
