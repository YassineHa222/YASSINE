import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark py-12 border-t border-white/5 text-center text-gray-500">
      <div className="text-3xl font-black font-tajawal tracking-tighter text-gold-gradient mb-6 inline-block">
        Yassine Ha
      </div>
      <p>© 2025 <span className="text-brand-gold font-bold">Yassine Ha</span>. جميع الحقوق محفوظة.</p>
    </footer>
  );
};

export default Footer;