import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/products';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Shop</h3>
            <ul className={styles.footerLinks}>
              {Object.values(categories).map(category => (
                <li key={category.id}>
                  <Link to={`/category/${category.id}`} className={styles.footerLink}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Customer Service</h3>
            <ul className={styles.footerLinks}>
              <li><Link to="#" className={styles.footerLink}>Contact Us</Link></li>
              <li><Link to="#" className={styles.footerLink}>Shipping Info</Link></li>
              <li><Link to="#" className={styles.footerLink}>Returns</Link></li>
              <li><Link to="#" className={styles.footerLink}>Size Guide</Link></li>
              <li><Link to="#" className={styles.footerLink}>FAQ</Link></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>About</h3>
            <ul className={styles.footerLinks}>
              <li><Link to="#" className={styles.footerLink}>Our Story</Link></li>
              <li><Link to="#" className={styles.footerLink}>Careers</Link></li>
              <li><Link to="#" className={styles.footerLink}>Sustainability</Link></li>
              <li><Link to="#" className={styles.footerLink}>Press</Link></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Newsletter</h3>
            <p className={styles.newsletterText}>
              Subscribe to get special offers, free giveaways, and new arrivals.
            </p>
            <form className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Enter your email"
                className={styles.newsletterInput}
              />
              <button type="submit" className={styles.newsletterButton}>
                Subscribe
              </button>
            </form>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">📘</a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">📷</a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">🐦</a>
              <a href="#" className={styles.socialLink} aria-label="Pinterest">📌</a>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © 2024 Fashion Store. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <Link to="#" className={styles.legalLink}>Privacy Policy</Link>
            <Link to="#" className={styles.legalLink}>Terms of Service</Link>
            <Link to="#" className={styles.legalLink}>Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

