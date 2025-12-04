import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { blogPosts } from '../data/mockData';
import { BlogCard } from '../components/BlogCard';

interface BlogProps {
  onNavigate: (page: string, id?: number) => void;
}

export function Blog({ onNavigate }: BlogProps) {
  const { language, t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-gray-900 mb-4">{t('blog')}</h1>
          <p className="text-gray-600">
            {language === 'fa'
              ? 'آخرین مقالات، اخبار و بینش‌های صنعت پلیمر'
              : 'Latest articles, news, and insights from the polymer industry'}
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              onClick={() => onNavigate('blog-post', post.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
