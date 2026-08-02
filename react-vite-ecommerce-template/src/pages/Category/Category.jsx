import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { Button } from '../../components/Button/Button';
import { categories, getProductsByCategory } from '../../data/products';
import styles from './Category.module.css';

export const Category = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('trending');
  const [filters, setFilters] = useState({
    priceRange: [0, 500],
    sizes: [],
    colors: []
  });
  const [displayCount, setDisplayCount] = useState(12);
  const observerRef = useRef(null);
  const categoryData = categories[category] || categories.men;

  useEffect(() => {
    const categoryProducts = getProductsByCategory(category);
    setProducts(categoryProducts);
    setFilteredProducts(categoryProducts);
    setDisplayCount(12);
    
    const categoryName = categoryData.name;
    document.title = `${categoryName} - Vonte LAYERS | Shop ${categoryName} Collection`;
    const metaDescription = document.querySelector('meta[name="description"]');
    const description = `Browse our ${categoryName.toLowerCase()} collection at Vonte LAYERS. Find premium quality ${categoryName.toLowerCase()} with free shipping on orders over $50.`;
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = description;
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
  }, [category, categoryData]);

  useEffect(() => {
    let filtered = [...products];

    // Price filter
    filtered = filtered.filter(p => 
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Size filter
    if (filters.sizes.length > 0) {
      filtered = filtered.filter(p => 
        filters.sizes.some(size => p.sizes.includes(size))
      );
    }

    // Color filter
    if (filters.colors.length > 0) {
      filtered = filtered.filter(p => 
        filters.colors.some(color => p.colors.includes(color))
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'new':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'trending':
      default:
        filtered.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0));
        break;
    }

    setFilteredProducts(filtered);
    setDisplayCount(12);
  }, [products, filters, sortBy]);

  // Get unique sizes and colors
  const allSizes = [...new Set(products.flatMap(p => p.sizes))].sort();
  const allColors = [...new Set(products.flatMap(p => p.colors))].sort();

  const toggleSize = (size) => {
    setFilters(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const toggleColor = (color) => {
    setFilters(prev => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const clearFilters = () => {
    setFilters({
      priceRange: [0, 500],
      sizes: [],
      colors: []
    });
  };

  const displayedProducts = filteredProducts.slice(0, displayCount);
  const hasMore = displayCount < filteredProducts.length;

  const loadMore = () => {
    setDisplayCount(prev => prev + 12);
  };

  return (
    <div className={styles.category} style={{ '--category-color': categoryData.color }}>
      <div className={styles.header} style={{ background: categoryData.color }}>
        <div className={styles.container}>
          <h1 className={styles.title}>{categoryData.name}</h1>
          <p className={styles.subtitle}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.toolbar}>
          <button
            className={styles.filterButton}
            onClick={() => setShowFilters(!showFilters)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/>
            </svg>
            Filters
            {(filters.sizes.length > 0 || filters.colors.length > 0) && (
              <span className={styles.filterBadge}>
                {filters.sizes.length + filters.colors.length}
              </span>
            )}
          </button>

          <select
            className={styles.sortSelect}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="trending">Trending</option>
            <option value="new">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        <div className={styles.content}>
          {/* Filters Sidebar */}
          <aside className={`${styles.filters} ${showFilters ? styles.filtersOpen : ''}`}>
            <div className={styles.filtersContent}>
              <div className={styles.filtersHeader}>
                <h2>Filters</h2>
                <button
                  className={styles.closeFilters}
                  onClick={() => setShowFilters(false)}
                >
                  ✕
                </button>
              </div>

              {/* Price Range */}
              <div className={styles.filterSection}>
                <h3>Price</h3>
                <div className={styles.priceRange}>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      priceRange: [prev.priceRange[0], parseInt(e.target.value)]
                    }))}
                    className={styles.rangeInput}
                  />
                  <div className={styles.priceDisplay}>
                    ${filters.priceRange[0]} - ${filters.priceRange[1]}
                  </div>
                </div>
              </div>

              {/* Sizes */}
              {allSizes.length > 0 && (
                <div className={styles.filterSection}>
                  <h3>Size</h3>
                  <div className={styles.filterChips}>
                  {allSizes.map(size => (
                    <button
                      key={size}
                      className={`${styles.filterChip} ${filters.sizes.includes(size) ? styles.active : ''}`}
                      onClick={() => toggleSize(size)}
                    >
                      <span>{size}</span>
                    </button>
                  ))}
                  </div>
                </div>
              )}

              {/* Colors */}
              {allColors.length > 0 && (
                <div className={styles.filterSection}>
                  <h3>Color</h3>
                  <div className={styles.filterChips}>
                  {allColors.map(color => (
                    <button
                      key={color}
                      className={`${styles.filterChip} ${filters.colors.includes(color) ? styles.active : ''}`}
                      onClick={() => toggleColor(color)}
                    >
                      <span>{color}</span>
                    </button>
                  ))}
                  </div>
                </div>
              )}

              <Button
                variant="outline"
                fullWidth
                onClick={clearFilters}
                className={styles.clearButton}
              >
                Clear Filters
              </Button>
            </div>
          </aside>

          {/* Products Grid */}
          <main className={styles.products}>
            {displayedProducts.length > 0 ? (
              <>
                <div className={styles.productGrid}>
                  {displayedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {hasMore && (
                  <div className={styles.loadMoreContainer}>
                    <Button onClick={loadMore} variant="outline">
                      Load More
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className={styles.emptyState}>
                <p>No products found matching your filters.</p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            )}
          </main>
        </div>
      </div>

      {showFilters && (
        <div
          className={styles.filtersOverlay}
          onClick={() => setShowFilters(false)}
        />
      )}
    </div>
  );
};

