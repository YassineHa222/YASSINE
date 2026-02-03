import React from 'react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section className="py-24 bg-black text-center" id="contact">
      <h2 className="text-2xl text-gray-500 mb-8">اتصل بنا مباشرة عبر الرقم</h2>
      <div className="inline-block p-1 rounded-full bg-gradient-to-r from-brand-gold to-white">
        <div className="bg-black px-12 py-6 rounded-full">
          <h1 dir="ltr" className="text-4xl md:text-7xl font-mono font-bold text-white tracking-tighter">
            {CONTACT_INFO.PHONE_DISPLAY}
          </h1>
        </div>
      </div>
    </section>
  );
};

export default Contact;