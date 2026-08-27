import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import CartItemCard from './components/CartItemCard';
import AuthModal from './components/AuthModal';
import './App.css';

function App() {
  const { currentUser, logout } = useAuth();
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [catalogError, setCatalogError] = useState('');

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceLimit, setPriceLimit] = useState(1000);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [searchTerm, setSearchTerm] = useState('');

  // Cart & UI State
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Fetch Store Products
  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        setLoading(true);
        setCatalogError('');
        const [prodRes, catRes] = await Promise.all([
          fetch('https://fakestoreapi.com/products'),
          fetch('https://fakestoreapi.com/products/categories')
        ]);
        if (!prodRes.ok || !catRes.ok) {
          throw new Error('The product service is unavailable. Please try again.');
        }
        const prodData = await prodRes.json();
        const catData = await catRes.json();

        if (!Array.isArray(prodData) || prodData.length === 0 || !Array.isArray(catData)) {
          throw new Error('No product data is available right now.');
        }

        setProducts(prodData);
        setCategories(catData);

        const highest = Math.ceil(Math.max(...prodData.map(p => p.price)));
        setMaxPrice(highest);
        setPriceLimit(highest);
      } catch (err) {
        console.error('Fetch error:', err);
        setCatalogError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  // Cart Adjustments Handlers
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);
      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleIncreaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const handleDecreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Filter Pipeline
  const filteredProducts = products.filter((item) => {
    const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchPrice = item.price <= priceLimit;
    const matchSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchPrice && matchSearch;
  });

  const cartTotalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="store-layout">
      {/* Top Header */}
      <header className="main-navbar">
        <div className="nav-container">
          <div className="brand-logo">
            <i className="fa-solid fa-bag-shopping"></i> Quick<strong>Cart</strong>
          </div>

          <div className="search-bar">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="user-cart-actions">
            {currentUser ? (
              <div className="user-profile">
                <span>{currentUser.email.split('@')[0]}</span>
                <button className="auth-btn-action" onClick={logout}>Sign Out</button>
              </div>
            ) : (
              <button className="auth-btn-action signin" onClick={() => setIsAuthOpen(true)}>
                Sign In
              </button>
            )}

            <button className="cart-trigger-btn" onClick={() => setIsCartOpen(true)}>
              <i className="fa-solid fa-cart-shopping"></i>
              <span className="cart-badge-counter">{totalItemsCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="content-container">
        <div className="store-grid">
          {/* Sidebar Filters */}
          <aside className="filters-card">
            <h3>Filters</h3>
            <div className="filter-group">
              <label className="section-label">Categories</label>
              <button 
                className={`filter-btn-pill ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Categories
              </button>
              {categories.map((c) => (
                <button 
                  key={c}
                  className={`filter-btn-pill ${selectedCategory === c ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="filter-group">
              <div className="price-row">
                <label className="section-label">Max Price</label>
                <span className="price-limit-val">${priceLimit}</span>
              </div>
              <input 
                type="range"
                min="0"
                max={maxPrice}
                value={priceLimit}
                onChange={(e) => setPriceLimit(Number(e.target.value))}
                className="price-range-slider"
              />
            </div>
          </aside>

          {/* Product Cards Feed */}
          <section className="catalog-feed">
            {loading ? (
              <div className="loading-state">Loading Catalog...</div>
            ) : catalogError ? (
              <div className="loading-state">{catalogError}</div>
            ) : filteredProducts.length === 0 ? (
              <div className="loading-state">No products match your filters.</div>
            ) : (
              <div className="products-list">
                {filteredProducts.map((prod) => (
                  <article key={prod.id} className="catalog-card">
                    <div className="img-container">
                      <img src={prod.image} alt={prod.title} />
                    </div>
                    <div className="card-info">
                      <span className="item-category-tag">{prod.category}</span>
                      <h4 className="item-title-heading">{prod.title}</h4>
                      <p className="item-description-p">{prod.description}</p>
                      <div className="card-bottom-row">
                        <span className="card-price-value">${Math.round(prod.price)}</span>
                        <button className="add-cart-button" onClick={() => handleAddToCart(prod)}>
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Side Cart Drawer */}
      <div className={`drawer-backdrop ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}>
        <div className="cart-drawer-panel" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-head">
            <h3><i className="fa-solid fa-cart-shopping"></i> Your Cart</h3>
            <button className="drawer-close" onClick={() => setIsCartOpen(false)}>&times;</button>
          </div>

          <div className="drawer-body">
            {cart.length === 0 ? (
              <div className="cart-empty-text">Your cart is empty.</div>
            ) : (
              cart.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onIncrease={handleIncreaseQty}
                  onDecrease={handleDecreaseQty}
                  onRemove={handleRemoveFromCart}
                />
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="drawer-footer">
              <div className="subtotal-row">
                <span>Subtotal:</span>
                <strong>$ {Math.round(cartTotalAmount)} /-</strong>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          )}
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}

export default App;