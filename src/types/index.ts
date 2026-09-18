export interface Product {
  id: string;
  brand: string;
  name: string;
  rating: number;
  reviewsCount: string;
  price: number;
  originalPrice: number;
  discountPercent?: number;
  image: string;
  altText: string;
  category: string;
  tag?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  icon: string;
  bg: string;
  text: string;
  hoverBg: string;
  hoverText: string;
}
