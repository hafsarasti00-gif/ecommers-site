import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard, 
  Shield, 
  Truck,
  Clock,
  Heart,
  ChevronRight
} from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = ({ navigateTo }) => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { name: "Men's Collection", action: () => navigateTo('home', { category: 'Men Dress' }) },
      { name: "Women's Collection", action: () => navigateTo('home', { category: 'Women Dress' }) },
      { name: "Kids Collection", action: () => navigateTo('home', { category: 'Kids' }) },
      { name: "Shoes", action: () => navigateTo('home', { category: 'Shoes' }) },
      { name: "Jewellery", action: () => navigateTo('home', { category: 'Jewellery' }) },
      { name: "Makeup", action: () => navigateTo('home', { category: 'Makeup' }) },
    ],
    support: [
      { name: "Contact Us", action: () => window.location.href = "mailto:support@Shopique.com" },
      { name: "FAQs", action: () => console.log("FAQs") },
      { name: "Shipping Info", action: () => console.log("Shipping Info") },
      { name: "Returns Policy", action: () => console.log("Returns Policy") },
      { name: "Size Guide", action: () => console.log("Size Guide") },
      { name: "Track Order", action: () => console.log("Track Order") },
    ],
    company: [
      { name: "About Us", action: () => navigateTo('about') },
      { name: "Blog", action: () => navigateTo('blog', { immediate: true }) },
      { name: "Careers", action: () => console.log("Careers") },
      { name: "Privacy Policy", action: () => console.log("Privacy Policy") },
      { name: "Terms & Conditions", action: () => console.log("Terms") },
    ]
  };

  const socialLinks = [
    { icon: FaFacebook, href: "https://facebook.com", color: "hover:text-[#1877f2]" },
    { icon: FaInstagram, href: "https://instagram.com", color: "hover:text-[#e4405f]" },
    { icon: FaTwitter, href: "https://twitter.com", color: "hover:text-[#1da1f2]" },
    { icon: FaYoutube, href: "https://youtube.com", color: "hover:text-[#ff0000]" },
  ];

  const paymentMethods = [
    { icon: CreditCard, name: "Credit Card" },
    { icon: Shield, name: "EasyPaisa" },
    { icon: Truck, name: "COD" },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h2 
              onClick={() => navigateTo('home', { category: 'All' })}
              className="text-2xl font-light tracking-tight cursor-pointer hover:text-[#c41e3a] transition-colors inline-block"
            >
                S<span className="font-semibold">hopique</span>
            </h2>
            <p className="text-gray-400 text-sm mt-4 leading-relaxed">
              Premium quality clothing for men, women, and kids. 
              Experience the perfect blend of comfort, style, and affordability 
              with Ascent Garments.
            </p>
            
            {/* Contact Info */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>123 Fashion Street, Karachi, Pakistan</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>support@Shopique.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Clock className="h-4 w-4 flex-shrink-0" />
                <span>24/7 Customer Support</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 border border-gray-600 flex items-center justify-center transition-all duration-300 hover:border-transparent ${social.color} hover:bg-white group`}
                  >
                    <social.icon className="h-4 w-4 transition-colors group-hover:text-[#1a1a1a]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Shop</h3>
            <ul className="space-y-2">
              {footerLinks.shop.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={link.action}
                    className="text-gray-400 text-sm hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={link.action}
                    className="text-gray-400 text-sm hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={link.action}
                    className="text-gray-400 text-sm hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">
                Subscribe to Newsletter
              </h3>
              <p className="text-gray-400 text-sm">
                Get 10% off on your first order. Subscribe for exclusive offers and updates.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 text-white text-sm focus:outline-none focus:border-[#c41e3a] transition-colors"
              />
              <button className="px-6 py-3 bg-white text-[#1a1a1a] text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#c41e3a] hover:text-white transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Secure Payments:</span>
              <div className="flex gap-3">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="flex items-center gap-2 text-gray-400 text-sm">
                    <method.icon className="h-4 w-4" />
                    <span>{method.name}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>© {currentYear} Shopique</span>
              <span>•</span>
              <span>All Rights Reserved</span>
              <span>•</span>
              <Heart className="h-3 w-3 text-[#c41e3a]" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black/50 py-4">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
            <p>©2026 Shopique All rights reserved.</p>
            <div className="flex gap-4">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
              <button className="hover:text-white transition-colors">Returns & Exchanges</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;