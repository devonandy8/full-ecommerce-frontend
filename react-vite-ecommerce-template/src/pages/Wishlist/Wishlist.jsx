import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { Button } from '../../components/Button/Button';
import styles from './Wishlist.module.css';

export const Wishlist = () => {
  const { wishlist } = useWishlist();
  
  useEffect(() => {
    document.title = 'My Wishlist - Vonte LAYERS';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'View your saved items in your wishlist at Vonte LAYERS. Keep track of your favorite products and shop them later.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'View your saved items in your wishlist at Vonte LAYERS. Keep track of your favorite products and shop them later.';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
  }, []);

  if (wishlist.length === 0) {
    return (
      <div className={styles.wishlist}>
        <div className={styles.container}>
          <h1 className={styles.title}>My Wishlist</h1>
          <div className={styles.emptyWishlist}>
            <i className="fas fa-heart"></i>
            <h2>Your wishlist is empty</h2>
            <p>Start adding items you love to your wishlist</p>
            <Link to="/">
              <Button variant="primary" size="lg">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wishlist}>
      <div className={styles.container}>
        <h1 className={styles.title}>My Wishlist ({wishlist.length})</h1>
        <div className={styles.productGrid}>
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

