import { useState } from 'react';
import { motion } from 'framer-motion';
import { blogPosts, blogCategories } from '../data/blogPosts';
import { useTranslations } from '../hooks/useTranslations';
import { useLanguage } from '../context/LanguageContext';

function formatDate(dateStr, locale = 'es-PE') {
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function BlogPage() {
  const { lang } = useLanguage();
  const t = useTranslations();
  const bp = t.blogPage || {};
  const categories = bp.categories || blogCategories;
  const postsWithContent = blogPosts.map((p, i) => ({
    ...p,
    ...(bp.posts && bp.posts[i] ? bp.posts[i] : {}),
  }));
  const [activeTab, setActiveTab] = useState('todas');

  return (
    <>
      {/* Header con banner azul */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 relative overflow-hidden" style={{ backgroundColor: '#0B1F3A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-white"
            >
              <p className="text-sm font-medium uppercase tracking-wider mb-2" style={{ color: '#2eaccb' }}>
                {bp.hero?.subtitle}
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                {bp.hero?.title}
              </h1>
              <p className="text-lg text-white/90">
                {bp.hero?.description}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=450&fit=crop"
                  alt={bp.hero?.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: 'rgba(11, 31, 58, 0.4)' }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabs de filtro */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`pb-2 font-medium transition-colors ${
                  activeTab === cat.id
                    ? 'border-b-2 text-[#175c81]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                style={activeTab === cat.id ? { borderColor: '#2eaccb' } : {}}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de artículos */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {postsWithContent.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2" style={{ color: '#175c81' }}>
                    {post.id}. {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-sm text-gray-500 mb-2">{post.excerpt}</p>
                  )}
                  <div className="flex gap-4 text-sm text-gray-500 mb-4">
                    <span>{bp.readTime} {post.readTime} {bp.readTimeSuffix}</span>
                    <span>{formatDate(post.date, lang === 'en' ? 'en-US' : 'es-PE')}</span>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={post.articleUrl}
                      className="flex-1 py-2.5 rounded-lg font-medium text-center text-white text-sm transition-colors hover:opacity-90"
                      style={{ backgroundColor: '#2b6aac' }}
                    >
                      {bp.ctaRead}
                    </a>
                    <a
                      href={post.pdfUrl}
                      className="flex-1 py-2.5 rounded-lg font-medium text-center border-2 text-sm transition-colors hover:bg-gray-50"
                      style={{ borderColor: '#2eaccb', color: '#175c81' }}
                    >
                      {bp.ctaPdf}
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <a
            href="/#contacto"
            className="inline-flex items-center px-8 py-4 rounded-lg font-medium text-white transition-colors hover:opacity-90"
            style={{ backgroundColor: '#2b6aac' }}
          >
            {bp.cta}
          </a>
        </div>
      </section>
    </>
  );
}
