import type { Product, SortOption, FilterState } from '../types/product';

export function filterProducts(products: Product[], filters: FilterState): Product[] {
  let filtered = [...products];

  if (filters.category) {
    filtered = filtered.filter((product) => product.category === filters.category);
  }

  if (Number(filters.minRating) > 0) {
    filtered = filtered.filter((product) => product.rating >= Number(filters.minRating));
  }

  return filtered;
}

export function sortProducts(products: Product[], sortOption: SortOption): Product[] {
  const sorted = [...products];

  switch (sortOption) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'none':
    default:
      return sorted;
  }
}

export function getFilteredAndSortedProducts(
  products: Product[],
  filters: FilterState,
  sortOption: SortOption
): Product[] {
  const filtered = filterProducts(products, filters);
  return sortProducts(filtered, sortOption);
}

