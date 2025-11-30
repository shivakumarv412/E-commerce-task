import type { Product, SortOption, FilterState } from '../types/product';
import './FilterSortBar.css';

interface FilterSortBarProps {
  products: Product[];
  filterState: FilterState;
  sortOption: SortOption;
  onFilterChange: (filters: FilterState) => void;
  onSortChange: (sort: SortOption) => void;
}

export default function FilterSortBar({
  products,
  filterState,
  sortOption,
  onFilterChange,
  onSortChange,
}: FilterSortBarProps) {
  const categories = Array.from(new Set(products.map((p) => p.category))).sort();

  const handleCategoryChange = (category: string) => {
    onFilterChange({ ...filterState, category });
  };

  const handleRatingChange = (minRating: number) => {
    onFilterChange({ ...filterState, minRating });
  };

  const getFilteredCount = () => {
    let filtered = products;
    if (filterState.category) {
      filtered = filtered.filter((p) => p.category === filterState.category);
    }
    if (filterState.minRating > 0) {
      filtered = filtered.filter((p) => p.rating >= filterState.minRating);
    }
    return filtered.length;
  };

  return (
    <div className="filter-sort-bar">
      <div className="filter-sort-content">
        <div className="filter-section">
          <label htmlFor="category-filter">Category:</label>
          <select
            id="category-filter"
            value={filterState.category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-section">
          <label htmlFor="rating-filter">Min Rating:</label>
          <select
            id="rating-filter"
            value={filterState.minRating}
            onChange={(e) => handleRatingChange(Number(e.target.value))}
            className="filter-select"
          >
            <option value="0">All Ratings</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
          </select>
        </div>

        <div className="sort-section">
          <label htmlFor="sort-select">Sort by:</label>
          <select
            id="sort-select"
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="filter-select"
          >
            <option value="none">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
          </select>
        </div>

        <div className="results-count">
          Showing {getFilteredCount()} of {products.length} products
        </div>
      </div>
    </div>
  );
}

