import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ArchitectureModal } from './components/ArchitectureModal';
import { AuthModal } from './components/AuthModal';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminProductsPage } from './pages/AdminProductsPage';
import { AdminAnalyticsPage } from './pages/AdminAnalyticsPage';

import { api } from './api';

export default function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Data states
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);

  // Shop filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 4000 });

  // Modals & feedback
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isArchitectureOpen, setIsArchitectureOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Expose global recommendation click logger for CTR tracking
  useEffect(() => {
    window.__logRecClick = (productId) => {
      api.logEvent(productId, 'rec_click');
    };
  }, []);

  // Initial Load: User, Products, Cart, Recommendations
  const loadInitialData = async () => {
    try {
      // 1. Current User
      const me = await api.getMe();
      if (me?.user) setUser(me.user);

      // 2. Products
      const prodRes = await api.getProducts({ limit: 50 });
      setProducts(prodRes.products || []);
      setCategories(prodRes.categories || ['All']);

      // 3. Cart
      const cartRes = await api.getCart();
      setCartItems(cartRes.items || []);

      // 4. Orders
      const orderRes = await api.getOrders();
      setOrders(orderRes || []);

      // 5. Hybrid Recommendations for Home
      const recRes = await api.getRecommendations({ type: 'hybrid', limit: 8 });
      setRecommendations(recRes.recommendations || []);

      // 6. Trending Products (Popularity Baseline)
      const trendRes = await api.getRecommendations({ type: 'trending', limit: 8 });
      setTrendingProducts((trendRes.recommendations || []).map(r => r.product));
    } catch (err) {
      console.warn('Initial data load warning:', err);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  // Re-fetch recommendations when user or active session views change
  const refreshRecommendations = async () => {
    try {
      const recRes = await api.getRecommendations({ type: 'hybrid', limit: 8 });
      setRecommendations(recRes.recommendations || []);
    } catch (err) {
      console.warn('Failed to refresh recs', err);
    }
  };

  // Cart Handlers
  const handleAddToCart = async (product, qty = 1) => {
    try {
      const updated = await api.addToCart(product.id, qty);
      setCartItems(updated.items || []);
      showToast(`Added ${qty} × "${product.name}" to cart`);
      refreshRecommendations(); // Real-time session re-ranking trigger!
    } catch (err) {
      showToast('Failed to add to cart', 'error');
    }
  };

  const handleUpdateCartQty = async (productId, qty) => {
    try {
      const updated = await api.updateCartQty(productId, qty);
      setCartItems(updated.items || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveFromCart = async (productId) => {
    try {
      const updated = await api.removeFromCart(productId);
      setCartItems(updated.items || []);
      showToast('Item removed from cart');
    } catch (err) {
      console.error(err);
    }
  };

  // Select Product Handler
  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
    refreshRecommendations(); // Session viewed history updated
  };

  // Search Submit Handler
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage('shop');
  };

  // Checkout Success Handler
  const handleOrderSuccess = (createdOrder) => {
    setOrders([createdOrder, ...orders]);
    setCartItems([]);
    setCurrentPage('orders');
    showToast(`Order #${createdOrder.id} confirmed! Thank you.`);
    refreshRecommendations();
  };

  // Auth Handlers
  const handleAuthSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    showToast(`Signed in as ${authenticatedUser.name}`);
    loadInitialData();
  };

  const handleLogout = () => {
    api.logout();
    setUser(null);
    showToast('Signed out');
    setCurrentPage('home');
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className={`px-4 py-3 rounded-2xl shadow-xl text-xs font-bold text-white flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-rose-600' : 'bg-slate-900'
          }`}>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        user={user}
        cartCount={cartCount}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onOpenArchitecture={() => setIsArchitectureOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'home' && (
          <HomePage
            products={products}
            recommendations={recommendations}
            trendingProducts={trendingProducts}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onNavigateToShop={(filters) => {
              if (filters?.category) setSelectedCategory(filters.category);
              if (filters?.sort) setSortBy(filters.sort);
              setCurrentPage('shop');
            }}
            onOpenArchitecture={() => setIsArchitectureOpen(true)}
          />
        )}

        {currentPage === 'shop' && (
          <ShopPage
            products={products}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />
        )}

        {currentPage === 'product-detail' && (
          <ProductDetailPage
            product={selectedProduct}
            onBack={() => setCurrentPage('shop')}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentPage === 'cart' && (
          <CartPage
            cartItems={cartItems}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveFromCart}
            onNavigateToShop={() => setCurrentPage('shop')}
            onProceedToCheckout={() => setCurrentPage('checkout')}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            user={user}
            cartItems={cartItems}
            onOrderSuccess={handleOrderSuccess}
            onBackToCart={() => setCurrentPage('cart')}
          />
        )}

        {currentPage === 'orders' && (
          <OrdersPage
            orders={orders}
            onNavigateToShop={() => setCurrentPage('shop')}
          />
        )}

        {currentPage === 'profile' && (
          <ProfilePage
            user={user}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentPage === 'admin-products' && (
          <AdminProductsPage
            products={products}
            onRefreshProducts={async () => {
              const res = await api.getProducts({ limit: 100 });
              setProducts(res.products || []);
            }}
          />
        )}

        {currentPage === 'admin-analytics' && (
          <AdminAnalyticsPage />
        )}
      </main>

      {/* Footer */}
      <Footer onOpenArchitecture={() => setIsArchitectureOpen(true)} />

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      <ArchitectureModal
        isOpen={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />

    </div>
  );
}
