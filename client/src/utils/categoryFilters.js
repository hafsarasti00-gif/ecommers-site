export const SHOP_CATEGORIES = [
  { id: 'All', label: 'All', icon: '✦' },
  { id: 'Dresses', label: 'Dresses', icon: '👗' },
  { id: 'T-shirts', label: 'T-shirts', icon: '👕' },
  { id: 'Denim', label: 'Denim', icon: '🧥' },
  { id: 'Jackets', label: 'Jackets', icon: '🧥' },
  { id: 'Coats', label: 'Coats', icon: '🧣' },
  { id: 'Shoes', label: 'Shoes', icon: '👟' },
  { id: 'Clothes', label: 'Clothes', icon: '👔' },
];

export const COLLECTIONS = [
  "Women's Fashion",
  "Men's Fashion",
  "Kids' Fashion",
  "Unisex",
];

export const PRODUCT_CATEGORIES = [
  'Dresses',
  'T-shirts',
  'Denim',
  'Jackets',
  'Coats',
  'Shoes',
  'Clothes',
  'Accessories',
];

const COLLECTION_IDS = {
  "Women's Fashion": "Women's Fashion",
  "Men's Fashion": "Men's Fashion",
  "Kids' Fashion": "Kids' Fashion",
  "Women Gallery": "Women's Fashion",
  "Children Fashion": "Kids' Fashion",
  "Men Dress": "Men's Fashion",
  "Women Dress": "Women's Fashion",
  Kids: "Kids' Fashion",
};

const CATEGORY_RULES = {
  Dresses: (p) => p.category === 'Dresses' || p.category === 'Women Dress' || p.category === 'Men Dress',
  'T-shirts': (p) => p.category === 'T-shirts' || p.category === 'Men Dress' || p.category === 'Kids',
  Denim: (p) => p.category === 'Denim',
  Jackets: (p) => p.category === 'Jackets' || p.name?.toLowerCase().includes('jacket'),
  Coats: (p) => p.category === 'Coats',
  Shoes: (p) => p.category === 'Shoes',
  Clothes: (p) => p.category === 'Clothes',
  Accessories: (p) => p.category === 'Accessories' || p.category === 'Jewellery' || p.category === 'Makeup',
  'Men Dress': (p) => p.collection === "Men's Fashion" || p.category === 'Men Dress',
  'Women Dress': (p) => p.collection === "Women's Fashion" || p.category === 'Women Dress',
  Kids: (p) => p.collection === "Kids' Fashion" || p.category === 'Kids',
};

export const filterProductsByCategory = (products, filterKey) => {
  if (!filterKey || filterKey === 'All') return products;

  const collectionName = COLLECTION_IDS[filterKey];
  if (collectionName) {
    return products.filter(
      (p) => p.collection === collectionName || COLLECTION_IDS[p.category] === collectionName
    );
  }

  const rule = CATEGORY_RULES[filterKey];
  if (rule) return products.filter(rule);
  return products.filter((p) => p.category === filterKey);
};
