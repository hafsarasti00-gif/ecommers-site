import React, { useState, useEffect, useMemo } from 'react';
import ProductCard from './ProductCard';

const PAGE_SIZE = 12;
const PAGINATION_COLOR = '#FF4757';

const ProductGrid = ({
  products,
  loading,
  selectedCategory,
  onRefresh,
  isFromDb,
  onLocalDelete,
  onLocalUpdate,
  isAuthenticated,
  onRequireLogin,
  onShowToast,
}) => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pageProducts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return products.slice(start, start + PAGE_SIZE);
  }, [products, page]);

  const initialLoad = loading && products.length === 0;

  if (initialLoad) {
    return (
      <p className="text-center text-[var(--text-light)] py-12 text-sm md:text-base animate-pulse font-body">
        Loading products...
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <p className="text-center text-[var(--text-light)] py-12 text-sm md:text-base font-body">
        No products in {selectedCategory === 'All' ? 'our store' : selectedCategory} yet.
      </p>
    );
  }

  const btnBase =
    'px-5 py-2.5 rounded-full text-sm font-semibold font-heading transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed min-h-[44px]';

  return (
    <div className="relative">
      {loading && (
        <div className="absolute top-0 right-0 z-10 text-xs text-primary font-body bg-white/90 px-3 py-1 rounded-full border border-[var(--border-soft)]">
          Refreshing…
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {pageProducts.map((product) => (
          <ProductCard
            key={String(product.id)}
            product={product}
            onRefresh={onRefresh}
            isFromDb={isFromDb}
            onLocalDelete={onLocalDelete}
            onLocalUpdate={onLocalUpdate}
            isAuthenticated={isAuthenticated}
            onRequireLogin={onRequireLogin}
            onShowToast={onShowToast}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className={btnBase}
            style={{
              backgroundColor: page <= 1 ? '#f0f0f0' : PAGINATION_COLOR,
              color: page <= 1 ? '#999' : '#fff',
            }}
          >
            Previous
          </button>
          <span className="text-sm font-body text-[var(--text-dark)]">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className={btnBase}
            style={{
              backgroundColor: page >= totalPages ? '#f0f0f0' : PAGINATION_COLOR,
              color: page >= totalPages ? '#999' : '#fff',
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
