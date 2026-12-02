import React, { useState, useEffect } from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { NEWS_ARTICLES } from '../data/topekData';
import type { NewsItem } from '../data/topekData';
import { Calendar, User, ArrowRight, X } from '@phosphor-icons/react';

interface NewsPageProps {
  onOpenContact: (service?: string) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ onOpenContact }) => {
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedArticle) {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  const categories = ['All', ...Array.from(new Set(NEWS_ARTICLES.map((a) => a.category)))];
  const filteredArticles =
    categoryFilter === 'All'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === categoryFilter);

  const featuredArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="Field Dispatches &"
        titleAccent="Industry Insights"
        badge="CORPORATE NOTICES & OPERATIONAL MILESTONES"
        subtitle="Operational reports, project milestones, engineering insights, and corporate notices from TOPEK Construction Limited."
        breadcrumbs={[{ label: 'News & Dispatches' }]}
        bgImage="/assets/projects/mangal-prms-station.jpg"
      />

      <section className="py-20 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header + Category Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#DCE3EF]">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Corporate Publications
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight leading-tight">
                FIELD MILESTONES &amp; <span className="text-[#ED251D]">TECHNICAL DISPATCHES.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                    categoryFilter === cat
                      ? 'bg-[#142B78] text-white border-[#142B78] shadow-xs'
                      : 'bg-white text-[#65718A] border-[#DCE3EF] hover:border-[#293FAD] hover:text-[#071B49]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Editorial Lead Story */}
          {featuredArticle && (
            <article className="mb-10 bg-white rounded-2xl overflow-hidden border border-[#DCE3EF] hover:border-[#293FAD] shadow-[0_10px_32px_rgba(7,27,73,0.07)] transition-all grid grid-cols-1 lg:grid-cols-12 group">
              <div
                onClick={() => setSelectedArticle(featuredArticle)}
                className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] bg-[#071B49] overflow-hidden cursor-pointer"
              >
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-[#ED251D] text-white font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-md shadow-sm">
                  FEATURED DISPATCH · {featuredArticle.category}
                </span>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 font-mono text-xs text-[#293FAD] font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} weight="bold" className="text-[#ED251D]" />
                      {featuredArticle.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User size={14} weight="bold" />
                      {featuredArticle.author}
                    </span>
                  </div>

                  <h3
                    onClick={() => setSelectedArticle(featuredArticle)}
                    className="text-2xl sm:text-3xl font-black text-[#071B49] group-hover:text-[#293FAD] transition-colors leading-tight font-heading uppercase cursor-pointer"
                  >
                    {featuredArticle.title}
                  </h3>

                  <p className="text-sm text-[#65718A] leading-relaxed font-sans">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div>
                  <button
                    onClick={() => setSelectedArticle(featuredArticle)}
                    className="inline-flex items-center gap-2 bg-[#142B78] hover:bg-[#ED251D] text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                  >
                    <span>Read Full Dispatch</span>
                    <ArrowRight size={14} weight="bold" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Remaining Dispatches Grid */}
          {remainingArticles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {remainingArticles.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#DCE3EF] hover:border-[#293FAD] shadow-[0_6px_22px_rgba(7,27,73,0.05)] hover:shadow-[0_16px_34px_rgba(7,27,73,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div
                      onClick={() => setSelectedArticle(article)}
                      className="relative aspect-16/10 overflow-hidden bg-[#071B49] cursor-pointer"
                    >
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-[#142B78]/90 backdrop-blur-xs text-white font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/15">
                        {article.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-4 font-mono text-[11px] text-[#293FAD] mb-3 font-semibold">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={13} weight="bold" className="text-[#ED251D]" />
                          {article.date}
                        </span>
                        <span className="flex items-center gap-1.5 truncate">
                          <User size={13} weight="bold" />
                          {article.author}
                        </span>
                      </div>

                      <h3
                        onClick={() => setSelectedArticle(article)}
                        className="text-base font-black text-[#071B49] group-hover:text-[#293FAD] transition-colors leading-snug font-heading uppercase line-clamp-2 mb-2 cursor-pointer"
                      >
                        {article.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-[#E9EEF7] flex items-center justify-between">
                    <button
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-[#ED251D] hover:text-[#142B78] transition-colors cursor-pointer"
                    >
                      <span>Read Dispatch</span>
                      <ArrowRight size={13} weight="bold" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Article Read Modal */}
      {selectedArticle && (
        <div
          onClick={() => setSelectedArticle(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B49]/85 backdrop-blur-xs animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#DCE3EF] max-h-[85vh] overflow-y-auto"
          >
            <div className="relative h-64 bg-[#071B49]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 text-white bg-[#071B49]/85 hover:bg-[#ED251D] p-2 rounded-lg border border-white/20 cursor-pointer transition-colors"
              >
                <X size={18} weight="bold" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-[#E9EEF7] text-[#142B78] px-3 py-1 rounded-md border border-[#DCE3EF]">
                {selectedArticle.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#071B49] font-heading uppercase leading-snug">
                {selectedArticle.title}
              </h2>
              <div className="flex items-center gap-4 font-mono text-xs text-[#293FAD] border-b border-[#DCE3EF] pb-3">
                <span>{selectedArticle.date}</span>
                <span>BY {selectedArticle.author.toUpperCase()}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#17233F] leading-relaxed font-sans">
                {selectedArticle.excerpt}
              </p>
              <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans">
                TOPEK Construction Limited continues to set benchmarks in the execution of complex civil, heavy industrial, gas infrastructure, and structural projects across Nigeria. We operate with an unwavering dedication to environmental compliance, local content development, and technological precision.
              </p>
              <div className="pt-4 text-right">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="bg-[#142B78] hover:bg-[#ED251D] text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider font-heading cursor-pointer transition-colors"
                >
                  Close Dispatch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CtaBanner onContactClick={() => onOpenContact('Media & Press Inquiry')} />
    </div>
  );
};
