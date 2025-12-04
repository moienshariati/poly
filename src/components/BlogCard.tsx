import React from 'react';
import { Calendar, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { BlogPost } from '../data/mockData';

interface BlogCardProps {
  post: BlogPost;
  onClick: () => void;
}

export function BlogCard({ post, onClick }: BlogCardProps) {
  const { language, t, isRTL } = useLanguage();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'fa' ? 'fa-IR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <article
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="aspect-[16/9] overflow-hidden bg-gray-100">
        <img
          src={post.image}
          alt={post.title[language]}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <Calendar className="w-4 h-4" />
          <time>{formatDate(post.date)}</time>
          <span className="mx-2">•</span>
          <span>{post.category}</span>
        </div>
        <h3 className="text-gray-900 mb-3">{post.title[language]}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
          {post.excerpt[language]}
        </p>
        <button className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors">
          {t('readMore')}
          {isRTL ? (
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          ) : (
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          )}
        </button>
      </div>
    </article>
  );
}
