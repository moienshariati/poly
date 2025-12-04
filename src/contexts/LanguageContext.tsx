import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'fa';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations = {
  en: {
    // Header
    home: 'Home',
    products: 'Products',
    blog: 'Blog',
    contact: 'Contact',
    aboutUs: 'About Us',
    
    // Hero
    heroTitle: 'Premium Polymer Solutions',
    heroSubtitle: 'Industrial-grade polymer products for modern manufacturing',
    viewProducts: 'View Products',
    contactUs: 'Contact Us',
    
    // Product Categories
    productCategories: 'Product Categories',
    viewAll: 'View All',
    details: 'Details',
    
    // Why Choose Us
    whyChooseUs: 'Why Choose Us',
    qualityTitle: 'Superior Quality',
    qualityDesc: 'Industry-leading standards and certifications',
    durabilityTitle: 'Maximum Durability',
    durabilityDesc: 'Built to withstand extreme conditions',
    reliabilityTitle: 'Industrial Reliability',
    reliabilityDesc: 'Trusted by leading manufacturers worldwide',
    innovationTitle: 'Continuous Innovation',
    innovationDesc: 'Advanced R&D for next-generation solutions',
    
    // Featured Products
    featuredProducts: 'Featured Products',
    viewAllProducts: 'View All Products',
    
    // Blog
    latestNews: 'Latest News & Insights',
    readMore: 'Read More',
    
    // Footer
    quickLinks: 'Quick Links',
    followUs: 'Follow Us',
    allRightsReserved: 'All rights reserved',
    
    // Products Page
    filterByCategory: 'Filter by Category',
    allCategories: 'All Categories',
    searchProducts: 'Search products...',
    
    // Product Detail
    specifications: 'Specifications',
    downloadDatasheet: 'Download Datasheet',
    relatedProducts: 'Related Products',
    technicalSpecs: 'Technical Specifications',
    
    // Blog
    categories: 'Categories',
    recentPosts: 'Recent Posts',
    
    // Contact
    getInTouch: 'Get In Touch',
    yourName: 'Your Name',
    yourEmail: 'Your Email',
    subject: 'Subject',
    message: 'Message',
    sendMessage: 'Send Message',
    phoneNumber: 'Phone Number',
    emailAddress: 'Email Address',
    address: 'Address',
    
    // Categories
    polyethylene: 'Polyethylene',
    polypropylene: 'Polypropylene',
    pvc: 'PVC Products',
    composites: 'Composites',
    specialty: 'Specialty Polymers',
    additives: 'Additives',
  },
  fa: {
    // Header
    home: 'خانه',
    products: 'محصولات',
    blog: 'وبلاگ',
    contact: 'تماس با ما',
    aboutUs: 'درباره ما',
    
    // Hero
    heroTitle: 'راهکارهای پلیمری پرمیوم',
    heroSubtitle: 'محصولات پلیمری صنعتی برای تولید مدرن',
    viewProducts: 'مشاهده محصولات',
    contactUs: 'تماس با ما',
    
    // Product Categories
    productCategories: 'دسته‌بندی محصولات',
    viewAll: 'مشاهده همه',
    details: 'جزئیات',
    
    // Why Choose Us
    whyChooseUs: 'چرا ما را انتخاب کنید',
    qualityTitle: 'کیفیت برتر',
    qualityDesc: 'استانداردها و گواهینامه‌های پیشرو در صنعت',
    durabilityTitle: 'دوام بالا',
    durabilityDesc: 'طراحی شده برای تحمل شرایط سخت',
    reliabilityTitle: 'قابلیت اطمینان صنعتی',
    reliabilityDesc: 'مورد اعتماد تولیدکنندگان پیشرو جهان',
    innovationTitle: 'نوآوری مستمر',
    innovationDesc: 'تحقیق و توسعه پیشرفته برای راهکارهای نسل آینده',
    
    // Featured Products
    featuredProducts: 'محصولات ویژه',
    viewAllProducts: 'مشاهده همه محصولات',
    
    // Blog
    latestNews: 'آخرین اخبار و مقالات',
    readMore: 'بیشتر بخوانید',
    
    // Footer
    quickLinks: 'لینک‌های سریع',
    followUs: 'ما را دنبال کنید',
    allRightsReserved: 'تمامی حقوق محفوظ است',
    
    // Products Page
    filterByCategory: 'فیلتر بر اساس دسته‌بندی',
    allCategories: 'همه دسته‌بندی‌ها',
    searchProducts: 'جستجوی محصولات...',
    
    // Product Detail
    specifications: 'مشخصات فنی',
    downloadDatasheet: 'دانلود برگه اطلاعات',
    relatedProducts: 'محصولات مرتبط',
    technicalSpecs: 'مشخصات فنی',
    
    // Blog
    categories: 'دسته‌بندی‌ها',
    recentPosts: 'مطالب اخیر',
    
    // Contact
    getInTouch: 'با ما در ارتباط باشید',
    yourName: 'نام شما',
    yourEmail: 'ایمیل شما',
    subject: 'موضوع',
    message: 'پیام',
    sendMessage: 'ارسال پیام',
    phoneNumber: 'شماره تماس',
    emailAddress: 'آدرس ایمیل',
    address: 'آدرس',
    
    // Categories
    polyethylene: 'پلی‌اتیلن',
    polypropylene: 'پلی‌پروپیلن',
    pvc: 'محصولات PVC',
    composites: 'کامپوزیت‌ها',
    specialty: 'پلیمرهای ویژه',
    additives: 'افزودنی‌ها',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'fa' : 'en'));
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  const isRTL = language === 'fa';

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [isRTL, language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
