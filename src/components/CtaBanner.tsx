import React from 'react';
import { ArrowRight, PhoneCall } from '@phosphor-icons/react';
import { COMPANY_INFO } from '../data/topekData';

interface CtaBannerProps {
  onContactClick: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onContactClick }) => {
  return (
    <section className="bg-gradient-to-r from-[#071B49] via-[#142B78] to-[#071B49] text-white py-16 sm:py-20 relative overflow-hidden border-t border-b border-[#293FAD]/40">
      {/* Subtle Architectural Left Photo Accent */}
      <div
        className="absolute inset-y-0 left-0 w-1/3 bg-cover bg-center opacity-20 mix-blend-luminosity pointer-events-none select-none"
        style={{ backgroundImage: 'url("/assets/projects/ardagh-warehouse-gallery.jpg")' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#071B49]/75 via-[#142B78]/90 to-[#071B49] pointer-events-none"></div>

      {/* Subtle Red Vertical Accent */}
      <div className="hidden lg:block absolute left-1/4 top-10 bottom-10 w-1 bg-[#ED251D]/80 rounded-full opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-left">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-1 bg-[#ED251D] rounded-full"></div>
              <span className="font-mono text-[11px] font-bold text-blue-200 uppercase tracking-[0.2em]">
                Direct Engineering Engagement · CAC RC: 1946874
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight font-heading leading-tight text-white">
              COMMISSION TOPEK CONSTRUCTION ON YOUR NEXT CAPITAL PROJECT.
            </h2>

            <p className="text-xs sm:text-sm text-blue-100/90 max-w-xl font-sans leading-relaxed">
              Direct consultation with our resident COREN-certified engineers, full Bill of Quantities (BOQ) review, and turnkey equipment mobilization across Lagos, Abuja, and nationwide industrial corridors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              onClick={onContactClick}
              className="group/btn inline-flex items-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_10px_24px_rgba(237,37,29,0.35)] cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight size={15} weight="bold" className="transform group-hover/btn:translate-x-1.5 transition-transform duration-200" />
            </button>

            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="group/call inline-flex items-center gap-2 bg-white/10 hover:bg-white hover:text-[#071B49] text-white px-6 sm:px-7 py-3.5 sm:py-4 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-widest transition-all duration-300 border border-white/40 backdrop-blur-xs"
            >
              <PhoneCall size={16} weight="bold" className="group-hover/call:scale-110 transition-transform duration-200" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
