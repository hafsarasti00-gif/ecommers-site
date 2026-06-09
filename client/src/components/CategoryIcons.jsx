import React from 'react';
import { SHOP_CATEGORIES } from '../utils/categoryFilters';

const CategoryIcons = ({ selectedCategory, onSelect, navigateTo }) => {
  return (
    <section className="shop-container py-10 md:py-12">
      <div className="text-center mb-8">
        <h2 className="section-title">Category</h2>
      </div>
      <div className="flex flex-wrap justify-center gap-4 md:gap-8">
        {SHOP_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelect(cat.id)}
              className={`flex flex-col items-center gap-2 min-w-[72px] transition-all duration-250 ${
                active ? 'scale-105' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <span
                className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-2xl transition-colors duration-250 ${
                  active
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-[var(--primary-soft)] text-[var(--text-dark)]'
                }`}
              >
                {cat.icon}
              </span>
              <span
                className={`text-xs md:text-sm font-medium font-body ${
                  active ? 'text-primary' : 'text-[var(--text-light)]'
                }`}
              >
                {cat.label}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => navigateTo?.('create', { immediate: true })}
          className="flex flex-col items-center gap-2 min-w-[72px] transition-all duration-250 opacity-80 hover:opacity-100 hover:scale-105"
        >
          <span className="w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-xl bg-emerald-50 border-2 border-dashed border-emerald-300 text-emerald-600 hover:bg-emerald-100 hover:border-emerald-450 transition-colors">
            ➕
          </span>
          <span className="text-xs md:text-sm font-semibold font-body text-emerald-600">
            Add Item
          </span>
        </button>
      </div>
    </section>
  );
};

export default CategoryIcons;
