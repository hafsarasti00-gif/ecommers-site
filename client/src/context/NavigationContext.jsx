import React, { createContext, useContext, useState, useCallback } from 'react';

const NavigationContext = createContext(null);

const PAGE_LABELS = {
  home: 'Opening collection',
  shop: 'Loading shop',
  deals: 'Loading deals',
  about: 'Loading about',
  blog: 'Loading blog',
  contact: 'Loading contact',
  create: 'Preparing form',
  cart: 'Loading cart',
  login: 'Loading',
  register: 'Loading',
};

export const NavigationProvider = ({ children }) => {
  const [page, setPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [pageLoading, setPageLoading] = useState(false);
  const [loaderLabel, setLoaderLabel] = useState('Loading');

  const navigateTo = useCallback((targetPage, options = {}) => {
    const { category, immediate = false } = options;

    if (
      targetPage === page &&
      category !== undefined &&
      category === selectedCategory
    ) {
      return;
    }

    const label =
      targetPage === 'home' && category && category !== 'All'
        ? `Loading ${category}`
        : PAGE_LABELS[targetPage] || 'Loading';

    if (immediate) {
      if (category !== undefined) setSelectedCategory(category);
      setPage(targetPage);
      return;
    }

    setLoaderLabel(label);
    setPageLoading(true);

    setTimeout(() => {
      if (category !== undefined) setSelectedCategory(category);
      setPage(targetPage);
      setPageLoading(false);
    }, 900);
  }, [page, selectedCategory]);

  return (
    <NavigationContext.Provider
      value={{
        page,
        selectedCategory,
        setSelectedCategory,
        pageLoading,
        loaderLabel,
        navigateTo,
        setPageImmediate: (p, opts) => navigateTo(p, { ...opts, immediate: true }),
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNavigation must be used within NavigationProvider');
  return ctx;
};
