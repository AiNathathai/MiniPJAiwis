export interface Product {
  id: string;
  name: string;
  artist: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  isNew?: boolean;
  isSoldOut?: boolean;
  onSale?: boolean;
  originalPrice?: number;
}

export interface Artist {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  emoji: string;
  color: string;
}

export interface CartItem extends Product {
  quantity: number;
}
