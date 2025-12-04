import React from 'react';
import { Calendar, ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { blogPosts } from '../data/mockData';
import { BlogCard } from '../components/BlogCard';

interface BlogPostProps {
  postId: number;
  onNavigate: (page: string, id?: number) => void;
}

export function BlogPost({ postId, onNavigate }: BlogPostProps) {
  const { language, t, isRTL } = useLanguage();
  const post = blogPosts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-gray-900 mb-4">
            {language === 'fa' ? 'مقاله یافت نشد' : 'Article not found'}
          </h1>
          <button
            onClick={() => onNavigate('blog')}
            className="text-blue-600 hover:text-blue-700"
          >
            {language === 'fa' ? 'بازگشت به وبلاگ' : 'Back to blog'}
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'fa' ? 'fa-IR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <button onClick={() => onNavigate('home')} className="hover:text-blue-600">
            {t('home')}
          </button>
          {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <button onClick={() => onNavigate('blog')} className="hover:text-blue-600">
            {t('blog')}
          </button>
          {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <span className="text-gray-900 truncate">{post.title[language]}</span>
        </nav>

        {/* Article */}
        <article className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-16">
          {/* Featured Image */}
          <div className="aspect-[21/9] overflow-hidden bg-gray-100">
            <img
              src={post.image}
              alt={post.title[language]}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 lg:p-12">
            {/* Meta Info */}
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time>{formatDate(post.date)}</time>
              </div>
              <span>•</span>
              <span>{post.category}</span>
            </div>

            {/* Title */}
            <h1 className="text-gray-900 mb-6">{post.title[language]}</h1>

            {/* Excerpt */}
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              {post.excerpt[language]}
            </p>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">{post.content[language]}</p>

              {/* Mock Content */}
              <p className="text-gray-700 leading-relaxed mb-6">
                {language === 'fa'
                  ? 'صنعت پلیمر به عنوان یکی از ارکان اساسی تولید مدرن، نقش بسیار مهمی در توسعه فناوری و صنعت ایفا می‌کند. با پیشرفت‌های اخیر در علم مواد و مهندسی شیمی، محصولات پلیمری جدید با ویژگی‌های منحصر به فرد وارد بازار شده‌اند که توانایی پاسخگویی به نیازهای پیچیده صنایع مختلف را دارند.'
                  : 'The polymer industry, as one of the fundamental pillars of modern manufacturing, plays a crucial role in the development of technology and industry. With recent advances in materials science and chemical engineering, new polymer products with unique characteristics have entered the market, capable of meeting the complex needs of various industries.'}
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                {language === 'fa'
                  ? 'استفاده از مواد پلیمری پایدار و سازگار با محیط زیست یکی از اولویت‌های اصلی تولیدکنندگان در سراسر جهان است. این رویکرد نه تنها به کاهش آلودگی‌های زیست‌محیطی کمک می‌کند، بلکه بهره‌وری اقتصادی را نیز افزایش می‌دهد.'
                  : 'The use of sustainable and environmentally friendly polymer materials is one of the main priorities of manufacturers worldwide. This approach not only helps reduce environmental pollution but also increases economic efficiency.'}
              </p>

              <p className="text-gray-700 leading-relaxed">
                {language === 'fa'
                  ? 'با توجه به اهمیت روزافزون کیفیت و استانداردهای جهانی، شرکت‌های پیشرو در صنعت پلیمر مدام در حال سرمایه‌گذاری بر روی تحقیق و توسعه هستند تا محصولاتی با کارایی بالاتر و قیمت رقابتی‌تر ارائه دهند.'
                  : 'Given the increasing importance of quality and global standards, leading polymer industry companies are constantly investing in research and development to offer products with higher efficiency and more competitive prices.'}
              </p>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div>
            <h2 className="text-gray-900 mb-8">{t('recentPosts')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <BlogCard
                  key={relatedPost.id}
                  post={relatedPost}
                  onClick={() => {
                    onNavigate('blog-post', relatedPost.id);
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
