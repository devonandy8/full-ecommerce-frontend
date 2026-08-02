import React, { useState, useEffect } from 'react';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { Button } from '../../components/Button/Button';
import { products } from '../../data/products';
import styles from './Deals.module.css';

export const Deals = () => {
  const [allProducts] = useState(() => {
    return products.filter(p => p.originalPrice && p.originalPrice > p.price);
  });
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('discount-high');
  const [filters, setFilters] = useState({
    priceRange: [0, 500],
    sizes: [],
    colors: [],
    discountRange: [0, 100]
  });
  const [displayCount, setDisplayCount] = useState(12);

  useEffect(() => {
    document.title = 'Super Deals & Flash Sales - Vonte LAYERS';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Shop amazing deals and flash sales at Vonte LAYERS. Save big on clothing, jewelry, and accessories with limited-time discounts.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Shop amazing deals and flash sales at Vonte LAYERS. Save big on clothing, jewelry, and accessories with limited-time discounts.';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
  }, []);

  useEffect(() => {
    let filtered = [...allProducts];

    // Price filter
    filtered = filtered.filter(p => 
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Discount filter
    filtered = filtered.filter(p => {
      if (!p.originalPrice) return false;
      const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
      return discount >= filters.discountRange[0] && discount <= filters.discountRange[1];
    });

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
      case 'discount-high':
        filtered.sort((a, b) => {
          const discountA = a.originalPrice ? ((a.originalPrice - a.price) / a.originalPrice) * 100 : 0;
          const discountB = b.originalPrice ? ((b.originalPrice - b.price) / b.originalPrice) * 100 : 0;
          return discountB - discountA;
        });
        break;
      case 'new':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
    setDisplayCount(12);
  }, [allProducts, filters, sortBy]);

  const allSizes = [...new Set(allProducts.flatMap(p => p.sizes))].sort();
  const allColors = [...new Set(allProducts.flatMap(p => p.colors))].sort();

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
      colors: [],
      discountRange: [0, 100]
    });
  };

  const displayedProducts = filteredProducts.slice(0, displayCount);
  const hasMore = displayCount < filteredProducts.length;

  return (
    <div className={styles.deals} style={{ '--category-color': 'var(--color-danger)' }}>
      <div className={styles.header} style={{ background: 'var(--color-danger)' }}>
        <div className={styles.container}>
          <h1 className={styles.title}>Super Deals</h1>
          <p className={styles.subtitle}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'deal' : 'deals'} available
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.toolbar}>
          <button
            className={styles.filterButton}
            onClick={() => setShowFilters(!showFilters)}
          >
            <i className="fas fa-filter"></i>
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
            <option value="discount-high">Highest Discount</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="new">Newest</option>
          </select>
        </div>

        <div className={styles.content}>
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

              {/* Discount Range */}
              <div className={styles.filterSection}>
                <h3>Discount</h3>
                <div className={styles.priceRange}>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={filters.discountRange[1]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      discountRange: [prev.discountRange[0], parseInt(e.target.value)]
                    }))}
                    className={styles.rangeInput}
                  />
                  <div className={styles.priceDisplay}>
                    {filters.discountRange[0]}% - {filters.discountRange[1]}% OFF
                  </div>
                </div>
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
                    <Button onClick={() => setDisplayCount(prev => prev + 12)} variant="outline">
                      Load More
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className={styles.emptyState}>
                <p>No deals found matching your filters.</p>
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

