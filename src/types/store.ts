export type CategoryId = 'all' | 'dresses' | 'shirts' | 'suits' | 'accessories' | 'sale';

export interface ProductColor {
  name: string;
  swatchClass: string;
  hex: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  label: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: Exclude<CategoryId, 'all' | 'sale'>;
  categoryLabel: string;
  edition: string;
  rating: number;
  reviewCount: number;
  description: string;
  fabricDetails: string;
  shippingDetails: string;
  images: ProductImage[];
  colors: ProductColor[];
  sizes: string[];
  isBestseller?: boolean;
  isOnSale?: boolean;
}

export interface CategoryInfo {
  id: Exclude<CategoryId, 'all' | 'sale'>;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  order?: number;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  status: string;
  createdAt: string;
}
