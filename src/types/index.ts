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
