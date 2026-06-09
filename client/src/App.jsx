import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import CartDrawer from './components/CartDrawer';
import FashionHero from './components/FashionHero';
import PremiumCollections from './components/PremiumCollections';
import CategoryIcons from './components/CategoryIcons';
import ProductGrid from './components/ProductGrid';
import CartPage from './components/CartPage';
import Footer from './components/Footer';
import CreateItemPage from './components/CreateItemPage';
import AboutPage from './components/AboutPage';
import LoginPage from './pages/LoginPage';
import BlogPage from './components/BlogPage';
import ContactPage from './components/ContactPage';
import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import { fetchProducts } from './api/api';
import { mapProductToUI } from './utils/productUtils';
import { filterProductsByCategory } from './utils/categoryFilters';
import { allproducts as staticProducts } from './components/productsData';
import { useDocumentTitle } from './hooks/useDocumentTitle';

const AppContent = () => {
  const { isAuthenticated, authReady, logout } = useAuth();
  const { page, selectedCategory, pageLoading, loaderLabel, navigateTo } = useNavigation();

  useDocumentTitle(page, selectedCategory, isAuthenticated);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [useStatic, setUseStatic] = useState(false);
  const [toast, setToast] = useState({ message: '', actionLabel: '', onAction: null });

  const showToast = (message, actionLabel, onAction) => {
    setToast({ message, actionLabel: actionLabel || '', onAction: onAction || null });
  };

  const hideToast = () => setToast({ message: '', actionLabel: '', onAction: null });

  const loadProducts = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const { data } = await fetchProducts();
      const list = data.products || [];
      setProducts(list.map(mapProductToUI));
      setUseStatic(false);
    } catch {
      setProducts(staticProducts);
      setUseStatic(true);
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  const handleProductCreated = useCallback(
    (created) => {
      if (created) {
        setProducts((prev) => [mapProductToUI(created), ...prev]);
        setUseStatic(false);
      }
      loadProducts(true);
    },
    [loadProducts]
  );

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    if (page === 'shop' || page === 'deals') {
      scrollToShop();
    }
  }, [page]);

  useEffect(() => {
    if (page === 'cart' && !isAuthenticated) {
      sessionStorage.setItem('login_message', 'Please login to view your cart.');
      navigateTo('login', { immediate: true });
    }
  }, [page, isAuthenticated, navigateTo]);

  const handleLocalDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleLocalUpdate = (id, updates) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              name: updates.name ?? p.name,
              collection: updates.collection ?? p.collection,
              category: updates.category ?? p.category,
              price: updates.price ?? p.price,
              description: updates.description ?? p.description,
              img: updates.img ?? p.img,
            }
          : p
      )
    );
  };

  const goLogin = () => navigateTo('login', { immediate: true });
  const goRegister = () => navigateTo('register', { immediate: true });

  const handleLoginSuccess = () => {
    navigateTo('home', { immediate: true });
    loadProducts();
  };

  const scrollToShop = () => {
    setTimeout(() => {
      document.getElementById('shop-collection')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleCategorySelect = (category) => {
    navigateTo('shop', { category, immediate: true });
    scrollToShop();
  };

  const handleCollectionClick = (category) => {
    navigateTo('shop', { category, immediate: true });
    scrollToShop();
  };

  const filteredData = filterProductsByCategory(
    page === 'deals'
      ? products.filter((p) => p.originalPrice && p.price && p.price < p.originalPrice)
      : products,
    selectedCategory
  );

  if (!authReady) {
    return <PageLoader show label="Starting Shopique" />;
  }

  if (page === 'login') {
    return <LoginPage onSuccess={handleLoginSuccess} onRegister={goRegister} initialTab="login" />;
  }

  if (page === 'register') {
    return <LoginPage onSuccess={handleLoginSuccess} onRegister={goRegister} initialTab="register" />;
  }

  const isShopView = page === 'home' || page === 'shop' || page === 'deals';

  return (
    <div className="min-h-screen bg-white font-body antialiased">
      <PageLoader show={pageLoading} label={loaderLabel} />

      <Navbar
          navigateTo={navigateTo}
          currentPage={page}
          onLogout={logout}
          onLogin={goLogin}
          onRegister={goRegister}
      />
      <CartDrawer />
      <Toast
          message={toast.message}
          actionLabel={toast.actionLabel}
          onAction={toast.onAction}
          onClose={hideToast}
      />

      <main className="flex-1 w-full">
        {isShopView && (
          <>
            <FashionHero
                navigateTo={navigateTo}
                onShopNow={handleCategorySelect}
                onSignUp={goRegister}
            />
            {page === 'deals' && (
              <div className="shop-container -mt-4 mb-2">
                <p className="text-center text-sm font-body text-primary font-semibold bg-[var(--primary-soft)] py-2 rounded-full">
                  🔥 Special deals — up to 20% off selected styles
                </p>
              </div>
            )}
            <PremiumCollections onCollectionClick={handleCollectionClick} />
            <CategoryIcons
              selectedCategory={selectedCategory}
              onSelect={handleCategorySelect}
              navigateTo={navigateTo}
            />
            <section id="shop-collection" className="shop-container py-10 md:py-14 scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs tracking-widest text-[var(--text-light)] uppercase mb-2 font-body">
                    {selectedCategory === 'All' ? 'All Products' : selectedCategory}
                  </p>
                  <h2 className="font-heading text-2xl md:text-3xl font-semibold text-[var(--text-dark)]">
                    {selectedCategory === 'All' ? 'Our Collection' : `${selectedCategory} Collection`}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('create', { immediate: true })}
                  className="self-start sm:self-auto text-xs tracking-wide uppercase font-semibold text-primary border border-primary px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-colors duration-250 font-heading"
                >
                  + Add Item
                </button>
              </div>
              <ProductGrid
                products={filteredData}
                loading={loading}
                selectedCategory={selectedCategory}
                onRefresh={loadProducts}
                isFromDb={!useStatic}
                onLocalDelete={handleLocalDelete}
                onLocalUpdate={handleLocalUpdate}
                isAuthenticated={isAuthenticated}
                onRequireLogin={goLogin}
                onShowToast={showToast}
              />
            </section>
          </>
        )}

        {page === 'about' && <AboutPage navigateTo={navigateTo} />}
        {page === 'blog' && <BlogPage />}
        {page === 'contact' && <ContactPage />}
        {page === 'cart' && isAuthenticated && <CartPage navigateTo={navigateTo} />}
        {page === 'create' && isAuthenticated && (
          <CreateItemPage navigateTo={navigateTo} onProductCreated={handleProductCreated} />
        )}
      </main>

      <Footer navigateTo={navigateTo} />
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <CartProvider>
      <NavigationProvider>
        <AppContent />
      </NavigationProvider>
    </CartProvider>
  </AuthProvider>
);

export default App;
