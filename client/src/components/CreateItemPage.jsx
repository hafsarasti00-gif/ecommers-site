import React, { useState } from 'react';
import { ArrowLeft, Upload, Loader2, Link as LinkIcon, AlertCircle, CheckCircle2, DollarSign, Tag, Info, FileText } from 'lucide-react';
import { createProduct } from '../api/api';
import { COLLECTIONS, PRODUCT_CATEGORIES, buildProductFormData } from '../utils/productUtils';

const BADGE_OPTIONS = ['', 'New', 'Hot', 'Sale'];

const CreateItemPage = ({ navigateTo, onProductCreated }) => {
  const [form, setForm] = useState({
    title: '',
    collection: COLLECTIONS[0],
    category: PRODUCT_CATEGORIES[0],
    price: '',
    description: '',
    badge: '',
    imageUrl: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const updatePreview = (url) => {
    if (url?.trim()) {
      setPreview(url.trim());
      setImageFile(null); // Clear file upload if URL is used
    } else if (!imageFile) {
      setPreview(null);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === 'imageUrl') updatePreview(value);
    setError('');
  };

  const processImageFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (PNG, JPG, WEBP).');
      return;
    }
    setImageFile(file);
    setForm((prev) => ({ ...prev, imageUrl: '' })); // Clear URL if file is uploaded
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
    setError('');
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    processImageFile(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processImageFile(e.dataTransfer.files[0]);
    }
  };

  const removeSelectedImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImageFile(null);
    setPreview(null);
    setForm((prev) => ({ ...prev, imageUrl: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Robust client-side validation
    const titleVal = form.title.trim();
    const priceVal = parseFloat(form.price);
    const descVal = form.description.trim();

    if (!titleVal) {
      setError('Item name is required.');
      return;
    }
    if (titleVal.length < 3) {
      setError('Item name must be at least 3 characters.');
      return;
    }
    if (isNaN(priceVal) || priceVal <= 0) {
      setError('Please enter a valid price greater than Rs. 0.');
      return;
    }
    if (!descVal) {
      setError('Please enter a description for the item.');
      return;
    }
    if (descVal.length < 10) {
      setError('Description must be at least 10 characters to be informative.');
      return;
    }
    if (!imageFile && !form.imageUrl.trim()) {
      setError('An image is required. Please paste an image URL or upload a file.');
      return;
    }

    setLoading(true);
    try {
      const formData = buildProductFormData(
        {
          title: titleVal,
          collection: form.collection,
          category: form.category,
          price: form.price,
          description: descVal,
          badge: form.badge,
          rating: 4.5, // Seed with a nice default rating
          stock: 15,
          imageUrl: form.imageUrl,
        },
        imageFile
      );

      const { data } = await createProduct(formData);
      const created = data?.product;

      if (!created) {
        setError('Server did not return the new item. Check that the backend is running.');
        return;
      }

      setSuccess(`"${created.title}" has been successfully added to the shop!`);
      setForm({
        title: '',
        collection: COLLECTIONS[0],
        category: PRODUCT_CATEGORIES[0],
        price: '',
        description: '',
        badge: '',
        imageUrl: '',
      });
      setImageFile(null);
      setPreview(null);
      
      if (onProductCreated) onProductCreated(created);
      setTimeout(() => navigateTo('home', { immediate: true }), 1800);
    } catch (err) {
      const data = err.response?.data;
      const serverMsg = typeof data === 'string' ? data : data?.error || data?.message;
      const timedOut = err.code === 'ECONNABORTED';
      const networkMsg =
        !err.response && (err.code === 'ERR_NETWORK' || err.message === 'Network Error')
          ? 'Cannot reach the API. Please verify the backend is running on port 4321.'
          : null;
      setError(
        serverMsg ||
          networkMsg ||
          (timedOut ? 'Request timed out. Is the server running?' : null) ||
          'Failed to create item.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] bg-[var(--bg-light)] py-12 px-4 md:px-12 flex items-center justify-center">
      <div className="w-full max-w-3xl">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="flex items-center gap-2 text-[var(--text-dark)] hover:text-primary transition-all duration-200 mb-6 text-sm font-medium font-body group self-start"
        >
          <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" />
          Back to Shop
        </button>

        <div className="bg-white/85 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border border-[var(--border-soft)] relative overflow-hidden">
          {/* Subtle Decorative Gradient Accent */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-[#FF6B6B] to-emerald-400"></div>
          
          <div className="mb-8">
            <span className="text-[10px] tracking-widest text-primary font-bold uppercase mb-1.5 block font-heading">
              Inventory Management
            </span>
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[var(--text-dark)]">
              Create New Product
            </h2>
            <p className="text-xs text-[var(--text-light)] mt-1 font-body">
              Fill in details below to publish a new product to the Shopique store catalogs.
            </p>
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-3 text-sm text-red-600 border border-red-100 bg-red-50/50 p-4 rounded-xl font-body animate-fadeIn">
              <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-500 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div className="mb-6 flex items-start gap-3 text-sm text-green-700 border border-green-100 bg-green-50/50 p-4 rounded-xl font-body animate-fadeIn">
              <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Product Title */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-dark)] mb-2 font-body">
                  <Tag className="h-3.5 w-3.5 text-[var(--text-light)]" />
                  Product Title *
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Silk Evening Gown"
                  className="w-full p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body transition-all"
                />
              </div>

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
                  placeholder="e.g. 3499"
                  className="w-full p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body transition-all"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {/* Collection */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-dark)] mb-2 font-body">Collection</label>
                <select
                  name="collection"
                  value={form.collection}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body bg-white cursor-pointer"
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
                  className="w-full p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body bg-white cursor-pointer"
                >
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Badge */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-dark)] mb-2 font-body font-medium">Badge</label>
                <select
                  name="badge"
                  value={form.badge}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body bg-white cursor-pointer"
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
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-dark)] mb-2 font-body">
                <FileText className="h-3.5 w-3.5 text-[var(--text-light)]" />
                Product Description *
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Give a beautiful description of fabrics, styles, or fits..."
                className="w-full p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body resize-none transition-all"
              />
            </div>

            {/* Image Selector */}
            <div className="border-t border-[var(--border-soft)] pt-6">
              <label className="block text-xs font-bold text-[var(--text-dark)] mb-3 font-heading uppercase tracking-wider">
                Product Image *
              </label>
              
              <div className="grid md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-7 space-y-4">
                  {/* URL Input */}
                  <div>
                    <span className="block text-xs font-medium text-[var(--text-light)] mb-2 font-body flex items-center gap-1">
                      Option A: Paste Image URL
                      <Info className="h-3 w-3" title="Unsplash, Pexels, or hosted image link" />
                    </span>
                    <div className="relative">
                      <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-light)]" />
                      <input
                        name="imageUrl"
                        value={form.imageUrl}
                        onChange={handleChange}
                        placeholder="e.g. https://images.unsplash.com/..."
                        className="w-full pl-10 pr-4 p-3 rounded-xl border border-[var(--border-soft)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-body transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-center my-2 text-[var(--text-light)] text-xs font-semibold">
                    <span className="h-px bg-[var(--border-soft)] flex-1"></span>
                    <span className="px-3 uppercase">Or</span>
                    <span className="h-px bg-[var(--border-soft)] flex-1"></span>
                  </div>

                  {/* Drag and Drop Region */}
                  <div>
                    <span className="block text-xs font-medium text-[var(--text-light)] mb-2 font-body">
                      Option B: Upload File
                    </span>
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-6 cursor-pointer transition-all duration-200 ${
                        dragActive
                          ? 'border-primary bg-primary/5 scale-[0.99]'
                          : imageFile
                          ? 'border-emerald-300 bg-emerald-50/10'
                          : 'border-[var(--border-soft)] hover:border-primary hover:bg-[var(--bg-light)] bg-[var(--bg-light)]/50'
                      }`}
                    >
                      <Upload className={`h-8 w-8 mb-2 transition-colors ${imageFile ? 'text-emerald-500' : 'text-[var(--text-light)]'}`} />
                      <p className="text-xs font-body text-[var(--text-dark)] font-semibold mb-1 text-center">
                        {imageFile ? 'File ready' : 'Drag & drop image here'}
                      </p>
                      <p className="text-[10px] font-body text-[var(--text-light)] text-center">
                        Supports PNG, JPG, WEBP (Max 5MB)
                      </p>
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleImage}
                        className="hidden"
                      />
                      <label
                        htmlFor="file-upload"
                        className="mt-3 px-4 py-1.5 rounded-full bg-white border border-[var(--border-soft)] text-xs font-semibold text-[var(--text-dark)] hover:bg-[var(--bg-light)] shadow-sm cursor-pointer select-none"
                      >
                        Choose File
                      </label>
                    </div>
                  </div>
                </div>

                {/* Real-time Image Preview */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <span className="block text-xs font-medium text-[var(--text-light)] mb-2 font-body self-start">
                    Image Preview
                  </span>
                  <div className="w-full aspect-[4/5] md:aspect-square bg-gray-50 border border-[var(--border-soft)] rounded-2xl overflow-hidden flex items-center justify-center relative group shadow-inner">
                    {preview ? (
                      <>
                        <img
                          src={preview}
                          alt="Preview"
                          className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
                        />
                        <button
                          type="button"
                          onClick={removeSelectedImage}
                          className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[10px] font-semibold transition-all hover:scale-105"
                        >
                          Remove
                        </button>
                      </>
                    ) : (
                      <div className="flex flex-col items-center text-center p-4">
                        <span className="text-3xl mb-2 opacity-40">🖼️</span>
                        <p className="text-xs font-body text-[var(--text-light)] max-w-[150px]">
                          Upload a file or paste a link to see your preview here.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Form Submit Button */}
            <div className="border-t border-[var(--border-soft)] pt-6 mt-8">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full py-3.5 text-sm font-semibold text-white disabled:opacity-60 flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer min-h-[48px] font-heading"
                style={{ background: 'linear-gradient(135deg, #FF6B6B, #FF4757)' }}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Publishing Product...
                  </>
                ) : (
                  'Publish Product'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateItemPage;
