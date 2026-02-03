import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-black font-tajawal mb-6">
            باقات <span className="text-gold-gradient">التصميم</span>
          </h2>
        </motion.div>

        {/* Changed grid-cols-3 to center the 2 items nicely */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`glass-card rounded-3xl p-8 flex flex-col ${plan.isPopular ? 'border-brand-gold relative transform md:-translate-y-6 shadow-[0_0_30px_rgba(212,175,55,0.15)]' : ''}`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-brand-gold text-black px-6 py-1 rounded-full text-sm font-black whitespace-nowrap shadow-lg">
                    الباقة الأفضل مبيعاً 🔥
                  </div>
                )}
                
                <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-full ${plan.isPopular ? 'bg-brand-gold/20 text-brand-gold' : 'bg-gray-800 text-gray-400'}`}>
                        <Icon size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{plan.title}</h3>
                </div>

                <div className={`${plan.price === 'سعر خاص' ? 'text-3xl text-white' : 'text-5xl text-brand-gold'} font-black mb-8`}>
                  {plan.price} <span className="text-xl text-gray-400 font-medium">{plan.currency}</span>
                </div>
                
                <ul className="space-y-4 mb-8 text-gray-300 flex-grow">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                       <div className="mt-1 min-w-[1.25rem]">
                         <Check className={`w-5 h-5 ${plan.isPopular ? 'text-brand-gold' : 'text-gray-500'}`} />
                       </div>
                       <span className="leading-tight text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href={plan.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-5 text-center rounded-xl transition-all font-bold text-lg ${
                    plan.isPopular 
                      ? 'bg-brand-gold text-black hover:bg-brand-gold-light hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]' 
                      : 'border border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-black'
                  }`}
                >
                  {plan.ctaText}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;