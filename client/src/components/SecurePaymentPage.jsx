import React from 'react';
import { Shield, ArrowLeft } from 'lucide-react';

const SecurePaymentPage = ({ setPage }) => {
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
              <Shield className="h-8 w-8 text-[#1a1a1a]" />
            </div>
            <h1 className="text-3xl md:text-4xl font-light text-[#1a1a1a] mb-3">
              Secure Payment Options
            </h1>
            <div className="w-20 h-px bg-[#c41e3a] mx-auto"></div>
          </div>

          <div className="space-y-6">
            <div className="border border-[#e8e4df] p-6">
              <h2 className="text-lg font-semibold mb-3">Payment Methods</h2>
              <ul className="space-y-3 text-[#555]">
                <li>✓ 100% SSL encrypted transactions</li>
                <li>✓ Cash on Delivery (COD) available</li>
                <li>✓ Credit/Debit Card payments accepted</li>
                <li>✓ EasyPaisa & JazzCash supported</li>
                <li>✓ Bank Transfer option available</li>
                <li>✓ Your payment info is completely secure</li>
              </ul>
            </div>

            <div className="bg-[#faf9f7] p-6 border border-[#e8e4df]">
              <h2 className="text-lg font-semibold mb-3">Security Features</h2>
              <ul className="space-y-3 text-[#555]">
                <li>✓ PCI DSS Compliant</li>
                <li>✓ 3D Secure authentication</li>
                <li>✓ No storage of card details</li>
                <li>✓ Real-time fraud detection</li>
                <li>✓ Money-back guarantee</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurePaymentPage;