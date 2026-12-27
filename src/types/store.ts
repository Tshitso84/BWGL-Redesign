export type PackSize = '750ml' | '1L' | '5L';

export interface ProductVariant {
  size: PackSize;
  litres: number;
  price: number;
  savingsNote: string;
  discountPct?: number;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  shortDesc: string;
  category: string;
  scent: string;
  dilutionRatio: string;
  restockDays: number;
  ecoHighlights: string[];
  useCases: string[];
  image: string;
  imageAlt: string;
  variants: Record<PackSize, ProductVariant>;
}

export interface CartItem {
  productId: string;
  size: PackSize;
  quantity: number;
  autoRestock: boolean;
}

export type DeliveryMethod = 'paxi' | 'courier';

export interface DeliveryEstimate {
  postalCode: string;
  region: string;
  paxiPrice: number;
  paxiDays: string;
  courierPrice: number;
  courierDays: string;
  nearestPepHub: string;
}

export interface CaseStudy {
  id: string;
  name: string;
  sector: string;
  quote: string;
  metric: string;
}

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string;
  deliveryMethod: DeliveryMethod;
  addressOrHub: string;
  paymentMethod: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  itemCount: number;
  placedAt: string;
}
