import React, { useState } from 'react';
import { Truck, Shield, Headphones, Users, TrendingUp, Award, X } from 'lucide-react';

const FeaturesSection = () => {
  const [activeFeature, setActiveFeature] = useState(null);

  const features = [
    { 
      icon: Truck, 
      title: "Free Shipping", 
      desc: "Free shipping on orders over Rs. 2,500 nationwide",
      detailedInfo: {
        title: "Free Shipping Policy",
        content: [
          "• Free shipping on all orders above Rs. 2,500",
          "• Delivery time: 3-5 business days",
          "• Tracking number provided via SMS/Email",
          "• Cash on Delivery available nationwide",
          "• Free returns within 7 days"
        ]
      }
    },
    { 
      icon: Shield, 
      title: "Secure Payment", 
      desc: "100% secure with SSL encryption & COD available",
      detailedInfo: {
        title: "Secure Payment Options",
        content: [
          "• 100% SSL encrypted transactions",
          "• Cash on Delivery (COD) available",
          "• Credit/Debit Card payments accepted",
          "• EasyPaisa & JazzCash supported",
          "• Bank Transfer option available",
          "• Your payment info is completely secure"
        ]
      }
    },
    { 
      icon: Headphones, 
      title: "24/7 Support", 
      desc: "Customer support via WhatsApp & Email anytime",
      detailedInfo: {
        title: "24/7 Customer Support",
        content: [
          "• WhatsApp Support: +92 300 1234567",
          "• Email: support@Shopique.com",
          "• Response time: Within 2 hours",
          "• Live chat available on website",
          "• Support for orders, returns, and inquiries",
          "• Dedicated support team available 24/7"
        ]
      }
    },
  ];

  const stats = [
    { icon: Users, value: "50K+", label: "Happy Customers" },
    { icon: TrendingUp, value: "5K+", label: "Products" },
    { icon: Award, value: "4.9★", label: "Avg Rating" },
    { icon: Truck, value: "24H", label: "Fast Delivery" },
  ];

  const DetailModal = ({ feature, onClose }) => {
    if (!feature) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="bg-white max-w-md w-full max-h-[80vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-[#e8e4df] p-6 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-[#1a1a1a] flex items-center justify-center">
                <feature.icon className="h-5 w-5 text-[#1a1a1a]" />
              </div>
              <h2 className="text-xl font-light text-[#1a1a1a]">{feature.detailedInfo.title}</h2>
            </div>
            <button 
              onClick={onClose}
              className="text-[#1a1a1a] hover:text-[#c41e3a] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <div className="p-6">
            <div className="space-y-3">
              {feature.detailedInfo.content.map((item, index) => (
                <p key={index} className="text-sm text-[#555] leading-relaxed">
                  {item}
                </p>
              ))}
            </div>
            
            {feature.title === "24/7 Support" && (
              <div className="mt-6 pt-6 border-t border-[#e8e4df]">
                <h3 className="text-sm font-semibold text-[#1a1a1a] mb-3">Contact Us Now:</h3>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white px-4 py-3 text-sm font-semibold hover:bg-[#128C7E] transition-colors"
                  >
                    WhatsApp Now
                  </a>
                  <a
                    href="mailto:support@Shopique.com"
                    className="flex items-center justify-center gap-2 w-full bg-[#1a1a1a] text-white px-4 py-3 text-sm font-semibold hover:bg-[#c41e3a] transition-colors"
                  >
                    Email Support
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <section className="border-y border-[#e8e4df] bg-[#faf9f7]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#e8e4df]">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="py-5 text-center">
                <Icon className="h-5 w-5 mx-auto mb-2 text-[#1a1a1a]" />
                <p className="text-xl md:text-2xl font-bold text-[#1a1a1a] tracking-tight">
                  {value}
                </p>
                <p className="text-[10px] tracking-[0.15em] text-[#888] uppercase mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <p className="text-[10px] tracking-[0.25em] text-[#999] uppercase mb-2">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl font-light text-[#1a1a1a] tracking-tight">
              Our Services
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <button
                key={feature.title}
                onClick={() => setActiveFeature(feature)}
                className="group text-left w-full cursor-pointer transition-all duration-300 hover:translate-y-[-4px]"
              >
                <div className="flex items-start gap-5 p-6 border border-[#e8e4df] hover:border-[#1a1a1a] transition-all duration-300 hover:shadow-lg bg-white">
                  <div className="flex-shrink-0 w-12 h-12 border border-[#1a1a1a] flex items-center justify-center group-hover:bg-[#1a1a1a] transition-colors duration-300">
                    <feature.icon className="h-5 w-5 text-[#1a1a1a] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-[#1a1a1a] tracking-wide uppercase mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#888] leading-relaxed">
                      {feature.desc}
                    </p>
                    <span className="inline-block mt-3 text-xs font-semibold text-[#1a1a1a] group-hover:text-[#c41e3a] transition-colors">
                      Learn More →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <DetailModal feature={activeFeature} onClose={() => setActiveFeature(null)} />
    </>
  );
};

export default FeaturesSection;