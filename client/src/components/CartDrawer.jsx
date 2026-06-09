import React from 'react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const {
    cartItems,
    cartCount,
    cartTotal,
    cartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  if (!cartOpen) return null;

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-[75] bg-black/40 backdrop-blur-sm"
        onClick={closeCart}
        aria-label="Close cart"
      />
      <aside className="fixed top-0 right-0 z-[80] h-full w-full max-w-md bg-white border-l border-[var(--border-soft)] flex flex-col shadow-xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border-soft)]">
          <h2 className="font-heading text-lg font-semibold text-[var(--text-dark)]">
            Cart ({cartCount})
          </h2>
          <button type="button" onClick={closeCart} className="text-xl text-[var(--text-light)] hover:text-primary">
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <p className="text-sm text-[var(--text-light)] text-center py-12 font-body">Your cart is empty</p>
          ) : (
            <ul className="space-y-4">
              {cartItems.map((item) => (
                <li key={`${item.id}-${item.size}`} className="flex gap-3 p-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-light)]">
                  <img src={item.img} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-1">
                      <h3 className="text-sm font-medium truncate font-heading">{item.name}</h3>
                      <button type="button" onClick={() => removeFromCart(item.id, item.size)} className="text-sm">
                        🗑
                      </button>
                    </div>
                    <p className="text-xs text-primary font-semibold font-body">Rs. {(item.price || 0).toLocaleString()}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[var(--border-soft)] rounded-lg bg-white text-sm">
                        <button type="button" onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} className="px-2 py-0.5">−</button>
                        <span className="w-6 text-center">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="px-2 py-0.5">+</button>
                      </div>
                      <span className="text-xs font-semibold font-body">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="px-6 py-5 border-t border-[var(--border-soft)] bg-[var(--bg-light)]">
          <div className="flex justify-between mb-4 font-heading font-semibold">
            <span>Total</span>
            <span className="text-primary">Rs. {cartTotal.toLocaleString()}</span>
          </div>
          <button type="button" onClick={closeCart} className="w-full rounded-xl btn-primary py-3 text-xs font-semibold uppercase font-heading">
            Close
          </button>
        </div>
      </aside>
    </>
  );
};

export default CartDrawer;
