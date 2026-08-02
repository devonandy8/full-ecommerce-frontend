import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById, getRelatedProducts, categories } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useSearch } from '../../context/SearchContext';
import { Button } from '../../components/Button/Button';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { formatCurrency } from '../../utils/formatCurrency';
import styles from './Product.module.css';

export const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addRecentlyViewed } = useSearch();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showReviews, setShowReviews] = useState(false);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
      if (product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      if (product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      }
      
      document.title = `${product.name} - $${product.price.toFixed(2)} | Vonte LAYERS`;
      const metaDescription = document.querySelector('meta[name="description"]');
      const description = `Shop ${product.name} at Vonte LAYERS. ${product.name} from our ${categoryData.name} collection. ${product.rating}★ rating with ${product.reviews} reviews. Free shipping on orders over $50.`;
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'description';
        meta.content = description;
        document.getElementsByTagName('head')[0].appendChild(meta);
      }
    }
  }, [product, addRecentlyViewed, categoryData]);

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h2>Product not found</h2>
        <Button onClick={() => navigate('/')}>Go Home</Button>
      </div>
    );
  }

  const categoryData = categories[product.category];
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;
  const relatedProducts = getRelatedProducts(product.id, product.category);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      alert('Please select a size');
      return;
    }
    if (!selectedColor && product.colors.length > 0) {
      alert('Please select a color');
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity);
    alert('Added to cart!');
  };

  const mockReviews = [
    {
      id: 1,
      author: 'Sarah M.',
      rating: 5,
      date: '2024-01-15',
      comment: 'Absolutely love this product! Great quality and fast shipping.'
    },
    {
      id: 2,
      author: 'John D.',
      rating: 4,
      date: '2024-01-10',
      comment: 'Very satisfied with my purchase. Would recommend!'
    },
    {
      id: 3,
      author: 'Emily R.',
      rating: 5,
      date: '2024-01-05',
      comment: 'Perfect fit and excellent quality. Will buy again!'
    }
  ];

  return (
    <div className={styles.product}>
      <div className={styles.breadcrumb}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to={`/category/${product.category}`}>{categoryData.name}</Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.productContent}>
          {/* Image Gallery */}
          <div className={styles.imageSection}>
            <div className={styles.mainImage}>
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className={styles.mainImageImg}
              />
              {discount > 0 && (
                <span className={styles.discountBadge}>-{discount}%</span>
              )}
              {product.isNew && (
                <span className={styles.newBadge}>NEW</span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className={styles.thumbnailGrid}>
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`${styles.thumbnail} ${index === selectedImage ? styles.active : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className={styles.infoSection}>
            <h1 className={styles.title}>{product.name}</h1>

            <div className={styles.rating}>
              <span className={styles.stars}>
                {'★'.repeat(Math.floor(product.rating))}
                {'☆'.repeat(5 - Math.floor(product.rating))}
              </span>
              <span className={styles.ratingText}>
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className={styles.priceSection}>
              <span className={styles.price}>{formatCurrency(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className={styles.originalPrice}>
                    {formatCurrency(product.originalPrice)}
                  </span>
                  <span className={styles.discountText}>Save {discount}%</span>
                </>
              )}
            </div>

            <div className={styles.description}>
              <p>
                Discover this premium {product.name.toLowerCase()} from our {categoryData.name.toLowerCase()} collection.
                Made with high-quality materials and attention to detail, this piece combines style and comfort.
                Perfect for any occasion.
              </p>
            </div>

            {/* Size Selector */}
            {product.sizes.length > 0 && (
              <div className={styles.selector}>
                <label className={styles.label}>
                  Size <span className={styles.required}>*</span>
                </label>
                <div className={styles.options}>
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      className={`${styles.option} ${selectedSize === size ? styles.selected : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selector */}
            {product.colors.length > 0 && (
              <div className={styles.selector}>
                <label className={styles.label}>
                  Color <span className={styles.required}>*</span>
                </label>
                <div className={styles.options}>
                  {product.colors.map(color => (
                    <button
                      key={color}
                      className={`${styles.option} ${selectedColor === color ? styles.selected : ''}`}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className={styles.quantity}>
              <label className={styles.label}>Quantity</label>
              <div className={styles.quantityControls}>
                <button
                  className={styles.quantityButton}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <span className={styles.quantityValue}>{quantity}</span>
                <button
                  className={styles.quantityButton}
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className={styles.actions}>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                disabled={!selectedSize && product.sizes.length > 0}
                className={styles.addToCartButton}
              >
                Add to Cart
              </Button>
              <button
                className={`${styles.wishlistButton} ${isInWishlist(product.id) ? styles.active : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label="Add to wishlist"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>

            {/* Shipping Info */}
            <div className={styles.shippingInfo}>
              <div className={styles.shippingItem}>
                <span className={styles.shippingIcon}>🚚</span>
                <div>
                  <strong>Free Shipping</strong>
                  <p>On orders over $50</p>
                </div>
              </div>
              <div className={styles.shippingItem}>
                <span className={styles.shippingIcon}>↩️</span>
                <div>
                  <strong>Easy Returns</strong>
                  <p>30-day return policy</p>
                </div>
              </div>
              <div className={styles.shippingItem}>
                <span className={styles.shippingIcon}>🔒</span>
                <div>
                  <strong>Secure Payment</strong>
                  <p>100% secure checkout</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className={styles.reviewsSection}>
          <div className={styles.reviewsHeader}>
            <h2>Customer Reviews</h2>
            <button
              className={styles.toggleReviews}
              onClick={() => setShowReviews(!showReviews)}
            >
              {showReviews ? 'Hide' : 'Show'} Reviews
            </button>
          </div>
          {showReviews && (
            <div className={styles.reviewsList}>
              {mockReviews.map(review => (
                <div key={review.id} className={styles.review}>
                  <div className={styles.reviewHeader}>
                    <div>
                      <strong>{review.author}</strong>
                      <div className={styles.reviewRating}>
                        {'★'.repeat(review.rating)}
                        {'☆'.repeat(5 - review.rating)}
                      </div>
                    </div>
                    <span className={styles.reviewDate}>{review.date}</span>
                  </div>
                  <p className={styles.reviewComment}>{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className={styles.relatedProducts}>
            <h2 className={styles.relatedTitle}>You might also like</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map(relatedProduct => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

