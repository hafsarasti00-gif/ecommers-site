import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage = ({ navigateTo }) => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();
  const shipping = cartTotal >= 2500 ? 0 : 199;
  const total = cartTotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="shop-container py-16 flex flex-col items-center">
        <ShoppingBag className="h-16 w-16 text-[var(--text-light)] mb-4" />
        <h2 className="font-heading text-xl text-[var(--text-dark)] mb-2">Your cart is empty</h2>
        <p className="text-[var(--text-light)] mb-6 font-body">Add items from our shop to get started.</p>
        <button
          type="button"
          onClick={() => navigateTo('shop', { immediate: true })}
          className="rounded-xl btn-primary px-8 py-3 text-sm font-semibold font-heading"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="shop-container py-8 md:py-12 animate-fadeIn">
      <button
        type="button"
        onClick={() => navigateTo('shop', { immediate: true })}
        className="flex items-center gap-2 text-[var(--text-light)] hover:text-primary mb-8 font-body text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Continue Shopping
      </button>

      <h1 className="font-heading text-2xl md:text-3xl font-semibold text-[var(--text-dark)] mb-8">
        Shopping Cart
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="flex gap-4 p-4 rounded-2xl border border-[var(--border-soft)] bg-white card-shadow"
            >
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-[var(--primary-soft)] flex-shrink-0">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <div>
                    <h3 className="font-heading font-semibold text-[var(--text-dark)]">{item.name}</h3>
                    <p className="text-xs text-[var(--text-light)] font-body">Size: {item.size}</p>
                    <p className="text-sm text-primary font-semibold mt-1 font-body">
                      Rs. {(item.price || 0).toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id, item.size)}
                    className="text-[var(--text-light)] hover:text-primary h-fit"
                    aria-label="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-[var(--border-soft)] rounded-lg">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      className="px-3 py-1 hover:bg-[var(--primary-soft)]"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-body">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      className="px-3 py-1 hover:bg-[var(--primary-soft)]"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="font-semibold text-[var(--text-dark)] font-body">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-[var(--border-soft)] p-6 bg-[var(--bg-light)] sticky top-24 card-shadow">
            <h2 className="font-heading text-lg font-semibold mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm font-body">
              <div className="flex justify-between">
                <span className="text-[var(--text-light)]">Subtotal</span>
                <span>Rs. {cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-light)]">Shipping</span>
                <span>{shipping === 0 ? 'Free' : `Rs. ${shipping}`}</span>
              </div>
              <div className="border-t border-[var(--border-soft)] pt-3 flex justify-between font-semibold text-base">
                <span>Total</span>
                <span className="text-primary">Rs. {total.toLocaleString()}</span>
              </div>
            </div>
            <button
              type="button"
              className="w-full mt-6 rounded-xl btn-primary py-3 text-sm font-semibold font-heading"
            >
              Checkout
            </button>
            <p className="text-xs text-[var(--text-light)] text-center mt-3 font-body">
              Free shipping on orders over Rs. 2,500
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
