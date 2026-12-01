export type Lang = 'en' | 'ar';

export interface LocalizedString {
  en: string;
  ar: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  genre: LocalizedString;
  genreKey: string;
  description: LocalizedString;
  platform: string;
  platformKey: 'steam' | 'pc';
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  productType: LocalizedString;
  activationRegion: LocalizedString;
  systemRequirements: {
    minimum: LocalizedString;
    recommended: LocalizedString;
  };
  purchaseInstructions: LocalizedString;
  cover: string;
  artwork: string;
  featured?: boolean;
  bestSeller?: boolean;
  isNew?: boolean;
  popularity: number;
  createdAt: string;
  stock: number;
  demo: boolean;
}

export interface Category {
  id: string;
  key: string;
  name: LocalizedString;
  description: LocalizedString;
  icon: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CustomerInfo {
  name: string;
  email: string;
  whatsapp: string;
  notes: string;
}

export interface Order {
  id: string;
  customer: CustomerInfo;
  items: { productId: string; title: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: string;
  notes: string;
}

export interface Discount {
  id: string;
  code: string;
  percent: number;
  active: boolean;
}
