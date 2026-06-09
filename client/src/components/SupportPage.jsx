import React from 'react';
import { Headphones, MessageCircle, Mail, Phone, ArrowLeft } from 'lucide-react';

const SupportPage = ({ setPage }) => {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 md:px-12 py-12">
        <button 
          onClick={() => setPage('home')}
          className="flex items-center gap-2 text-[#1a1a1a] mb-8 hover:text-[#c41e3a] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="w-20 h-20 border border-[#1a1a1a] flex items-center justify-center mx-auto mb-4">
              <Headphones className="h-8 w-8 text-[#1a1a1a]" />
            </div>
            <h1 className="text-3xl md:text-4xl font-light text-[#1a1a1a] mb-3">
              24/7 Customer Support
            </h1>
            <div className="w-20 h-px bg-[#c41e3a] mx-auto"></div>
          </div>

          <div className="space-y-6">
            <div className="border border-[#e8e4df] p-6">
              <h2 className="text-lg font-semibold mb-3">Contact Methods</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-[#faf9f7]">
                  <MessageCircle className="h-5 w-5 text-[#25D366]" />
                  <div>
                    <p className="font-semibold">WhatsApp Support</p>
                    <p className="text-sm text-[#888]">+92 300 1234567</p>
                  </div>
                  <a href="https://wa.me/923001234567" target="_blank" className="ml-auto text-xs bg-[#25D366] text-white px-3 py-1">Chat Now</a>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-[#faf9f7]">
                  <Mail className="h-5 w-5 text-[#1a1a1a]" />
                  <div>
                    <p className="font-semibold">Email Support</p>
                    <p className="text-sm text-[#888]">support@Shopique.com</p>
                  </div>
                  <a href="mailto:support@Shopique.com" className="ml-auto text-xs bg-[#1a1a1a] text-white px-3 py-1">Send Email</a>
                </div>

                <div className="flex items-center gap-3 p-3 bg-[#faf9f7]">
                  <Phone className="h-5 w-5 text-[#1a1a1a]" />
                  <div>
                    <p className="font-semibold">Phone Support</p>
                    <p className="text-sm text-[#888]">(021) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#faf9f7] p-6 border border-[#e8e4df]">
              <h2 className="text-lg font-semibold mb-3">Support Hours</h2>
              <ul className="space-y-2 text-[#555]">
                <li>✓ Monday - Friday: 9:00 AM - 9:00 PM</li>
                <li>✓ Saturday - Sunday: 10:00 AM - 6:00 PM</li>
                <li>✓ 24/7 support via WhatsApp & Email</li>
                <li>✓ Average response time: 2 hours</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;