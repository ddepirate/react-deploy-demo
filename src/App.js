import React, { useState } from 'react';
import './App.css';
import {
  ShoppingCart,
  Search,
  Heart,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw
} from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    price: 249.99,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    category: "Electronics",
    tag: "Best Seller"
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    price: 189.00,
    rating: 4.6,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    category: "Accessories",
    tag: "New"
  },
  {
    id: 3,
    name: "Ergonomic Mechanical Keyboard",
    price: 129.99,
    rating: 4.9,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
    category: "Electronics",
    tag: "Sale"
  },
  {
    id: 4,
    name: "Premium Canvas Backpack",
    price: 79.50,
    rating: 4.5,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
    category: "Fashion",
    tag: ""
  },
  {
    id: 5,
    name: "Smart Fitness Watch v2",
    price: 159.99,
    rating: 4.7,
    reviews: 93,
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&q=80",
    category: "Electronics",
    tag: "Best Seller"
  },
  {
    id: 6,
    name: "Stainless Steel Water Bottle",
    price: 34.99,
    rating: 4.4,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80",
    category: "Lifestyle",
    tag: ""
  }
];

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="app-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">

          <div className="nav-logo">
            NEXUS<span>SHOP</span>
          </div>

          <div className="nav-menu">
            <a href="/">Home</a>
            <a href="/shop">Shop</a>
            <a href="/categories">Categories</a>
            <a href="/about">About</a>
          </div>

          <div className="nav-actions">
            <div className="search-box">
              <input
                type="text"
                placeholder="Cari produk impianmu..."
              />
              <Search className="search-icon" size={18} />
            </div>

            <button className="icon-btn">
              <Heart size={22} />
              {favorites.length > 0 && (
                <span className="badge wishlist">
                  {favorites.length}
                </span>
              )}
            </button>

            <button className="icon-btn">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="badge">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="hero-container">

          <div className="hero-content">
            <span className="hero-tag">
              ⚡ Flash Sale Up To 50%
            </span>

            <h1>
              Gaya Hidup Modern,
              <br />
              <span className="hero-gradient-text">
                Harga Lebih Hemat.
              </span>
            </h1>

            <p>
              Dapatkan koleksi gadget, fashion,
              dan aksesoris premium terkurasi
              dengan jaminan garansi original.
            </p>

            <button className="hero-btn">
              Jelajahi Produk
            </button>
          </div>

          <div className="hero-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
              alt="Hero Banner"
            />
          </div>

        </div>
      </header>

      {/* FEATURES */}
      <section className="features">
        <div className="features-grid">

          <div className="feature-item">
            <div className="feature-icon">
              <Truck size={24} />
            </div>
            <div className="feature-text">
              <h4>Gratis Ongkir</h4>
              <p>Tanpa minimum belanja.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <ShieldCheck size={24} />
            </div>
            <div className="feature-text">
              <h4>Pembayaran Aman</h4>
              <p>Garansi uang kembali.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <RotateCcw size={24} />
            </div>
            <div className="feature-text">
              <h4>Return 14 Hari</h4>
              <p>Tukar barang tanpa ribet.</p>
            </div>
          </div>

        </div>
      </section>

      {/* PRODUCTS */}
      <main className="main-content">

        <div className="section-header">
          <div>
            <h2>Produk Terpopuler</h2>
            <p>
              Dipilih khusus berdasarkan
              ulasan terbaik minggu ini
            </p>
          </div>

          <button className="see-all-btn">
            Lihat Semua →
          </button>
        </div>

        <div className="products-grid">
          {PRODUCTS.map((product) => {
            const isFavorite = favorites.includes(product.id);

            return (
              <div
                key={product.id}
                className="product-card"
              >
                <div className="product-image-container">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  {product.tag && (
                    <span className="tag-badge">
                      {product.tag}
                    </span>
                  )}

                  <button
                    className={`fav-btn ${
                      isFavorite ? 'active' : ''
                    }`}
                    onClick={() =>
                      toggleFavorite(product.id)
                    }
                  >
                    <Heart
                      size={18}
                      fill={
                        isFavorite
                          ? "#f43f5e"
                          : "transparent"
                      }
                    />
                  </button>

                </div>

                <div className="product-info">

                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3 className="product-name">
                    {product.name}
                  </h3>

                  <div className="product-rating">
                    <Star
                      size={16}
                      fill="currentColor"
                      className="star-icon"
                    />
                    <span>{product.rating}</span>
                    <span>
                      ({product.reviews} ulasan)
                    </span>
                  </div>

                  <div className="product-footer">
                    <span className="product-price">
                      ${product.price.toFixed(2)}
                    </span>

                    <button
                      onClick={addToCart}
                      className="add-cart-btn"
                    >
                      + Keranjang
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </main>

      {/* FOOTER */}
      <footer>
        <div className="footer-container">

          <div className="footer-brand">
            <h4>
              NEXUS<span>SHOP</span>
            </h4>
            <p>
              Platform e-commerce terpercaya
              untuk kebutuhan teknologi dan
              gaya hidup modern Anda.
            </p>
          </div>

          <div className="footer-links">
            <h5>Layanan</h5>
            <ul>
              <li><a href="/help">Bantuan & Komplain</a></li>
              <li><a href="/shipping">Metode Pengiriman</a></li>
              <li><a href="/tracking">Pelacakan Pesanan</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h5>Tentang Kami</h5>
            <ul>
              <li><a href="/career">Karir</a></li>
              <li><a href="/privacy">Kebijakan Privasi</a></li>
              <li><a href="/contact">Hubungi Kami</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h5>Newsletter</h5>

            <p style={{ fontSize: '0.875rem' }}>
              Dapatkan promo spesial di email Anda.
            </p>

            <div className="newsletter-input-group">
              <input
                type="email"
                placeholder="Email Anda"
              />

              <button className="newsletter-btn">
                Gabung
              </button>
            </div>
          </div>

        </div>

        <div className="copyright">
          © {new Date().getFullYear()} NEXUSSHOP.
          All rights reserved.
        </div>
      </footer>

    </div>
  );
}