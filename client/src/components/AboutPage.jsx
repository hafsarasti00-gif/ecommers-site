import React from 'react';
import { Heart, Sparkles, Truck, Shield, Users, Award, ArrowLeft } from 'lucide-react';

const AboutPage = ({ navigateTo }) => {
  const values = [
    {
      icon: Sparkles,
      title: 'Curated Style',
      text: 'Every piece in our collection is handpicked to blend timeless elegance with modern trends, so you always step out feeling confident.',
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      text: 'We ship across Pakistan with reliable partners. Orders above Rs. 2,500 enjoy free delivery straight to your doorstep.',
    },
    {
      icon: Shield,
      title: 'Secure Shopping',
      text: 'Your payments and personal details are protected. Shop with peace of mind using cash on delivery or secure digital options.',
    },
    {
      icon: Heart,
      title: 'Customer First',
      text: 'Our support team is here around the clock. Easy returns, honest sizing guides, and real people who care about your experience.',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Happy Customers' },
    { value: '500+', label: 'Products' },
    { value: '50+', label: 'Cities Served' },
    { value: '4.8', label: 'Average Rating' },
  ];

  return (
    <div className="bg-[#faf9f7]">
      <section className="relative bg-primary text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441984904996-e0b495020cde?w=1600')" }}
        />
        <div className="relative container mx-auto px-6 md:px-12 py-16 md:py-28 max-w-6xl">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 text-white/70 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </button>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c41e3a] mb-4">About Shopique</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight max-w-3xl leading-tight">
            Where fashion meets everyday comfort
          </h1>
          <p className="mt-6 text-white/75 text-base md:text-lg max-w-2xl leading-relaxed">
            Shopique is your destination for premium clothing, footwear, and accessories for the whole family.
            Born from a passion for quality fabrics and honest prices, we bring runway-inspired looks to wardrobes
            across Pakistan — without the luxury markup.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-6 md:px-12 py-16 md:py-24 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-[#999] uppercase mb-3">Our Story</p>
            <h2 className="text-3xl md:text-4xl font-light text-[#1a1a1a] mb-6">
              Crafted for real life, styled for you
            </h2>
            <p className="text-[#555] leading-relaxed mb-4">
              What started as a small boutique in Karachi has grown into a beloved online store trusted by
              thousands. We believe great style should not be complicated — it should feel natural, breathable,
              and true to who you are.
            </p>
            <p className="text-[#555] leading-relaxed mb-4">
              From crisp men&apos;s shirts and flowing women&apos;s dresses to playful kids&apos; wear and
              statement jewellery, every category is thoughtfully stocked. We work directly with skilled
              manufacturers to keep quality high and prices fair.
            </p>
            <p className="text-[#555] leading-relaxed">
              Whether you are dressing for work, a wedding, or a relaxed weekend, Shopique is here to help you
              look polished without overthinking your outfit.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500"
              alt="Fashion"
              className="w-full aspect-[3/4] object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500"
              alt="Style"
              className="w-full aspect-[3/4] object-cover mt-8"
            />
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-[#e8e4df]">
        <div className="container mx-auto px-6 md:px-12 py-12 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-light text-[#1a1a1a]">{stat.value}</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#999] mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 md:px-12 py-16 md:py-24 max-w-6xl">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[10px] tracking-[0.25em] text-[#999] uppercase mb-3">Why Shopique</p>
          <h2 className="text-3xl md:text-4xl font-light text-[#1a1a1a]">What we stand for</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {values.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-white border border-[#e8e4df] p-6 md:p-8 hover:border-[#1a1a1a] transition-colors group"
            >
              <div className="w-12 h-12 border border-[#e8e4df] flex items-center justify-center mb-5 group-hover:bg-[#1a1a1a] group-hover:border-[#1a1a1a] transition-colors">
                <Icon className="h-5 w-5 text-[#1a1a1a] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-medium text-[#1a1a1a] mb-2">{title}</h3>
              <p className="text-sm text-[#666] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-6 md:px-12 py-16 md:py-20 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl">
              <Users className="h-8 w-8 text-[#c41e3a] mb-4" />
              <h2 className="text-2xl md:text-3xl font-light mb-4">Our mission</h2>
              <p className="text-white/70 leading-relaxed">
                To make premium fashion accessible to everyone in Pakistan — through honest pricing, inclusive
                sizing, and a shopping experience that feels personal, not transactional.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Award className="h-12 w-12 text-[#e8b84b] flex-shrink-0" />
              <p className="text-sm text-white/60 max-w-xs">
                Trusted by families, students, and professionals who want quality they can feel and style they can own.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 md:px-12 py-16 md:py-20 max-w-6xl text-center">
        <h2 className="text-2xl md:text-3xl font-light text-[#1a1a1a] mb-4">Ready to explore?</h2>
        <p className="text-[#888] mb-8 max-w-md mx-auto">
          Browse our latest collections and find something that speaks to your style.
        </p>
        <button
          onClick={() => navigateTo('home')}
          className="bg-[#1a1a1a] text-white px-10 py-3 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#c41e3a] transition-colors"
        >
          Shop Now
        </button>
      </section>
    </div>
  );
};

export default AboutPage;
