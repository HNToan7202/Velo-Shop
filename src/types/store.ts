export interface ColorSwatch {
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isFlashSale: boolean;
  promoText?: string;
  image: string;
  gallery: string[];
  colors: ColorSwatch[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  soldCount: number;
  stock: number;
  description: string[];
  careInstructions: string[];
}

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  colorName: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: string;
  eta: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  variant: string;
  comment: string;
}

export interface HeroSlide {
  id: number;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  ctaText: string;
  image: string;
  filterCategory?: string;
}

export interface Subcategory {
  id: string;
  name: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}
