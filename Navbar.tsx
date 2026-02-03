import React, { useState, useEffect } from 'react';
import { CONTACT_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 top-0 left-0 py-4 px-6 md:px-12 transition-all duration-300 ${scrolled ? 'backdrop-blur-md bg-black/50 border-b border-white/5' : ''}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* Replaced Image Logo with Glowing Text */}
          <div className="text-2xl font-black font-tajawal tracking-tighter text-gold-gradient cursor-pointer">
            Yassine Ha
          </div>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-semibold text-gray-300">
          <a href="#home" className="hover:text-brand-gold transition-colors">الرئيسية</a>
          <a href="#portfolio" className="hover:text-brand-gold transition-colors">أعمالنا</a>
          <a href="#pricing" className="hover:text-brand-gold transition-colors">الباقات</a>
          <a href="#contact" className="hover:text-brand-gold transition-colors">تواصل</a>
        </div>
        <a 
          href={CONTACT_INFO.WHATSAPP_LINK} 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-5 py-2 border border-brand-gold text-brand-gold rounded-full hover:bg-brand-gold hover:text-black transition-all duration-300 font-bold text-xs uppercase"
        >
          تواصل الآن
        </a>
      </div>
    </nav>
  );
};

export default Navbar;