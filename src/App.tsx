import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Contact } from './pages/Contact';

type Page = 'home' | 'products' | 'product-detail' | 'blog' | 'blog-post' | 'contact';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleNavigate = (page: string, id?: number) => {
    setCurrentPage(page as Page);
    setSelectedId(id || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      <main className="flex-grow">
        {currentPage === 'home' && <Home onNavigate={handleNavigate} />}
        {currentPage === 'products' && <Products onNavigate={handleNavigate} />}
        {currentPage === 'product-detail' && selectedId && (
          <ProductDetail productId={selectedId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'blog' && <Blog onNavigate={handleNavigate} />}
        {currentPage === 'blog-post' && selectedId && (
          <BlogPost postId={selectedId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'contact' && <Contact onNavigate={handleNavigate} />}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
