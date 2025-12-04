export interface Product {
  id: number;
  title: {
    en: string;
    fa: string;
  };
  category: string;
  description: {
    en: string;
    fa: string;
  };
  image: string;
  price?: string;
  specs?: {
    [key: string]: string;
  };
  featured?: boolean;
}

export interface BlogPost {
  id: number;
  title: {
    en: string;
    fa: string;
  };
  excerpt: {
    en: string;
    fa: string;
  };
  content: {
    en: string;
    fa: string;
  };
  image: string;
  date: string;
  category: string;
}

export interface Category {
  id: string;
  name: {
    en: string;
    fa: string;
  };
  icon: string;
}

export const categories: Category[] = [
  {
    id: 'polyethylene',
    name: { en: 'Polyethylene', fa: 'پلی‌اتیلن' },
    icon: 'Box',
  },
  {
    id: 'polypropylene',
    name: { en: 'Polypropylene', fa: 'پلی‌پروپیلن' },
    icon: 'Package',
  },
  {
    id: 'pvc',
    name: { en: 'PVC Products', fa: 'محصولات PVC' },
    icon: 'Layers',
  },
  {
    id: 'composites',
    name: { en: 'Composites', fa: 'کامپوزیت‌ها' },
    icon: 'Grid3x3',
  },
  {
    id: 'specialty',
    name: { en: 'Specialty Polymers', fa: 'پلیمرهای ویژه' },
    icon: 'Star',
  },
  {
    id: 'additives',
    name: { en: 'Additives', fa: 'افزودنی‌ها' },
    icon: 'Beaker',
  },
];

