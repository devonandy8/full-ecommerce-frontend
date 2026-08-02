import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { SearchProvider } from "./context/SearchContext";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { Home } from "./pages/Home/Home";
import { Category } from "./pages/Category/Category";
import { Product } from "./pages/Product/Product";
import { Search } from "./pages/Search/Search";
import { Cart } from "./pages/Cart/Cart";
import { Wishlist } from "./pages/Wishlist/Wishlist";
import { Trends } from "./pages/Trends/Trends";
import { Deals } from "./pages/Deals/Deals";
import { Brands } from "./pages/Brands/Brands";
import styles from "./App.module.css";

function App() {
  return (
    <Router basename="/full-ecommerce-frontend">
      <CartProvider>
        <WishlistProvider>
          <SearchProvider>
            <div className={styles.app}>
              <Header />
              <main className={styles.main}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/category/:category" element={<Category />} />
                  <Route path="/product/:id" element={<Product />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/trends" element={<Trends />} />
                  <Route path="/deals" element={<Deals />} />
                  <Route path="/brands" element={<Brands />} />
                  <Route
                    path="/account"
                    element={
                      <div style={{ padding: "2rem", textAlign: "center" }}>
                        <h1>Account</h1>
                        <p>Account page coming soon</p>
                      </div>
                    }
                  />
                  <Route
                    path="/help"
                    element={
                      <div style={{ padding: "2rem", textAlign: "center" }}>
                        <h1>Help</h1>
                        <p>Help page coming soon</p>
                      </div>
                    }
                  />
                </Routes>
              </main>
              <Footer />
            </div>
          </SearchProvider>
        </WishlistProvider>
      </CartProvider>
    </Router>
  );
}

export default App;
