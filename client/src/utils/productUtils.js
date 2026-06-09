import { COLLECTIONS, PRODUCT_CATEGORIES } from './categoryFilters';

export { COLLECTIONS, PRODUCT_CATEGORIES };

export const CATEGORIES = PRODUCT_CATEGORIES;

const inferCollection = (product) => {
  if (product.collection) return product.collection;
  const cat = product.category || '';
  if (cat === 'Women Dress' || cat === 'Dresses') return "Women's Fashion";
  if (cat === 'Men Dress' || cat === 'Clothes') return "Men's Fashion";
  if (cat === 'Kids' || cat === 'T-shirts') return "Kids' Fashion";
  if (cat === 'Shoes') return "Unisex";
  return "Unisex";
};

export const mapProductToUI = (product) => {
  const imagePath = product.images?.[0] || '';
  const img =
    imagePath.startsWith('http') || imagePath.startsWith('data:')
      ? imagePath
      : imagePath
        ? imagePath
        : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';

  const rating = product.rating !== undefined && product.rating !== null ? Number(product.rating) : 0;
  const reviewCount =
    product.reviewCount !== undefined
      ? product.reviewCount
      : Array.isArray(product.reviews)
        ? product.reviews.length
        : 0;

  return {
    id: product._id,
    name: product.title,
    category: product.category,
    collection: inferCollection(product),
    img,
    price: product.price,
    originalPrice: product.discount
      ? Math.round(product.price / (1 - product.discount / 100))
      : product.price + 500,
    description: product.description,
    badge: product.badge || '',
    rating,
    reviewCount,
    stock: product.stock ?? 10,
    _raw: product,
  };
};

export const buildProductFormData = (fields, imageFile) => {
  const formData = new FormData();
  formData.append('title', fields.title);
  formData.append('category', fields.category);
  formData.append('collection', fields.collection || '');
  formData.append('price', fields.price);
  formData.append('description', fields.description);
  formData.append('subTitle', fields.subTitle || fields.title);
  formData.append('brand', fields.brand || 'Shopique');
  formData.append('badge', fields.badge || '');
  formData.append('rating', fields.rating ?? 0);
  formData.append('stock', fields.stock ?? 10);
  if (fields.imageUrl?.trim()) {
    formData.append('imageUrl', fields.imageUrl.trim());
  }
  if (imageFile) formData.append('image', imageFile);
  return formData;
};
