import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useSearch } from "../../context/SearchContext";
import { categories } from "../../data/products";
import styles from "./Header.module.css";

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();
  const { getCartCount } = useCart();
  const { wishlist } = useWishlist();
  const {
    getSearchSuggestions,
    addRecentSearch,
    recentSearches,
    getTrendingSearches,
  } = useSearch();
  const cartCount = getCartCount();
  const wishlistCount = wishlist.length;

  const suggestions = searchQuery ? getSearchSuggestions(searchQuery) : [];
  const trendingSearches = getTrendingSearches();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      addRecentSearch(searchQuery);
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setShowSearchSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    addRecentSearch(suggestion);
    navigate(`/search?q=${encodeURIComponent(suggestion)}`);
    setShowSearchSuggestions(false);
  };

  return (
    <header className={styles.header}>
      {/* Top Promotional Bar */}
      <div className={styles.topBar}>
        <div className={styles.container}>
          <div className={styles.topBarContent}>
            <span>Free Shipping *T&Cs apply</span>
            <span>Free Returns On all orders *T&Cs apply</span>
            <span>No Hidden Fees Pricing & Tariff FAQ</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className={styles.mainHeader}>
        <div className={styles.container}>
          <div className={styles.headerContent}>
            <button
              className={styles.mobileMenuButton}
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              aria-label="Toggle menu"
            >
              <i className="fas fa-bars"></i>
            </button>

            <Link to="/" className={styles.logo}>
              <h1>Vonte LAYERS</h1>
            </Link>

            <div className={styles.searchContainer}>
              <form onSubmit={handleSearch} className={styles.searchForm}>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchSuggestions(true);
                  }}
                  onFocus={() => setShowSearchSuggestions(true)}
                  onBlur={() =>
                    setTimeout(() => setShowSearchSuggestions(false), 200)
                  }
                  className={styles.searchInput}
                />
                <button
                  type="submit"
                  className={styles.searchButton}
                  aria-label="Search"
                >
                  <i className="fas fa-search"></i>
                </button>
              </form>

              {showSearchSuggestions && (
                <div className={styles.suggestions}>
                  {searchQuery && suggestions.length > 0 && (
                    <div className={styles.suggestionSection}>
                      <p className={styles.suggestionTitle}>Suggestions</p>
                      {suggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          className={styles.suggestionItem}
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                  {!searchQuery && (
                    <>
                      {recentSearches.length > 0 && (
                        <div className={styles.suggestionSection}>
                          <p className={styles.suggestionTitle}>
                            Recent Searches
                          </p>
                          {recentSearches.slice(0, 5).map((search, idx) => (
                            <button
                              key={idx}
                              className={styles.suggestionItem}
                              onClick={() => handleSuggestionClick(search)}
                            >
                              {search}
                            </button>
                          ))}
                        </div>
                      )}
                      <div className={styles.suggestionSection}>
                        <p className={styles.suggestionTitle}>Trending</p>
                        {trendingSearches.map((search, idx) => (
                          <button
                            key={idx}
                            className={styles.suggestionItem}
                            onClick={() => handleSuggestionClick(search)}
                          >
                            {search}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className={styles.headerActions}>
              <Link to="/account" className={styles.actionIcon} title="Account">
                <i className="fas fa-user"></i>
              </Link>
              <Link to="/cart" className={styles.actionIcon} title="Cart">
                <i className="fas fa-shopping-bag"></i>
                {cartCount > 0 && (
                  <span className={styles.badge}>{cartCount}</span>
                )}
              </Link>
              <Link
                to="/wishlist"
                className={styles.actionIcon}
                title="Wishlist"
              >
                <i className="fas fa-heart"></i>
                {wishlistCount > 0 && (
                  <span className={styles.badge}>{wishlistCount}</span>
                )}
              </Link>
              <Link to="/help" className={styles.actionIcon} title="Help">
                <i className="fas fa-question-circle"></i>
              </Link>
              <button className={styles.actionIcon} title="Language">
                <i className="fas fa-globe"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className={styles.navBar}>
        <div className={styles.container}>
          <nav className={styles.nav}>
            <Link to="/category/men" className={styles.navLink}>
              Men Clothing
            </Link>
            <Link to="/category/women" className={styles.navLink}>
              Women Clothing
            </Link>
            <Link to="/category/kids" className={styles.navLink}>
              Kids
            </Link>
            <Link to="/category/jewelry" className={styles.navLink}>
              Jewelry & Accessories
            </Link>
            <Link to="/" className={styles.navLink}>
              New In
            </Link>
            <Link to="/" className={styles.navLink}>
              Sale
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};
