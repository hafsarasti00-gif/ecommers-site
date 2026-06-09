import React from 'react';

const collections = [
  {
    title: 'Women Gallery',
    filterKey: "Women's Fashion",
    image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&q=80',
    bgClass: 'bg-[#FFECEC]',
    textColor: 'text-[#FF4D4D]',
    btnText: 'Click Now',
  },
  {
    title: 'Children Fashion',
    filterKey: "Kids' Fashion",
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400&q=80',
    bgClass: 'bg-[#FFF4D4]',
    textColor: 'text-[#D48C00]',
    btnText: 'Shop Now',
  },
  {
    title: "Men's Fashion",
    filterKey: "Men's Fashion",
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    bgClass: 'bg-[#E5F2FF]',
    textColor: 'text-[#0066CC]',
    btnText: 'Explore',
  },
  {
    title: "Women's Fashion",
    filterKey: "Women's Fashion",
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    bgClass: 'bg-[#F0E6DF]',
    textColor: 'text-[#7A5A43]',
    btnText: 'Shop Now',
  },
];

const PremiumCollections = ({ onCollectionClick }) => {
  return (
    <section className="shop-container py-16 md:py-20 overflow-visible">
      <div className="text-center mb-14">
        <h2 className="section-title">Premium Shades</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-6 lg:gap-8 overflow-visible">
        {collections.map((col) => (
          <button
            key={col.title}
            type="button"
            onClick={() => onCollectionClick(col.filterKey)}
            className={`group relative ${col.bgClass} rounded-full h-32 pl-8 pr-32 flex flex-col justify-center items-start text-left transition-all duration-300 hover:scale-102 shadow-sm hover:shadow-md cursor-pointer overflow-visible w-full`}
          >
            <div className="flex flex-col gap-2 max-w-full">
              <h3 className={`font-heading font-extrabold ${col.textColor} text-base md:text-lg leading-tight truncate`}>
                {col.title}
              </h3>
              <span className={`inline-flex items-center justify-center rounded-full bg-white px-4 py-1.5 text-xs font-bold ${col.textColor} shadow-sm transition-all duration-250 group-hover:bg-primary group-hover:text-white`}>
                {col.btnText}
              </span>
            </div>
            
            <div className="absolute right-4 bottom-0 w-24 h-36 overflow-visible flex items-end">
              <img
                src={col.image}
                alt={col.title}
                className="w-24 h-36 object-cover object-top rounded-2xl shadow-lg border-2 border-white absolute bottom-0 right-0 max-w-none transform translate-y-[-8px] transition-all duration-300 group-hover:scale-105 group-hover:translate-y-[-14px]"
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default PremiumCollections;
