import { useState, useMemo, useEffect } from 'react';
import type { Product, SortOption, FilterState } from './types/product';
import { useFavorites } from './hooks/useFavorites';
import { getFilteredAndSortedProducts } from './utils/productUtils';
import ProductCard from './components/ProductCard';
import FilterSortBar from './components/FilterSortBar';
import productsData from './data/products.json';
import './App.css';

function App() {
  const products = productsData as Product[];
  const { toggleFavorite, isFavorite } = useFavorites();

  const [filterState, setFilterState] = useState<FilterState>({
    category: '',
    minRating: 0,
  });
  const [sortOption, setSortOption] = useState<SortOption>('none');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const filteredAndSortedProducts = useMemo(
    () => getFilteredAndSortedProducts(products, filterState, sortOption),
    [products, filterState, sortOption]
  );

  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredAndSortedProducts.slice(startIndex, endIndex);

  // Reset to page 1 when filters or sort change
  useEffect(() => {
    setCurrentPage(1);
  }, [filterState, sortOption]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛍️ E-Commerce Store</h1>
        <p>Discover amazing products</p>
      </header>

      <main className="app-main">
        <FilterSortBar
          products={products}
          filterState={filterState}
          sortOption={sortOption}
          onFilterChange={setFilterState}
          onSortChange={setSortOption}
        />

        {paginatedProducts.length === 0 ? (
          <div className="no-products">
            <p>No products found matching your criteria.</p>
            <button
              onClick={() => {
                setFilterState({ category: '', minRating: 0 });
                setSortOption('none');
              }}
              className="clear-filters-btn"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="products-grid">
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={isFavorite(product.id)}
                  onToggleFavorite={() => toggleFavorite(product.id)}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="pagination-btn"
                >
                  ← Previous
                </button>
                <div className="pagination-info">
                  Page {currentPage} of {totalPages}
                </div>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="pagination-btn"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
