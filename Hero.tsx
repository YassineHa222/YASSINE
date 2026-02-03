import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTACT_INFO, PRICING_PLANS } from '../constants';
import { ChevronLeft } from 'lucide-react';

const Hero: React.FC = () => {
  const [showQuickPlans, setShowQuickPlans] = useState(false);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 overflow-visible">
      <div className="container mx-auto px-6 text-center z-10 relative">
        
        {/* Main Title Replaced with Glowing Text */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
           <h1 className="text-7xl md:text-9xl font-black font-tajawal tracking-tighter text-gold-gradient py-4">
            Yassine Ha
           </h1>
        </motion.div>

        {/* Secondary Heading */}
        <motion.h2 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
        >
          نصمم لك <span className="text-brand-gold">الهوية التي تستحق</span>
        </motion.h2>
        
        {/* Subtitle */}
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-gray-400 text-lg md:text-2xl max-w-2xl mx-auto mb-10 font-light"
        >
          حوّل مشروعك إلى علامة تجارية احترافية. نجمع بين الفن والدقة التقنية.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center relative"
        >
          {/* Main Action Button with Popup Logic */}
          <div className="relative">
            <button 
              onClick={() => setShowQuickPlans(!showQuickPlans)}
              className={`px-10 py-4 font-bold rounded-full shadow-lg transition-all duration-300 text-lg flex items-center gap-2 z-20 relative ${showQuickPlans ? 'bg-white text-black' : 'bg-brand-gold text-black hover:shadow-brand-gold/40'}`}
            >
              <span>اختر باقتك الآن</span>
              <motion.span animate={{ rotate: showQuickPlans ? -90 : 0 }}>
                <ChevronLeft size={20} />
              </motion.span>
            </button>

            {/* Quick Plans Popup */}
            <AnimatePresence>
              {showQuickPlans && (
                <div className="absolute bottom-full mb-4 md:bottom-auto md:top-0 md:right-full md:mr-6 w-full md:w-auto flex flex-col md:flex-row-reverse gap-3 items-center justify-center min-w-[300px] md:min-w-[500px] z-10">
                  {PRICING_PLANS.map((plan, index) => {
                    const Icon = plan.icon;
                    return (
                      <motion.a
                        key={index}
                        href={plan.ctaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: 50, rotate: -10, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.8 }}
                        transition={{ 
                          type: "spring", 
                          stiffness: 300, 
                          damping: 20, 
                          delay: index * 0.1 
                        }}
                        className="glass-card p-4 rounded-xl flex items-center gap-4 cursor-pointer hover:bg-brand-gold/10 border border-brand-gold/30 text-right w-full md:w-64 group"
                      >
                        <div className="bg-brand-gold/20 p-2 rounded-full text-brand-gold group-hover:bg-brand-gold group-hover:text-black transition-colors">
                          <Icon size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-white text-sm">{plan.title}</h4>
                          <span className="text-brand-gold font-bold text-lg">{plan.price} {plan.currency}</span>
                        </div>
                        <div className="mr-auto opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all">
                            <ChevronLeft className="text-white" size={16} />
                        </div>
                      </motion.a>
                    )
                  })}
                </div>
              )}
            </AnimatePresence>
          </div>
          
          <a 
             href={CONTACT_INFO.WHATSAPP_LINK}
             target="_blank" 
             rel="noopener noreferrer"
             className="flex items-center gap-3 px-6 py-4 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all cursor-pointer"
          >
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span dir="ltr" className="text-xl font-mono text-white tracking-widest">{CONTACT_INFO.PHONE_DISPLAY}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;