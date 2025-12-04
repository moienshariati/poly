import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { products, categories } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';

interface ProductsProps {
  onNavigate: (page: string, id?: number) => void;
}

export function Products({ onNavigate }: ProductsProps) {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.title[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description[language].toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery, language]);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-gray-900 mb-4">{t('products')}</h1>
          <p className="text-gray-600">
            {language === 'fa'
              ? 'مرور کامل محصولات پلیمری صنعتی ما'
              : 'Browse our complete range of industrial polymer products'}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-5 h-5 text-gray-600" />
                <h2 className="text-gray-900">{t('filterByCategory')}</h2>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-${language === 'fa' ? 'right' : 'left'} px-4 py-3 rounded-lg transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {t('allCategories')}
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-${language === 'fa' ? 'right' : 'left'} px-4 py-3 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {category.name[language]}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative">
                <Search className={`absolute top-1/2 -translate-y-1/2 ${language === 'fa' ? 'right-4' : 'left-4'} w-5 h-5 text-gray-400`} />
                <input
                  type="text"
                  placeholder={t('searchProducts')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full ${language === 'fa' ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-4 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 transition-colors`}
                />
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <>
                <div className="mb-6 text-sm text-gray-600">
                  {language === 'fa'
                    ? `${filteredProducts.length} محصول یافت شد`
                    : `${filteredProducts.length} products found`}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onClick={() => onNavigate('product-detail', product.id)}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-gray-900 mb-2">
                  {language === 'fa' ? 'محصولی یافت نشد' : 'No products found'}
                </h3>
                <p className="text-gray-600">
                  {language === 'fa'
                    ? 'لطفاً فیلترها یا جستجو را تغییر دهید'
                    : 'Try adjusting your filters or search query'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
