import React, { useState, memo } from 'react';
import { ShoppingCart, Heart, Eye, Check, Pencil, Trash2 } from 'lucide-react';
import AddToCartPopup from './AddToCartPopup';
import EditProductModal from './EditProductModal';
import StarRating from './StarRating';
import { deleteProduct } from '../api/api';
import { useCart } from '../context/CartContext';

const badgeStyles = {
  New: 'bg-blue-500',
  Hot: 'bg-red-500',
  Sale: 'bg-emerald-500',
};

const ProductCard = ({
  product,
  onRefresh,
  isFromDb = true,
  onLocalDelete,
  onLocalUpdate,
  isAuthenticated,
  onRequireLogin,
  onShowToast,
}) => {
  const [showPopup, setShowPopup] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const imageSrc = product.img || '';
  const badge = product.badge || '';
  const badgeColor =
    badge && badge.includes('%')
      ? 'bg-orange-500'
      : badgeStyles[badge] || (badge ? 'bg-orange-500' : '');

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      onShowToast?.('Please login to add items to cart', 'Login', onRequireLogin);
      return;
    }
    addToCart({ ...product, price: product.price || 0 }, 'M', 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    handleAddToCart(e);
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    setDeleting(true);
    try {
      if (isFromDb) {
        await deleteProduct(product.id);
        if (onRefresh) onRefresh(true);
      } else if (onLocalDelete) {
        onLocalDelete(product.id);
      }
    } catch {
      alert('Failed to delete item. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <article className="group relative flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-shadow duration-300">
        <div className="absolute top-2 right-2 z-20 flex gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowEdit(true);
            }}
            className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-primary hover:bg-[#fff0f0]"
            aria-label="Update item"
            title="Update"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-[#FF4757] hover:bg-red-50 disabled:opacity-50"
            aria-label="Delete item"
            title="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={() => setShowPopup(true)}
          onKeyDown={(e) => e.key === 'Enter' && setShowPopup(true)}
          className="product-image-container cursor-pointer"
        >
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={product.name}
              className="product-image"
              loading="eager"
              decoding="async"
              draggable={false}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[var(--text-light)] text-sm font-body">
              No image
            </div>
          )}
          {badge && badgeColor && (
            <span
              className={`absolute top-3 left-3 z-10 ${badgeColor} text-white text-[10px] font-bold px-2.5 py-1 rounded-full font-heading`}
            >
              {badge}
            </span>
          )}
          <div className="absolute inset-x-0 bottom-0 flex justify-center gap-3 pb-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10 pointer-events-none group-hover:pointer-events-auto">
            <button
              type="button"
              onClick={(e) => e.stopPropagation()}
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center pointer-events-auto"
              aria-label="Wishlist"
            >
              <Heart className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center pointer-events-auto"
              aria-label="Quick add"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowPopup(true);
              }}
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center pointer-events-auto"
              aria-label="Quick view"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col flex-1 p-4 gap-1.5">
          <h3 className="font-heading font-semibold text-[var(--text-dark)] text-sm line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-[var(--text-light)] font-body">{product.category}</p>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
          <p className="text-primary font-bold text-base font-heading mt-1">
            Rs. {(product.price || 0).toLocaleString()}
          </p>
          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-auto w-full rounded-full bg-primary text-white text-sm font-semibold py-2.5 flex items-center justify-center gap-2 hover:bg-[var(--primary-dark)] hover:scale-[1.03] transition-all duration-200 font-heading min-h-[44px]"
          >
            {added ? (
              <>
                <Check className="h-4 w-4" />
                Added!
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </>
            )}
          </button>

          <div className="flex gap-2 mt-2 pt-2 border-t border-[var(--border-soft)]">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowEdit(true);
              }}
              className="flex-1 min-h-[40px] text-xs font-semibold border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors font-body flex items-center justify-center gap-1"
            >
              <Pencil className="h-3.5 w-3.5" />
              Update
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="flex-1 min-h-[40px] text-xs font-semibold border border-[#FF4757] text-[#FF4757] rounded-lg hover:bg-[#FF4757] hover:text-white transition-colors disabled:opacity-50 font-body flex items-center justify-center gap-1"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {deleting ? '...' : 'Delete'}
            </button>
          </div>
        </div>
      </article>

      {showPopup && (
        <AddToCartPopup
          product={product}
          onClose={() => setShowPopup(false)}
          isAuthenticated={isAuthenticated}
          onRequireLogin={onRequireLogin}
          onShowToast={onShowToast}
        />
      )}

      {showEdit && (
        <EditProductModal
          product={product}
          onClose={() => setShowEdit(false)}
          onUpdated={() => onRefresh?.(true)}
          isFromDb={isFromDb}
          onLocalUpdate={onLocalUpdate}
        />
      )}
    </>
  );
};

export default memo(ProductCard, (prev, next) => {
  return (
    prev.product.id === next.product.id &&
    prev.product.img === next.product.img &&
    prev.product.name === next.product.name &&
    prev.product.price === next.product.price &&
    prev.isAuthenticated === next.isAuthenticated &&
    prev.isFromDb === next.isFromDb
  );
});
