export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number;
  image: string;
}

export type SortOption = 'price-asc' | 'price-desc' | 'rating-desc' | 'none';

export interface FilterState {
  category: string;
  minRating: number | string;
}
