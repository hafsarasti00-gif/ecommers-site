import React, { useState } from 'react';
import { Heart, User, LogOut, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'deals', label: 'Deals' },
  { id: 'about', label: 'About Us' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ navigateTo, currentPage, onLogout, onLogin, onRegister }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { cartCount } = useCart();

  const go = (page) => {
    navigateTo(page, { immediate: true });
    setMenuOpen(false);
  };

  const handleCart = () => {
    if (!isAuthenticated) {
      sessionStorage.setItem('login_message', 'Please login to view your cart.');
      onLogin?.();
      return;
    }
    navigateTo('cart', { immediate: true });
    setMenuOpen(false);
  };

  const linkClass = (id) =>
    `font-body text-sm font-medium transition-colors duration-250 ${
      currentPage === id
        ? 'text-primary border-b-2 border-primary pb-0.5'
        : 'text-[var(--text-light)] hover:text-primary'
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-[var(--border-soft)] shadow-sm">
        <div className="shop-container">
          <div className="flex items-center justify-between h-16 md:h-[72px] gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="p-2 text-[var(--text-dark)] text-2xl hover:text-primary transition-colors focus:outline-none flex items-center justify-center min-h-[44px] min-w-[44px]"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              >
                ☰
              </button>

              <button
                type="button"
                onClick={() => go('home')}
                className="text-left flex-shrink-0 flex flex-col justify-center"
              >
                <h1 className="font-heading text-xl md:text-2xl font-bold text-[var(--text-dark)] leading-none">
                  Shopique
                </h1>
                <p className="text-[10px] md:text-xs text-[var(--text-light)] tracking-wide mt-0.5">
                  Premium Fashion
                </p>
              </button>
            </div>

            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {NAV_LINKS.map((link) => (
                <button key={link.id} type="button" onClick={() => go(link.id)} className={linkClass(link.id)}>
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2 md:gap-4">
              <button
                type="button"
                className="p-2 text-[var(--text-light)] hover:text-primary transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleCart}
                className="relative p-2 text-[var(--text-light)] hover:text-primary transition-colors"
                aria-label="Cart"
              >
                <span className="text-xl">🛒</span>
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center px-1">
                    {cartCount}
                  </span>
                )}
              </button>

              {isAuthenticated ? (
                <div className="hidden sm:flex items-center gap-2">
                  <span className="text-xs text-[var(--text-light)] max-w-[100px] truncate font-body">
                    {user?.name || user?.email}
                  </span>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="p-2 text-[var(--text-light)] hover:text-primary min-h-[44px] min-w-[44px]"
                    aria-label="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onLogin}
                  className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full btn-primary text-xs font-semibold font-heading"
                >
                  <User className="h-4 w-4" />
                  Login
                </button>
              )}
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="absolute left-0 right-0 top-full border-b border-[var(--border-soft)] bg-white px-6 py-5 animate-fadeIn shadow-md z-40">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => go(link.id)}
                  className={`text-left py-2.5 px-3 rounded-lg font-body text-sm ${
                    currentPage === link.id ? 'bg-[var(--primary-soft)] text-primary font-semibold' : 'text-[var(--text-dark)]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              {!isAuthenticated && (
                <>
                  <button type="button" onClick={onLogin} className="text-left py-2.5 px-3 text-primary font-semibold text-sm">
                    Login
                  </button>
                  <button type="button" onClick={onRegister} className="text-left py-2.5 px-3 text-[var(--text-light)] text-sm">
                    Register
                  </button>
                </>
              )}
              {isAuthenticated && (
                <>
                  <button type="button" onClick={onLogout} className="text-left py-2.5 px-3 text-sm text-[var(--text-light)]">
                    Logout
                  </button>
                </>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export const SIDEBAR_OFFSET_CLASS = '';

export default Navbar;
