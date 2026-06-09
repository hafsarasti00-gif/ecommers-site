import React, { useState, useEffect } from 'react';
import { X, Loader2, Upload, Link as LinkIcon, Info, Tag, DollarSign, AlertCircle } from 'lucide-react';
import { updateProduct } from '../api/api';
import { COLLECTIONS, PRODUCT_CATEGORIES, buildProductFormData } from '../utils/productUtils';

const BADGE_OPTIONS = ['', 'New', 'Hot', 'Sale'];

const EditProductModal = ({ product, onClose, onUpdated, isFromDb = true, onLocalUpdate }) => {
  const [form, setForm] = useState({
    title: product.name || '',
    collection: product.collection || COLLECTIONS[0],
    category: product.category || PRODUCT_CATEGORIES[0],
    price: product.price || '',
    description: product.description || product._raw?.description || '',
    badge: product.badge || '',
    imageUrl: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(product.img || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Reset form values on product change
    setForm({
      title: product.name || '',
      collection: product.collection || COLLECTIONS[0],
      category: product.category || PRODUCT_CATEGORIES[0],
      price: product.price || '',
      description: product.description || product._raw?.description || '',
      badge: product.badge || '',
      imageUrl: '',
    });
    setPreview(product.img || null);
    setImageFile(null);
    setError('');

    // Trigger sliding animation on mount
    const timer = setTimeout(() => setIsOpen(true), 50);
    return () => clearTimeout(timer);
  }, [product]);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 300); // Wait for transition before unmounting
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === 'imageUrl') {
      if (value.trim()) {
        setPreview(value.trim());
        setImageFile(null); // Clear image file upload preview
      } else if (!imageFile) {
        setPreview(product.img || null);
      }
    }
    setError('');
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (PNG, JPG, WEBP).');
      return;
    }
    setImageFile(file);
    setForm((prev) => ({ ...prev, imageUrl: '' })); // Clear URL when file uploaded
    setPreview(URL.createObjectURL(file));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Strict validation
    const titleVal = form.title.trim();
    const priceVal = parseFloat(form.price);
    const descVal = form.description.trim();

    if (!titleVal) {
      setError('Product title is required.');
      return;
    }
    if (titleVal.length < 3) {
      setError('Product title must be at least 3 characters.');
      return;
    }
    if (isNaN(priceVal) || priceVal <= 0) {
      setError('Please enter a valid price greater than Rs. 0.');
      return;
    }
    if (!descVal) {
      setError('Product description is required.');
      return;
    }
    if (descVal.length < 10) {
      setError('Description must be at least 10 characters.');
      return;
    }

    setLoading(true);

    try {
      if (!isFromDb && onLocalUpdate) {
        onLocalUpdate(product.id, {
          name: titleVal,
          collection: form.collection,
          category: form.category,
          price: priceVal,
          description: descVal,
          badge: form.badge,
          img: preview,
        });
        handleClose();
        return;
      }

      const formData = buildProductFormData(
        {
          title: titleVal,
          collection: form.collection,
          category: form.category,
          price: form.price,
          description: descVal,
          badge: form.badge,
          imageUrl: form.imageUrl,
        },
        imageFile
      );

      await updateProduct(product.id, formData);
      if (onUpdated) onUpdated();
      handleClose();
    } catch (err) {
      const data = err.response?.data;
      setError(
        typeof data === 'string'
          ? data
          : data?.error || data?.message || 'Failed to update item.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[95] flex justify-end bg-black/50 backdrop-blur-sm transition-opacity duration-300">
      {/* Sliding Panel */}
      <div 
        className={`bg-white w-full max-w-lg h-full flex flex-col shadow-2xl transition-transform duration-300 transform border-l border-[var(--border-soft)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="sticky top-0 bg-white border-b border-[var(--border-soft)] p-5 flex justify-between items-center z-10">
          <div>
            <span className="text-[10px] tracking-widest text-primary font-bold uppercase block font-heading">
              Update Inventory
            </span>
            <h2 className="font-heading text-lg font-bold text-[var(--text-dark)] mt-0.5">
              Edit Product Details
            </h2>
          </div>
          <button 
            type="button" 
            onClick={handleClose} 
            className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-light)] hover:text-primary hover:bg-[var(--bg-light)] transition-all"
            aria-label="Close panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {error && (
            <div className="flex items-start gap-2.5 text-xs text-red-600 border border-red-100 bg-red-50/50 p-4.5 rounded-xl font-body animate-fadeIn">
              <AlertCircle className="h-4.5 w-4.5 flex-shrink-0 text-red-500 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Product Name */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-dark)] mb-2 font-body">
              <Tag className="h-3.5 w-3.5 text-[var(--text-light)]" />
              Product Name *
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Collection */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-dark)] mb-2 font-body">Collection</label>
              <select
                name="collection"
                value={form.collection}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-[var(--border-soft)] bg-white text-sm font-body cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {COLLECTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-dark)] mb-2 font-body">Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-[var(--border-soft)] bg-white text-sm font-body cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Price */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-dark)] mb-2 font-body">
                <DollarSign className="h-3.5 w-3.5 text-[var(--text-light)]" />
                Price (Rs.) *
              </label>
              <input
                name="price"
                type="number"
                min="0"
                value={form.price}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body transition-all"
              />
            </div>

            {/* Badge */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-dark)] mb-2 font-body">Badge</label>
              <select
                name="badge"
                value={form.badge}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-[var(--border-soft)] bg-white text-sm font-body cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {BADGE_OPTIONS.map((b) => (
                  <option key={b || 'none'} value={b}>
                    {b || 'None'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-[var(--text-dark)] mb-2 font-body">Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body resize-none transition-all"
            />
          </div>

          {/* Image Customizer Section */}
          <div className="border-t border-[var(--border-soft)] pt-5 space-y-4">
            <span className="block text-xs font-bold text-[var(--text-dark)] uppercase tracking-wider font-heading">
              Update Product Image
            </span>

            {/* Image URL option */}
            <div>
              <span className="block text-xs font-medium text-[var(--text-light)] mb-1.5 font-body flex items-center gap-1">
                Paste Image URL
                <Info className="h-3 w-3" title="Will overwrite current product image" />
              </span>
              <div className="relative">
                <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-light)]" />
                <input
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full pl-10 pr-4 p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body transition-all"
                />
              </div>
            </div>

            <div className="flex items-center justify-center text-[var(--text-light)] text-[10px] font-semibold uppercase">
              <span className="h-px bg-[var(--border-soft)] flex-1"></span>
              <span className="px-3">Or</span>
              <span className="h-px bg-[var(--border-soft)] flex-1"></span>
            </div>

            {/* Image File upload option */}
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7">
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-[var(--border-soft)] hover:border-primary rounded-xl p-4 cursor-pointer bg-[var(--bg-light)]/50 transition-colors select-none">
                  <Upload className="h-6 w-6 text-[var(--text-light)] mb-1.5" />
                  <span className="text-[11px] font-semibold text-[var(--text-dark)] font-body text-center">
                    Upload New Image
                  </span>
                  <span className="text-[9px] text-[var(--text-light)] font-body mt-0.5 text-center">
                    {imageFile ? imageFile.name : 'JPEG, PNG, WEBP'}
                  </span>
                  <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
                </label>
              </div>

              {/* Thumbnail preview */}
              <div className="col-span-5 flex flex-col items-center">
                <div className="w-24 h-24 bg-gray-50 border border-[var(--border-soft)] rounded-xl overflow-hidden shadow-inner flex items-center justify-center relative">
                  {preview ? (
                    <img src={preview} alt="Thumbnail preview" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xl opacity-30">🖼️</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </form>

        {/* Drawer Footer Actions */}
        <div className="sticky bottom-0 bg-white border-t border-[var(--border-soft)] p-5 flex gap-3 z-10">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 rounded-full py-3 text-sm font-semibold border border-[var(--border-soft)] text-[var(--text-dark)] hover:bg-[var(--bg-light)] transition-all min-h-[46px] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 rounded-full py-3 text-sm font-semibold text-white disabled:opacity-60 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all min-h-[46px] cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #FF6B6B, #FF4757)' }}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProductModal;