export const products: Product[] = [
  {
    id: 1,
    title: {
      en: 'HDPE Industrial Grade',
      fa: 'پلی‌اتیلن سنگین صنعتی',
    },
    category: 'polyethylene',
    description: {
      en: 'High-density polyethylene for industrial applications with superior strength and chemical resistance.',
      fa: 'پلی‌اتیلن با چگالی بالا برای کاربردهای صنعتی با استحکام و مقاومت شیمیایی برتر.',
    },
    image: 'https://images.unsplash.com/photo-1743056311244-5a4b8f195c26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2x5bWVyJTIwaW5kdXN0cmlhbCUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NjQ4Njg3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '$2.50/kg',
    featured: true,
    specs: {
      'Density': '0.95 g/cm³',
      'Melting Point': '130-137°C',
      'Tensile Strength': '26-33 MPa',
      'Applications': 'Pipes, containers, industrial parts',
    },
  },
  {
    id: 2,
    title: {
      en: 'PP Copolymer Grade',
      fa: 'پلی‌پروپیلن کوپلیمر',
    },
    category: 'polypropylene',
    description: {
      en: 'Versatile polypropylene copolymer for injection molding and extrusion applications.',
      fa: 'کوپلیمر پلی‌پروپیلن چندکاره برای قالب‌گیری تزریقی و اکستروژن.',
    },
    image: 'https://images.unsplash.com/photo-1736666835308-27fa97a0d660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFzdGljJTIwbWFudWZhY3R1cmluZyUyMGZhY3Rvcnl8ZW58MXx8fHwxNzY0ODY4NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '$2.80/kg',
    featured: true,
    specs: {
      'Density': '0.90 g/cm³',
      'Melting Point': '160-165°C',
      'Impact Strength': 'High',
      'Applications': 'Automotive parts, packaging, consumer goods',
    },
  },
  {
    id: 3,
    title: {
      en: 'PVC Compound S-70',
      fa: 'کامپاند PVC مدل S-70',
    },
    category: 'pvc',
    description: {
      en: 'Flexible PVC compound suitable for cable insulation and industrial applications.',
      fa: 'کامپاند PVC انعطاف‌پذیر مناسب برای عایق کابل و کاربردهای صنعتی.',
    },
    image: 'https://images.unsplash.com/photo-1761479867761-7a8b11f54449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWF0ZXJpYWxzJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjQ4Njg3MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '$3.20/kg',
    featured: true,
    specs: {
      'Hardness': '70 Shore A',
      'Tensile Strength': '15 MPa',
      'Elongation': '300%',
      'Applications': 'Cables, hoses, seals',
    },
  },
  {
    id: 4,
    title: {
      en: 'Glass Fiber Composite',
      fa: 'کامپوزیت الیاف شیشه',
    },
    category: 'composites',
    description: {
      en: 'High-performance glass fiber reinforced polymer for structural applications.',
      fa: 'پلیمر تقویت شده با الیاف شیشه با کارایی بالا برای کاربردهای ساختاری.',
    },
    image: 'https://images.unsplash.com/photo-1742970936099-b68c962278c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmYWN0b3J5JTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NDc2MDQ0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: '$5.50/kg',
    featured: false,
    specs: {
      'Glass Content': '30%',
      'Tensile Strength': '120 MPa',
      'Flexural Modulus': '8000 MPa',
      'Applications': 'Automotive, aerospace, construction',
    },
  },
  {
    id: 5,
    title: {
      en: 'PTFE Engineering Grade',
      fa: 'PTFE درجه مهندسی',
    },
    category: 'specialty',
    description: {
      en: 'Premium PTFE for high-temperature and chemical-resistant applications.',
      fa: 'PTFE پرمیوم برای کاربردهای دمای بالا و مقاوم در برابر مواد شیمیایی.',
    },
    image: 'https://images.unsplash.com/photo-1602052577122-f73b9710adba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaWNhbCUyMGxhYm9yYXRvcnl8ZW58MXx8fHwxNzY0ODM5MjE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '$18.00/kg',
    featured: false,
    specs: {
      'Max Temperature': '260°C',
      'Chemical Resistance': 'Excellent',
      'Friction Coefficient': '0.05-0.10',
      'Applications': 'Seals, bearings, gaskets',
    },
  },
  {
    id: 6,
    title: {
      en: 'UV Stabilizer Masterbatch',
      fa: 'مستربچ پایدارکننده UV',
    },
    category: 'additives',
    description: {
      en: 'Advanced UV stabilizer additive for outdoor polymer applications.',
      fa: 'افزودنی پایدارکننده UV پیشرفته برای کاربردهای پلیمری در فضای باز.',
    },
    image: 'https://images.unsplash.com/photo-1513828742140-ccaa28f3eda0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwcGlwZXN8ZW58MXx8fHwxNzY0ODY4NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '$6.50/kg',
    featured: false,
    specs: {
      'Active Content': '25%',
      'Base Polymer': 'PE/PP',
      'Dosage': '2-5%',
      'Applications': 'Films, sheets, outdoor products',
    },
  },
  {
    id: 7,
    title: {
      en: 'LDPE Film Grade',
      fa: 'پلی‌اتیلن سبک درجه فیلم',
    },
    category: 'polyethylene',
    description: {
      en: 'Low-density polyethylene optimized for blown film applications.',
      fa: 'پلی‌اتیلن با چگالی پایین بهینه شده برای تولید فیلم.',
    },
    image: 'https://images.unsplash.com/photo-1743056311244-5a4b8f195c26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2x5bWVyJTIwaW5kdXN0cmlhbCUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NjQ4Njg3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '$2.30/kg',
    featured: false,
  },
  {
    id: 8,
    title: {
      en: 'PP Homopolymer',
      fa: 'پلی‌پروپیلن هموپلیمر',
    },
    category: 'polypropylene',
    description: {
      en: 'High stiffness polypropylene homopolymer for demanding applications.',
      fa: 'پلی‌پروپیلن هموپلیمر با سختی بالا برای کاربردهای سنگین.',
    },
    image: 'https://images.unsplash.com/photo-1736666835308-27fa97a0d660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFzdGljJTIwbWFudWZhY3R1cmluZyUyMGZhY3Rvcnl8ZW58MXx8fHwxNzY0ODY4NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '$2.70/kg',
    featured: false,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: {
      en: 'The Future of Sustainable Polymers in Manufacturing',
      fa: 'آینده پلیمرهای پایدار در صنعت تولید',
    },
    excerpt: {
      en: 'Explore how sustainable polymer solutions are transforming the manufacturing industry and reducing environmental impact.',
      fa: 'بررسی چگونگی تحول صنعت تولید توسط راهکارهای پلیمری پایدار و کاهش اثرات زیست‌محیطی.',
    },
    content: {
      en: 'The manufacturing industry is undergoing a significant transformation...',
      fa: 'صنعت تولید در حال گذر از یک تحول قابل توجه است...',
    },
    image: 'https://images.unsplash.com/photo-1602052577122-f73b9710adba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaWNhbCUyMGxhYm9yYXRvcnl8ZW58MXx8fHwxNzY0ODM5MjE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: '2024-11-15',
    category: 'Industry Insights',
  },
  {
    id: 2,
    title: {
      en: 'Choosing the Right Polymer for Industrial Applications',
      fa: 'انتخاب پلیمر مناسب برای کاربردهای صنعتی',
    },
    excerpt: {
      en: 'A comprehensive guide to selecting the appropriate polymer material based on your specific industrial requirements.',
      fa: 'راهنمای جامع برای انتخاب ماده پلیمری مناسب بر اساس نیازهای صنعتی خاص شما.',
    },
    content: {
      en: 'Selecting the right polymer material is crucial for the success of any industrial project...',
      fa: 'انتخاب مواد پلیمری مناسب برای موفقیت هر پروژه صنعتی حیاتی است...',
    },
    image: 'https://images.unsplash.com/photo-1742970936099-b68c962278c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmYWN0b3J5JTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NDc2MDQ0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    date: '2024-11-10',
    category: 'Technical Guides',
  },
  {
    id: 3,
    title: {
      en: 'Advanced Testing Methods for Polymer Quality Control',
      fa: 'روش‌های پیشرفته آزمایش برای کنترل کیفیت پلیمر',
    },
    excerpt: {
      en: 'Learn about the latest testing methodologies ensuring the highest quality standards in polymer production.',
      fa: 'آشنایی با جدیدترین روش‌های آزمایش که بالاترین استانداردهای کیفیت در تولید پلیمر را تضمین می‌کنند.',
    },
    content: {
      en: 'Quality control is paramount in polymer manufacturing...',
      fa: 'کنترل کیفیت در تولید پلیمر از اهمیت بالایی برخوردار است...',
    },
    image: 'https://images.unsplash.com/photo-1761479867761-7a8b11f54449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWF0ZXJpYWxzJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjQ4Njg3MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    date: '2024-11-05',
    category: 'Quality Assurance',
  },
];
