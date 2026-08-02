import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Button } from '../../components/Button/Button';
import { formatCurrency } from '../../utils/formatCurrency';
import styles from './Cart.module.css';

export const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  
  useEffect(() => {
    document.title = 'Shopping Cart - Vonte LAYERS';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Review your shopping cart at Vonte LAYERS. Complete your purchase with secure checkout and free shipping on orders over $50.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Review your shopping cart at Vonte LAYERS. Complete your purchase with secure checkout and free shipping on orders over $50.';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
  }, []);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const subtotal = getCartTotal();
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const total = subtotal - discount + shipping;

  const handlePromoCode = (e) => {
    e.preventDefault();
    if (promoCode.toLowerCase() === 'save10') {
      setPromoApplied(true);
      alert('Promo code applied! 10% off your order.');
    } else {
      alert('Invalid promo code');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className={styles.cart}>
        <div className={styles.container}>
          <h1 className={styles.title}>Your Cart</h1>
          <div className={styles.emptyCart}>
            <div className={styles.emptyIcon}>🛒</div>
            <h2>Your cart is empty</h2>
            <p>Start shopping to add items to your cart</p>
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
    <div className={styles.cart}>
      <div className={styles.container}>
        <h1 className={styles.title}>Your Cart</h1>

        <div className={styles.cartContent}>
          <div className={styles.cartItems}>
            {cartItems.map((item, index) => (
              <div key={`${item.id}-${item.size}-${item.color}-${index}`} className={styles.cartItem}>
                <Link to={`/product/${item.id}`} className={styles.itemImage}>
                  <img src={item.images[0]} alt={item.name} />
                </Link>

                <div className={styles.itemDetails}>
                  <Link to={`/product/${item.id}`} className={styles.itemName}>
                    <h3>{item.name}</h3>
                  </Link>
                  <div className={styles.itemMeta}>
                    {item.size && <span>Size: {item.size}</span>}
                    {item.color && <span>Color: {item.color}</span>}
                  </div>
                  <div className={styles.itemPrice}>
                    {formatCurrency(item.price)}
                  </div>
                </div>

                <div className={styles.itemQuantity}>
                  <button
                    className={styles.quantityButton}
                    onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className={styles.quantityValue}>{item.quantity}</span>
                  <button
                    className={styles.quantityButton}
                    onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <div className={styles.itemTotal}>
                  {formatCurrency(item.price * item.quantity)}
                </div>

                <button
                  className={styles.removeButton}
                  onClick={() => removeFromCart(item.id, item.size, item.color)}
                  aria-label="Remove item"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className={styles.cartSummary}>
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>

              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>

              {promoApplied && (
                <div className={styles.summaryRow}>
                  <span>Discount (10%)</span>
                  <span className={styles.discount}>-{formatCurrency(discount)}</span>
                </div>
              )}

              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className={styles.freeShipping}>FREE</span>
                  ) : (
                    formatCurrency(shipping)
                  )}
                </span>
              </div>

              {subtotal < 50 && (
                <div className={styles.shippingNote}>
                  Add {formatCurrency(50 - subtotal)} more for free shipping!
                </div>
              )}

              <div className={styles.summaryRowTotal}>
                <span>Total</span>
                <span className={styles.total}>{formatCurrency(total)}</span>
              </div>

              <form onSubmit={handlePromoCode} className={styles.promoForm}>
                <input
                  type="text"
                  placeholder="Promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className={styles.promoInput}
                  disabled={promoApplied}
                />
                <Button
                  type="submit"
                  variant="outline"
                  disabled={promoApplied || !promoCode.trim()}
                >
                  {promoApplied ? 'Applied' : 'Apply'}
                </Button>
              </form>

              <div className={styles.checkoutActions}>
                <Button variant="primary" size="lg" fullWidth>
                  Proceed to Checkout
                </Button>
                <Link to="/">
                  <Button variant="outline" size="lg" fullWidth>
                    Continue Shopping
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  onClick={clearCart}
                  className={styles.clearButton}
                >
                  Clear Cart
                </Button>
              </div>

              <div className={styles.trustBadges}>
                <div className={styles.trustBadge}>
                  <span>🔒</span>
                  <span>Secure Checkout</span>
                </div>
                <div className={styles.trustBadge}>
                  <span>↩️</span>
                  <span>Easy Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

