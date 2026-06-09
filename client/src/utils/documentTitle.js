const SITE_NAME = 'Shopique';

const CATEGORY_TITLES = {
  'Men Dress': "Men's Collection",
  'Women Dress': "Women's Collection",
  Kids: 'Kids Collection',
  Shoes: 'Shoes',
  Jewellery: 'Jewellery',
  Makeup: 'Makeup',
};

const PAGE_TITLES = {
  about: 'About Us',
  cart: 'Shopping Cart',
  create: 'Add Item',
};

export function getDocumentTitle(page, selectedCategory, isAuthenticated) {
  if (!isAuthenticated) {
    return `Sign In | ${SITE_NAME}`;
  }

  if (page === 'home') {
    if (selectedCategory === 'All') {
      return SITE_NAME;
    }
    const categoryName = CATEGORY_TITLES[selectedCategory] || selectedCategory;
    return `${categoryName} | ${SITE_NAME}`;
  }

  const pageName = PAGE_TITLES[page];
  if (pageName) {
    return `${pageName} | ${SITE_NAME}`;
  }

  return SITE_NAME;
}

export function setDocumentTitle(page, selectedCategory, isAuthenticated) {
  document.title = getDocumentTitle(page, selectedCategory, isAuthenticated);
}
