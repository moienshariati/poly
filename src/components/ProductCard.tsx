import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Product } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const { language, t, isRTL } = useLanguage();

  return (
    <div
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.title[language]}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-gray-900 mb-2">{product.title[language]}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description[language]}
        </p>
        {product.price && (
          <div className="text-blue-600 mb-4">{product.price}</div>
        )}
        <button className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors">
          {t('details')}
          {isRTL ? (
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          ) : (
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          )}
        </button>
      </div>
    </div>
  );
}
