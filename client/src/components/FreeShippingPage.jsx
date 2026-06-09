import React from 'react';
import { Truck, ArrowLeft } from 'lucide-react';

const FreeShippingPage = ({ setPage }) => {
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
              <Truck className="h-8 w-8 text-[#1a1a1a]" />
            </div>
            <h1 className="text-3xl md:text-4xl font-light text-[#1a1a1a] mb-3">
              Free Shipping Policy
            </h1>
            <div className="w-20 h-px bg-[#c41e3a] mx-auto"></div>
          </div>

          <div className="space-y-6">
            <div className="border border-[#e8e4df] p-6">
              <h2 className="text-lg font-semibold mb-3">Shipping Details</h2>
              <ul className="space-y-3 text-[#555]">
                <li>✓ Free shipping on all orders above Rs. 2,500</li>
                <li>✓ Delivery time: 3-5 business days</li>
                <li>✓ Tracking number provided via SMS/Email</li>
                <li>✓ Cash on Delivery available nationwide</li>
                <li>✓ Free returns within 7 days</li>
                <li>✓ Same-day dispatch for orders before 2 PM</li>
              </ul>
            </div>

            <div className="bg-[#faf9f7] p-6 border border-[#e8e4df]">
              <h2 className="text-lg font-semibold mb-3">Shipping Areas</h2>
              <p className="text-[#555] mb-3">
                We deliver to all major cities across Pakistan including:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-[#555]">
                <span>• Karachi</span>
                <span>• Lahore</span>
                <span>• Islamabad</span>
                <span>• Rawalpindi</span>
                <span>• Faisalabad</span>
                <span>• Multan</span>
                <span>• Peshawar</span>
                <span>• Quetta</span>
                <span>• And more...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreeShippingPage;