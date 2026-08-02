import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import {
  categories,
  getTrendingProducts,
  getBestSellers,
  getNewProducts,
} from "../../data/products";
import { categoryDetails, allCategories } from "../../data/categories";
import { useSearch } from "../../context/SearchContext";
import styles from "./Home.module.css";

export const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { recentlyViewed } = useSearch();
  const trending = getTrendingProducts(8);
  const bestSellers = getBestSellers(8);
  const newProducts = getNewProducts(8);

  const heroSlides = [
    {
      title: "Winter Essentials",
      subtitle: "Cozy Styles for Cold Days",
      image:
        "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?w=1400",
      link: "/category/women",
      color: "var(--color-women)",
    },
    {
      title: "Timeless Accessories",
      subtitle: "Elevate Every Outfit",
      image:
        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=1400",
      link: "/category/jewelry",
      color: "var(--color-jewelry)",
    },
    {
      title: "URBAN MEN'S WEAR",
      subtitle: "Sleek, Modern, Built to Last",
      image:
        "https://images.unsplash.com/photo-1521334884684-d80222895322?w=1400",
      link: "/category/men",
      color: "var(--color-men)",
    },
  ];

  // small promo tiles shown left and right of carousel
  const promoLeft = [
    {
      title: "Hot Sellers",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      link: "/deals",
    },
    {
      title: "New Arrivals",
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800",
      link: "/category/new",
    },
    {
      title: "Men's Week",
      image:
        "https://images.unsplash.com/photo-1520975911254-ec0b9a1b2b7b?w=800",
      link: "/category/men",
    },
  ];

  const promoRight = [
    {
      title: "Designer Picks",
      image:
        "https://images.unsplash.com/photo-1520975698513-2b4b6a20d6d6?w=800",
      link: "/brands",
    },
    {
      title: "Gift Ideas",
      image:
        "https://images.unsplash.com/photo-1514996937319-344454492b37?w=800",
      link: "/category/gifts",
    },
    {
      title: "Limited Time",
      image:
        "https://images.unsplash.com/photo-1503342452485-86c3d6bda0d0?w=800",
      link: "/deals",
    },
  ];

  const prevSlide = () =>
    setCurrentSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setCurrentSlide((s) => (s + 1) % heroSlides.length);

  useEffect(() => {
    document.title = 'Vonte LAYERS - Fashion Store | Clothing & Jewelry';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Shop the latest fashion trends at Vonte LAYERS. Discover premium clothing for men, women, and kids, plus elegant jewelry and accessories. Free shipping on orders over $50.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Shop the latest fashion trends at Vonte LAYERS. Discover premium clothing for men, women, and kids, plus elegant jewelry and accessories. Free shipping on orders over $50.';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className={styles.home}>
      {/* Hero Carousel */}
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          {/* Left stacked promos */}
          <div className={styles.sidePromos}>
            {promoLeft.map((p, i) => (
              <Link
                key={i}
                to={p.link}
                className={styles.promoTile}
                style={{ backgroundImage: `url(${p.image})` }}
              >
                <div className={styles.promoOverlay} />
                <div className={styles.promoContent}>
                  <span className={styles.promoLabel}>{p.title}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Center carousel */}
          <div className={styles.heroCenter}>
            <div className={styles.carousel}>
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`${styles.slide} ${
                    index === currentSlide ? styles.active : ""
                  }`}
                  style={{
                    backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0.45), rgba(0,0,0,0.15)), url(${slide.image})`,
                  }}
                >
                  <div className={styles.slideContent}>
                    <h2 className={styles.slideTitle}>{slide.title}</h2>
                    <p className={styles.slideSubtitle}>{slide.subtitle}</p>
                    <Link to={slide.link} className={styles.slideButton}>
                      Shop Now →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <button
              className={styles.navArrow}
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              ‹
            </button>
            <button
              className={styles.navArrow}
              onClick={nextSlide}
              aria-label="Next slide"
            >
              ›
            </button>

            <div className={styles.carouselDots}>
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${
                    index === currentSlide ? styles.active : ""
                  }`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right stacked promos */}
          <div className={styles.sidePromos}>
            {promoRight.map((p, i) => (
              <Link
                key={i}
                to={p.link}
                className={styles.promoTile}
                style={{ backgroundImage: `url(${p.image})` }}
              >
                <div className={styles.promoOverlay} />
                <div className={styles.promoContent}>
                  <span className={styles.promoLabel}>{p.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category Icons */}
      <section className={styles.categories}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Shop by Category</h2>
          <div className={styles.categoryScrollContainer}>
            <button
              className={styles.scrollButton}
              onClick={() => {
                const container = document.querySelector(
                  `.${styles.categoryIcons}`
                );
                if (container)
                  container.scrollBy({ left: -200, behavior: "smooth" });
              }}
              aria-label="Scroll left"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <div className={styles.categoryIcons}>
              {allCategories.map((category) => (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className={styles.categoryIcon}
                >
                  <div className={styles.categoryIconImage}>
                    <img src={category.image} alt={category.name} />
                  </div>
                  <span className={styles.categoryIconLabel}>
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
            <button
              className={styles.scrollButton}
              onClick={() => {
                const container = document.querySelector(
                  `.${styles.categoryIcons}`
                );
                if (container)
                  container.scrollBy({ left: 200, behavior: "smooth" });
              }}
              aria-label="Scroll right"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </section>

      {/* Deals & Trends Section */}
      <section className={styles.dealsSection}>
        <div className={styles.container}>
          <div className={styles.dealsColumns}>
            {/* Super Deals Column */}
            <div className={styles.dealsColumn}>
              <div className={styles.columnHeader}>
                <h2 className={styles.columnTitle}>
                  Super <span className={styles.highlight}>Deals</span>
                  <i className="fas fa-chevron-down"></i>
                </h2>
                <Link to="/deals" className={styles.viewAll}>
                  View All <i className="fas fa-chevron-right"></i>
                </Link>
              </div>
              <div className={styles.columnProducts}>
                {trending.slice(0, 2).map((product) => {
                  const discount = product.originalPrice
                    ? Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100
                      )
                    : 0;
                  return (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className={styles.dealProduct}
                    >
                      <div className={styles.dealProductImage}>
                        <img src={product.images[0]} alt={product.name} />
                        {discount > 0 && (
                          <span className={styles.discountBadge}>
                            {discount}% OFF
                          </span>
                        )}
                        <span className={styles.flashBadge}>Flash Sale</span>
                      </div>
                      <div className={styles.dealProductInfo}>
                        <div className={styles.dealPrice}>
                          ${product.price.toFixed(2)}
                        </div>
                        <div className={styles.dealTag}>Flash Sale</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Top Trends Column */}
            <div className={styles.dealsColumn}>
              <div className={styles.columnHeader}>
                <h2 className={styles.columnTitle}>Top Trends</h2>
                <Link to="/trends" className={styles.viewAll}>
                  View All <i className="fas fa-chevron-right"></i>
                </Link>
              </div>
              <div className={styles.columnProducts}>
                {bestSellers.slice(0, 2).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className={styles.dealProduct}
                  >
                    <div className={styles.dealProductImage}>
                      <img src={product.images[0]} alt={product.name} />
                    </div>
                    <div className={styles.dealProductInfo}>
                      <div className={styles.dealPrice}>
                        ${product.price.toFixed(2)}
                      </div>
                      <div className={styles.dealTag}>
                        #{product.tags[0] || "Trending"}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Brand Zone / Promo Column */}
            <div className={styles.dealsColumn}>
              <div className={styles.columnHeader}>
                <h2 className={styles.columnTitle}>
                  Brand{" "}
                  <span className={styles.brandIcon}>
                    Z<i className="fas fa-cog"></i>ne
                  </span>
                </h2>
                <Link to="/brands" className={styles.viewAll}>
                  View All <i className="fas fa-chevron-right"></i>
                </Link>
              </div>
              <div className={styles.columnProducts}>
                {newProducts.slice(0, 2).map((product) => {
                  const discount = product.originalPrice
                    ? Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100
                      )
                    : 0;
                  return (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className={styles.dealProduct}
                    >
                      <div className={styles.dealProductImage}>
                        <img src={product.images[0]} alt={product.name} />
                        {discount > 0 && (
                          <span className={styles.discountBadge}>
                            {discount}% OFF
                          </span>
                        )}
                      </div>
                      <div className={styles.dealProductInfo}>
                        <div className={styles.brandTag}>
                          {product.category.charAt(0).toUpperCase() +
                            product.category.slice(1)}
                        </div>
                        <div className={styles.dealPrice}>
                          ${product.price.toFixed(2)}
                        </div>
                        {discount > 0 && (
                          <div className={styles.dealTag}>{discount}% OFF</div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className={styles.bestSellers}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>
            <i className="fas fa-star"></i> Best Sellers
          </h2>
          <div className={styles.productGrid}>
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className={styles.recentlyViewed}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>
              <i className="fas fa-eye"></i> Recently Viewed
            </h2>
            <div className={styles.productGrid}>
              {recentlyViewed.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trust Badges */}
      <section className={styles.trustBadges}>
        <div className={styles.container}>
          <div className={styles.badges}>
            <div className={styles.badge}>
              <i className="fas fa-truck"></i>
              <h3>Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div className={styles.badge}>
              <i className="fas fa-undo"></i>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
            <div className={styles.badge}>
              <i className="fas fa-lock"></i>
              <h3>Secure Payment</h3>
              <p>100% secure checkout</p>
            </div>
            <div className={styles.badge}>
              <i className="fas fa-gem"></i>
              <h3>Quality Guaranteed</h3>
              <p>Premium quality products</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
