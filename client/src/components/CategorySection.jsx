import React from 'react';
import { ArrowRight } from 'lucide-react';
import mens from '../img/mens.jpeg';
import download36 from '../img/download36.jpg';
const categories = [
  {
    name: "Men's Collection",
    description: "Classic & Modern",
    image: mens,
    items: "1,800+ Items",
    category: "Men Dress"
  },
  {
    name: "Women's Collection",
    description: "Fun & Comfortable",
    image: download36,
    items: "1,200+ Items",
    category: "Women Dress"
  },
];

const CategorySection = ({ navigateTo }) => {
  const goToCollection = (category) => {
    navigateTo('home', { category, immediate: true });
    setTimeout(() => {
      document.getElementById('shop-collection')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 150);
  };
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-[#999] uppercase mb-2">
              Explore
            </p>
            <h2 className="text-3xl md:text-4xl font-light text-[#1a1a1a] tracking-tight">
              Shop by Category
            </h2>
          </div>
          <button
            onClick={() => navigateTo('home', { category: 'All' })}
            className="hidden md:flex items-center gap-2 text-xs tracking-[0.15em] text-[#1a1a1a] uppercase font-semibold hover:text-[#c41e3a] transition-colors"
          >
            All Collections <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => goToCollection(category.category)}
              className="group relative overflow-hidden aspect-[4/3] bg-[#f5f3f0] cursor-pointer text-left w-full"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8 text-left">
                <p className="text-[10px] tracking-[0.2em] text-white/70 uppercase mb-1">
                  {category.items}
                </p>
                <h3 className="text-2xl md:text-3xl font-light text-white tracking-tight mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-white/80 mb-4">
                  {category.description}
                </p>
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.15em] text-white uppercase font-semibold border-b border-white pb-0.5 group-hover:border-[#e8b84b] group-hover:text-[#e8b84b] transition-colors">
                  Shop Now <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;