import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { SHOP_CATEGORIES } from '../utils/categoryFilters';

const HERO_IMAGES = [
  '/resort_summer_dress.png',    // Resort pool & sun-drenched classy fashion (Matches Image 2)
  '/terracotta_summer_vibe.png',  // "Find Your Summer Vibe" terracotta & sunglasses look (Matches Image 3)
  '/street_casual_chic.png',      // "Casual Chic" linen shirt, straw bag, street look (Matches Image 4)
  '/hibiscus_floral_dress.png',   // Elegant purple slub cotton dress with big red hibiscus flowers (Matches Image 5)
];

const FashionHero = ({ navigateTo, onShopNow, onSignUp }) => {
  const [heroCategory, setHeroCategory] = useState('All');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const handleShopNow = () => {
    if (onShopNow) {
      onShopNow(heroCategory);
      return;
    }
    navigateTo('shop', { category: heroCategory, immediate: true });
    setTimeout(() => {
      document.getElementById('shop-collection')?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  return (
    <section className="shop-container py-6 md:py-10">
      <div className="bg-primary rounded-3xl overflow-hidden shadow-lg">
        <div className="grid lg:grid-cols-2 gap-8 items-center p-8 md:p-12 lg:p-14">
          <div className="text-white">
            <span className="inline-block text-xs md:text-sm font-medium bg-white/20 backdrop-blur px-4 py-1.5 rounded-full mb-5">
              Exclusive Offer — 20% off This Week
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-bold leading-tight mb-4">
              Stylish Fashion Clothes
            </h1>
            <p className="text-white/90 text-sm md:text-base max-w-md mb-8 font-body">
              Made from soft, durable, premium quality materials. Discover Shopique&apos;s latest
              premium fashion collection.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <select
                value={heroCategory}
                onChange={(e) => setHeroCategory(e.target.value)}
                className="rounded-full px-5 py-3 text-sm text-[var(--text-dark)] bg-white border-0 focus:outline-none focus:ring-2 focus:ring-white/50 font-body min-w-[160px]"
              >
                {SHOP_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label === 'All' ? 'Select Category' : c.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleShopNow}
                className="rounded-full px-8 py-3 bg-white text-primary font-heading font-semibold text-sm hover:bg-[var(--primary-soft)] transition-colors duration-250"
              >
                Shop Now
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex -space-x-2">
                {[
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-9 h-9 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-medium">Our Happy Customers</p>
                <div className="flex items-center gap-1 mt-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                  ))}
                  <span className="text-xs text-white/90 ml-1">4.9 (2k+)</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onSignUp}
              className="text-sm text-white/95 hover:text-white underline-offset-2 hover:underline font-body"
            >
              Not Yet Member? → Sign Up Now
            </button>
          </div>

          <div className="relative flex justify-center lg:justify-end min-h-[320px] md:min-h-[420px] lg:min-h-[480px]">
            <div
              className="absolute w-[72%] max-w-[340px] aspect-square rounded-full bg-[var(--primary)] opacity-40 blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              aria-hidden
            />
            <div className="hero-image-wrap relative z-10 w-full max-w-md min-h-[320px] md:min-h-[420px] lg:min-h-[480px] rounded-[24px] overflow-hidden shadow-2xl bg-white/10">
              {HERO_IMAGES.map((imgUrl, index) => {
                const isActive = index === currentImageIndex;
                return (
                  <img
                    key={imgUrl}
                    src={imgUrl}
                    alt={`Fashion model ${index + 1}`}
                    className={`hero-image absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-1000 ease-in-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FashionHero;
