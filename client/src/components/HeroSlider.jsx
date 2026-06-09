import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600",
    title: "Summer Collection 2024",
    subtitle: "Elevate Your Style",
    buttonText: "Shop Summer",
    gradient: "from-orange-400 via-pink-500 to-purple-600",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600",
    title: "Winter Essentials",
    subtitle: "Stay Warm & Stylish",
    buttonText: "Explore Denim",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=1600",
    title: "Kids Fashion",
    subtitle: "Fun & Comfortable",
    buttonText: "Shop Kids",
  },
];

const HeroSlider = ({ navigateTo }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative hidden md:block h-[75vh] md:h-[88vh] overflow-hidden">
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        ))}
      </div>

      <div className="relative z-10 h-full flex items-end pb-16 md:pb-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button
              onClick={() => navigateTo('home', { category: 'Men Dress' })}
              className="inline-flex items-center gap-2 bg-white text-[#1a1a1a] text-xs tracking-[0.2em] uppercase font-bold px-8 py-3.5 hover:bg-[#1a1a1a] hover:text-white transition-colors duration-300"
            >
              {slides[currentSlide].buttonText}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => navigateTo('home', { category: 'All' })}
              className="inline-flex items-center gap-2 border border-white text-white text-xs tracking-[0.2em] uppercase font-bold px-8 py-3.5 hover:bg-white hover:text-[#1a1a1a] transition-colors duration-300"
            >
              View All
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-[2px] transition-all duration-300 ${
              index === currentSlide ? "w-8 bg-white" : "w-4 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center border border-white/50 text-white hover:bg-white hover:text-[#1a1a1a] transition-all duration-300"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center border border-white/50 text-white hover:bg-white hover:text-[#1a1a1a] transition-all duration-300"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </section>
  );
};

export default HeroSlider;