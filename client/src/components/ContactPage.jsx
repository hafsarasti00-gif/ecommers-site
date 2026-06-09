import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage = () => (
  <div className="shop-container py-16 md:py-20 animate-fadeIn">
    <div className="text-center mb-12">
      <h1 className="section-title">Contact</h1>
      <p className="text-[var(--text-light)] mt-4 font-body">We&apos;d love to hear from you.</p>
    </div>
    <div className="max-w-lg mx-auto grid gap-4">
      {[
        { icon: Mail, text: 'support@shopique.com' },
        { icon: Phone, text: '+92 300 1234567' },
        { icon: MapPin, text: 'Lahore, Pakistan' },
      ].map(({ icon: Icon, text }) => (
        <div
          key={text}
          className="flex items-center gap-4 p-5 rounded-2xl border border-[var(--border-soft)] bg-white card-shadow"
        >
          <Icon className="h-5 w-5 text-primary" />
          <span className="font-body text-[var(--text-dark)]">{text}</span>
        </div>
      ))}
    </div>
  </div>
);

export default ContactPage;
