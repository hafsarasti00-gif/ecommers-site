import React, { useState } from 'react';
import { X, Truck, RefreshCw, Shield, Minus, Plus, ShoppingBag, Heart, Check } from 'lucide-react';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';

const AddToCartPopup = ({ product, onClose, isAuthenticated, onRequireLogin, onShowToast }) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const productPrice = product.price || 0;
  const originalPrice = product.originalPrice || productPrice + 500;

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      onShowToast?.('Please login to add items to cart', 'Login', onRequireLogin);
      return;
    }
    addToCart({ ...product, price: productPrice }, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => onClose(), 1200);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl card-shadow">
        <div className="sticky top-0 bg-white border-b border-[var(--border-soft)] p-4 flex justify-between items-center rounded-t-2xl">
          <h2 className="font-heading text-lg font-semibold text-[var(--text-dark)]">Product Details</h2>
          <button type="button" onClick={onClose} className="text-[var(--text-light)] hover:text-primary">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="product-image-container rounded-2xl" style={{ height: '360px' }}>
              <img
                src={product.img}
                alt={product.name}
                className="product-image"
                loading="eager"
                decoding="async"
              />
            </div>
            <div>
              <p className="text-xs text-[var(--text-light)] uppercase mb-2 font-body">
                {product.collection || product.category}
              </p>
              <h3 className="font-heading text-2xl font-semibold text-[var(--text-dark)] mb-2">{product.name}</h3>
              <div className="mb-4">
                <StarRating rating={product.rating} reviewCount={product.reviewCount} size="lg" />
              </div>
              <div className="mb-4">
                <span className="text-2xl font-bold text-primary font-heading">
                  Rs. {productPrice.toLocaleString()}
                </span>
                {originalPrice > productPrice && (
                  <span className="text-sm text-[var(--text-light)] line-through ml-2">
                    Rs. {originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold mb-3 font-heading">Select Size</p>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`w-11 h-11 rounded-lg border text-sm font-body transition-colors ${
                        selectedSize === size
                          ? 'border-primary bg-primary text-white'
                          : 'border-[var(--border-soft)] hover:border-primary'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold mb-3 font-heading">Quantity</p>
                <div className="flex items-center border border-[var(--border-soft)] rounded-lg w-fit">
                  <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm">{quantity}</span>
                  <button type="button" onClick={() => setQuantity(quantity + 1)} className="px-3 py-2">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 rounded-full bg-primary text-white py-3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[var(--primary-dark)] hover:scale-[1.02] transition-all font-heading"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      Add to Cart
                    </>
                  )}
                </button>
                <button type="button" className="px-4 border border-[var(--border-soft)] rounded-full">
                  <Heart className="h-4 w-4" />
                </button>
              </div>
              <div className="flex gap-4 pt-4 mt-4 border-t border-[var(--border-soft)] text-xs text-[var(--text-light)] font-body">
                <span className="flex items-center gap-1"><Truck className="h-3 w-3" /> Fast delivery</span>
                <span className="flex items-center gap-1"><RefreshCw className="h-3 w-3" /> Easy returns</span>
                <span className="flex items-center gap-1"><Shield className="h-3 w-3" /> Secure pay</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddToCartPopup;
