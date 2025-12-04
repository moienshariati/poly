import React from 'react';
import { Download, ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { products } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailProps {
  productId: number;
  onNavigate: (page: string, id?: number) => void;
}

export function ProductDetail({ productId, onNavigate }: ProductDetailProps) {
  const { language, t, isRTL } = useLanguage();
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-gray-900 mb-4">
            {language === 'fa' ? 'محصول یافت نشد' : 'Product not found'}
          </h1>
          <button
            onClick={() => onNavigate('products')}
            className="text-blue-600 hover:text-blue-700"
          >
            {language === 'fa' ? 'بازگشت به محصولات' : 'Back to products'}
          </button>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <button onClick={() => onNavigate('home')} className="hover:text-blue-600">
            {t('home')}
          </button>
          {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <button onClick={() => onNavigate('products')} className="hover:text-blue-600">
            {t('products')}
          </button>
          {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <span className="text-gray-900">{product.title[language]}</span>
        </nav>

        {/* Product Details */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-12">
            {/* Product Image */}
            <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
              <img
                src={product.image}
                alt={product.title[language]}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-gray-900 mb-4">{product.title[language]}</h1>
              {product.price && (
                <div className="text-2xl text-blue-600 mb-6">{product.price}</div>
              )}
              <p className="text-gray-700 mb-8 leading-relaxed">
                {product.description[language]}
              </p>

              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mb-4"
              >
                {t('contactUs')}
              </button>

              {product.specs && (
                <button className="w-full sm:w-auto px-8 py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 sm:ml-4">
                  <Download className="w-5 h-5" />
                  {t('downloadDatasheet')}
                </button>
              )}
            </div>
          </div>

          {/* Technical Specifications */}
          {product.specs && (
            <div className="border-t border-gray-200 p-8 lg:p-12">
              <h2 className="text-gray-900 mb-6">{t('technicalSpecs')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between items-center py-4 border-b border-gray-200"
                  >
                    <span className="text-gray-600">{key}</span>
                    <span className="text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-gray-900 mb-8">{t('relatedProducts')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  onClick={() => {
                    onNavigate('product-detail', relatedProduct.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
