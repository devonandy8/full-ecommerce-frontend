import React, { createContext, useContext, useState, useEffect } from 'react';
import { products } from '../data/products';

const SearchContext = createContext();

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within SearchProvider');
  }
  return context;
};

export const SearchProvider = ({ children }) => {
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('recentSearches');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('recentlyViewed');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const addRecentSearch = (query) => {
    if (!query.trim()) return;
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s.toLowerCase() !== query.toLowerCase());
      return [query, ...filtered].slice(0, 10);
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const addRecentlyViewed = (product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  };

  const searchProducts = (query) => {
    if (!query.trim()) return [];

    const tokens = query.toLowerCase().split(/\s+/);
    
    return products.map(product => {
      let score = 0;
      const nameLower = product.name.toLowerCase();
      const categoryLower = product.category.toLowerCase();
      const tagsLower = product.tags.join(' ').toLowerCase();
      const searchLower = query.toLowerCase();

      // Exact name match
      if (nameLower === searchLower) score += 100;
      // Name starts with query
      else if (nameLower.startsWith(searchLower)) score += 50;
      // Name contains query
      else if (nameLower.includes(searchLower)) score += 30;

      // Token matching
      tokens.forEach(token => {
        if (nameLower.includes(token)) score += 20;
        if (categoryLower.includes(token)) score += 15;
        if (tagsLower.includes(token)) score += 10;
      });

      // Boost for trending/best sellers
      if (product.isTrending) score += 5;
      if (product.isBestSeller) score += 5;
      if (product.isNew) score += 3;

      // Boost for recently viewed
      if (recentlyViewed.some(p => p.id === product.id)) score += 10;

      return { product, score };
    })
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(result => result.product);
  };

  const getSearchSuggestions = (query) => {
    if (!query.trim()) return [];

    const queryLower = query.toLowerCase();
    const suggestions = new Set();

    products.forEach(product => {
      const nameLower = product.name.toLowerCase();
      const tagsLower = product.tags.join(' ').toLowerCase();

      if (nameLower.includes(queryLower)) {
        // Extract matching words
        const words = product.name.split(/\s+/);
        words.forEach(word => {
          if (word.toLowerCase().startsWith(queryLower) && word.length > query.length) {
            suggestions.add(word);
          }
        });
      }

      product.tags.forEach(tag => {
        if (tag.toLowerCase().startsWith(queryLower)) {
          suggestions.add(tag);
        }
      });
    });

    return Array.from(suggestions).slice(0, 5);
  };

  const getTrendingSearches = () => {
    return ['dress', 'jeans', 'necklace', 'jacket', 'earrings'];
  };

  return (
    <SearchContext.Provider
      value={{
        recentSearches,
        recentlyViewed,
        addRecentSearch,
        clearRecentSearches,
        addRecentlyViewed,
        searchProducts,
        getSearchSuggestions,
        getTrendingSearches
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

