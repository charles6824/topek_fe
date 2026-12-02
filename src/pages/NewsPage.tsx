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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedArticle) {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="Field Dispatches &"
        titleAccent="Industry Insights"
        badge="CORPORATE NOTICES & OPERATIONAL MILESTONES"
        subtitle="Operational reports, project milestones, engineering insights, and corporate notices from TOPEK Construction Limited."
        breadcrumbs={[{ label: 'News & Dispatches' }]}
        bgImage="/assets/projects/hero-industrial-complex.png"
      />

      <section className="py-20 sm:py-28 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 bg-[#ED251D]"></div>
              <span className="font-mono text-[11px] font-semibold text-[#293FAD] uppercase tracking-[0.2em]">
                Corporate Publications
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight leading-tight">
              FIELD MILESTONES & TECHNICAL DISPATCHES.
            </h2>
            <div className="w-12 h-1 bg-[#ED251D] mt-4 mb-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xs overflow-hidden border border-[#DCE3EF] shadow-2xs hover:border-[#071B49] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-16/10 overflow-hidden bg-[#071B49]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#071B49] border border-[#142B78] text-white font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 font-mono text-[11px] text-[#293FAD] mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={13} weight="bold" className="text-[#ED251D]" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User size={13} weight="bold" />
                        {article.author}
                      </span>
                    </div>

                    <h3 className="text-base font-black text-[#071B49] group-hover:text-[#ED251D] transition-colors leading-snug font-heading uppercase line-clamp-2 mb-2">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <button
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-[#ED251D] hover:text-[#071B49] transition-colors cursor-pointer"
                  >
                    <span>Read Dispatch</span>
                    <ArrowRight size={13} weight="bold" />
                  </button>
                </div>
              </article>
            ))}
          </div>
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
            className="w-full max-w-2xl bg-white rounded-xs shadow-2xl overflow-hidden border border-[#142B78] max-h-[85vh] overflow-y-auto"
          >
            <div className="relative h-60 bg-[#071B49]">
              <img
                src={selectedArticle.image}
                alt=""
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 text-white bg-[#071B49]/80 hover:bg-[#071B49] p-2 rounded-xs border border-[#142B78] cursor-pointer"
              >
                <X size={18} weight="bold" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-[#E9EEF7] text-[#071B49] px-2.5 py-1 rounded-xs border border-[#DCE3EF]">
                {selectedArticle.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#071B49] font-heading uppercase">
                {selectedArticle.title}
              </h2>
              <div className="flex items-center gap-4 font-mono text-xs text-[#293FAD] border-b border-[#DCE3EF] pb-3">
                <span>{selectedArticle.date}</span>
                <span>BY {selectedArticle.author.toUpperCase()}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans text-justify">
                {selectedArticle.excerpt}
              </p>
              <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans text-justify">
                TOPEK Construction Limited continues to set benchmarks in the execution of complex civil, heavy industrial, gas infrastructure, and structural projects across Nigeria. We operate with an unwavering dedication to environmental compliance, local content development, and technological precision.
              </p>
              <div className="pt-4 text-right">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="bg-[#071B49] hover:bg-[#ED251D] text-white px-6 py-2.5 rounded-xs text-xs font-bold uppercase tracking-wider font-heading cursor-pointer transition-colors"
                >
                  Close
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
