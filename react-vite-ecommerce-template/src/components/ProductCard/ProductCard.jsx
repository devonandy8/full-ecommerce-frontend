import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import { useWishlist } from '../../context/WishlistContext';
import styles from './ProductCard.module.css';

export const ProductCard = ({ product }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageContainer}>
          <img 
            src={product.images[0]} 
            alt={product.name}
            className={styles.image}
            loading="lazy"
          />
          {product.isNew && <span className={styles.badgeNew}>NEW</span>}
          {discount > 0 && (
            <span className={styles.badgeDiscount}>-{discount}%</span>
          )}
          <button
            className={`${styles.wishlistButton} ${inWishlist ? styles.active : ''}`}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <i className={`fas ${inWishlist ? 'fa-heart' : 'fa-heart'}`}></i>
          </button>
        </div>
      </Link>
      
      <div className={styles.content}>
        <Link to={`/product/${product.id}`} className={styles.titleLink}>
          <h3 className={styles.title}>{product.name}</h3>
        </Link>
        
        <div className={styles.priceContainer}>
          <span className={styles.price}>{formatCurrency(product.price)}</span>
          {product.originalPrice && (
            <span className={styles.originalPrice}>
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>
        
        <div className={styles.rating}>
          <span className={styles.stars}>
            {'★'.repeat(Math.floor(product.rating))}
            {'☆'.repeat(5 - Math.floor(product.rating))}
          </span>
          <span className={styles.reviews}>({product.reviews})</span>
        </div>
      </div>
    </div>
  );
};

