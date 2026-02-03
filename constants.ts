import { Check, Star, Zap, Layout } from 'lucide-react';

export const ASSETS = {
  LOGO: '', // Removed as requested, replaced by text
  // Updated Portfolio Images from User Links
  PORTFOLIO_1: 'https://i.imgur.com/N7NgzxE.png',
  PORTFOLIO_2: 'https://i.imgur.com/se15gNN.png',
  PORTFOLIO_3: 'https://i.imgur.com/GlklB0x.png',
};

export const CONTACT_INFO = {
  PHONE: '+212 623 025 801',
  PHONE_DISPLAY: '+212 623 025 801',
  WHATSAPP_LINK: 'https://wa.me/212623025801',
};

export const PRICING_PLANS = [
  {
    title: 'تصميم شعار احترافي',
    price: '600',
    currency: 'درهم',
    features: [
      'تسليم سريع في نفس اليوم ⚡',
      'استلام الشعار بجودات عالية (PDF, JPG, PNG)',
      'تسليم ملفات ألوان الشعار',
      'تسليم ملفات الخطوط المستخدمة'
    ],
    ctaText: 'اطلب الباقة الآن',
    ctaLink: `${CONTACT_INFO.WHATSAPP_LINK}?text=مرحباً، أريد طلب باقة تصميم الشعار الاحترافي (600 درهم)`,
    isPopular: false,
    icon: Zap
  },
  {
    title: 'شعار + صفحة هبوط',
    price: '1000',
    currency: 'درهم',
    features: [
      'تصميم شعار احترافي (كل مميزات الباقة الأولى)',
      'تصميم صفحة هبوط (Landing Page) احترافية',
      'عرض صور الأعمال والهوية الخاصة بك',
      'عرض أرقام التواصل وروابط السوشيال ميديا',
      '(بدون حجز اسم النطاق/الدومين)'
    ],
    ctaText: 'اطلب العرض المتكامل',
    ctaLink: `${CONTACT_INFO.WHATSAPP_LINK}?text=مرحباً، أريد طلب باقة الشعار وصفحة الهبوط (1000 درهم)`,
    isPopular: true,
    icon: Layout
  }
];

export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: 'Luxury Branding',
    image: ASSETS.PORTFOLIO_1,
  },
  {
    id: 2,
    title: 'Creative Design',
    image: ASSETS.PORTFOLIO_2,
  },
  {
    id: 3,
    title: 'Modern Identity',
    image: ASSETS.PORTFOLIO_3,
  }
];