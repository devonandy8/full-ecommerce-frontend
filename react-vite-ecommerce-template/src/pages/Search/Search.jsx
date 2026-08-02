import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { useSearch } from '../../context/SearchContext';
import { categories } from '../../data/products';
import styles from './Search.module.css';

export const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { searchProducts, recentSearches, getTrendingSearches, addRecentSearch } = useSearch();
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (query.trim()) {
      setIsSearching(true);
      const searchResults = searchProducts(query);
      setResults(searchResults);
      setIsSearching(false);
      addRecentSearch(query);
      
      document.title = `Search: "${query}" - Vonte LAYERS`;
      const metaDescription = document.querySelector('meta[name="description"]');
      const description = `Search results for "${query}" at Vonte LAYERS. Find ${results.length} products matching your search.`;
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'description';
        meta.content = description;
        document.getElementsByTagName('head')[0].appendChild(meta);
      }
    } else {
      setResults([]);
      document.title = 'Search Products - Vonte LAYERS';
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', 'Search for your favorite products at Vonte LAYERS. Browse our collection of clothing, jewelry, and accessories.');
      } else {
        const meta = document.createElement('meta');
        meta.name = 'description';
        meta.content = 'Search for your favorite products at Vonte LAYERS. Browse our collection of clothing, jewelry, and accessories.';
        document.getElementsByTagName('head')[0].appendChild(meta);
      }
    }
  }, [query, searchProducts, addRecentSearch, results.length]);

  const trendingSearches = getTrendingSearches();

  const handleSearchClick = (searchTerm) => {
    addRecentSearch(searchTerm);
  };

  if (!query.trim()) {
    return (
      <div className={styles.search}>
        <div className={styles.container}>
          <div className={styles.emptyState}>
            <h1 className={styles.emptyTitle}>Search Products</h1>
            <p className={styles.emptySubtitle}>
              Find your favorite items from our collection
            </p>

            {recentSearches.length > 0 && (
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Recent Searches</h2>
                <div className={styles.chips}>
                  {recentSearches.map((search, idx) => (
                    <Link
                      key={idx}
                      to={`/search?q=${encodeURIComponent(search)}`}
                      className={styles.chip}
                      onClick={() => handleSearchClick(search)}
                    >
                      {search}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Trending Searches</h2>
              <div className={styles.chips}>
                {trendingSearches.map((search, idx) => (
                  <Link
                    key={idx}
                    to={`/search?q=${encodeURIComponent(search)}`}
                    className={styles.chip}
                    onClick={() => handleSearchClick(search)}
                  >
                    {search}
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Shop by Category</h2>
              <div className={styles.categoryGrid}>
                {Object.values(categories).map(category => (
                  <Link
                    key={category.id}
                    to={`/category/${category.id}`}
                    className={styles.categoryCard}
                    style={{ '--category-color': category.color }}
                  >
                    <h3>{category.name}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.search}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>
            Search Results for "{query}"
          </h1>
          <p className={styles.resultCount}>
            {isSearching ? 'Searching...' : `${results.length} ${results.length === 1 ? 'product' : 'products'} found`}
          </p>
        </div>

        {isSearching ? (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Searching...</p>
          </div>
        ) : results.length > 0 ? (
          <>
            <div className={styles.results}>
              <div className={styles.productGrid}>
                {results.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>

            <div className={styles.suggestions}>
              <h2 className={styles.suggestionsTitle}>You might also like</h2>
              <div className={styles.productGrid}>
                {results.slice(0, 4).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className={styles.noResults}>
            <h2>No products found</h2>
            <p>Try searching with different keywords or browse our categories</p>
            <div className={styles.categorySuggestions}>
              <h3>Popular Categories</h3>
              <div className={styles.chips}>
                {Object.values(categories).map(category => (
                  <Link
                    key={category.id}
                    to={`/category/${category.id}`}
                    className={styles.chip}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

