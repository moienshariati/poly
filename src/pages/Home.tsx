import React from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Shield,
  Zap,
  Award,
  Lightbulb,
  Box,
  Package,
  Layers,
  Grid3x3,
  Star,
  Beaker,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { products, blogPosts, categories } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { BlogCard } from '../components/BlogCard';

interface HomeProps {
  onNavigate: (page: string, id?: number) => void;
}

const iconMap: { [key: string]: React.ElementType } = {
  Box,
  Package,
  Layers,
  Grid3x3,
  Star,
  Beaker,
};

export function Home({ onNavigate }: HomeProps) {
  const { language, t, isRTL } = useLanguage();

  const featuredProducts = products.filter((p) => p.featured);
  const latestPosts = blogPosts.slice(0, 3);

  const whyChooseUsItems = [
    {
      icon: Shield,
      title: t('qualityTitle'),
      description: t('qualityDesc'),
    },
    {
      icon: Zap,
      title: t('durabilityTitle'),
      description: t('durabilityDesc'),
    },
    {
      icon: Award,
      title: t('reliabilityTitle'),
      description: t('reliabilityDesc'),
    },
    {
      icon: Lightbulb,
      title: t('innovationTitle'),
      description: t('innovationDesc'),
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          <img
            src="https://images.unsplash.com/photo-1743056311244-5a4b8f195c26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2x5bWVyJTIwaW5kdXN0cmlhbCUyMG1hdGVyaWFsc3xlbnwxfHx8fDE3NjQ4Njg3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hero"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
            {t('heroTitle')}
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            {t('heroSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('products')}
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group"
            >
              {t('viewProducts')}
              {isRTL ? (
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              ) : (
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              )}
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all"
            >
              {t('contactUs')}
            </button>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">{t('productCategories')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {isRTL
                ? 'طیف گسترده‌ای از محصولات پلیمری برای نیازهای صنعتی شما'
                : 'Comprehensive range of polymer products for your industrial needs'}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => {
              const IconComponent = iconMap[category.icon];
              return (
                <div
                  key={category.id}
                  className="bg-gray-50 rounded-xl p-6 text-center hover:bg-blue-50 hover:border-blue-200 border border-transparent transition-all cursor-pointer group"
                  onClick={() => onNavigate('products')}
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <IconComponent className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-sm text-gray-900">{category.name[language]}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">{t('whyChooseUs')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUsItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-gray-900 mb-2">{t('featuredProducts')}</h2>
              <p className="text-gray-600">
                {isRTL
                  ? 'محصولات برتر و پرفروش ما'
                  : 'Our top-performing and bestselling products'}
              </p>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="hidden md:flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              {t('viewAllProducts')}
              {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => onNavigate('product-detail', product.id)}
              />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <button
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              {t('viewAllProducts')}
              {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-gray-900 mb-2">{t('latestNews')}</h2>
              <p className="text-gray-600">
                {isRTL
                  ? 'آخرین مقالات و اخبار صنعت پلیمر'
                  : 'Latest articles and news from the polymer industry'}
              </p>
            </div>
            <button
              onClick={() => onNavigate('blog')}
              className="hidden md:flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              {t('viewAll')}
              {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                onClick={() => onNavigate('blog-post', post.id)}
              />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <button
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              {t('viewAll')}
              {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}