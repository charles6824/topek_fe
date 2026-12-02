import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  HardHat,
  GearSix,
  ShieldCheck,
  Wrench
} from '@phosphor-icons/react';
import { HERO_SLIDES, COMPANY_INFO } from '../data/topekData';

export const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div
      className="relative w-full bg-[#071B49] select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Hero Visual Container */}
      <div className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[660px] overflow-hidden flex items-center">
        {/* Slides with 5-Second Automatic Fade In / Out */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === current;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Background Image with Royal-Blue Corporate Overlay */}
              <div
                className={`absolute inset-0 bg-cover bg-center transition-transform duration-7000 ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
                style={{ backgroundImage: `url("${slide.image}")` }}
              >
                {/* Royal-blue & deep-navy left gradient for high readability and brand alignment */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#071B49]/94 via-[#142B78]/72 to-[#071B49]/25"></div>
                <div className="absolute inset-0 bg-[#071B49]/15"></div>
              </div>

              {/* Slide Content Layout */}
              <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-16 sm:py-20">
                {/* Left Column: Headings & CTAs */}
                <div
                  className={`max-w-xl lg:max-w-2xl transform transition-all duration-700 delay-150 ${
                    isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  {/* Eyebrow Tag with Red Accent */}
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <span className="w-6 h-1 bg-[#ED251D] inline-block rounded-full"></span>
                    <span className="font-sans text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] text-blue-100">
                      {slide.lead || 'BUILDING A STRONGER TOMORROW'}
                    </span>
                  </div>

                  {/* Main Headline */}
                  <h1 className="text-3xl sm:text-5xl lg:text-[60px] font-extrabold tracking-tight leading-[1.08] font-sans text-white">
                    <span>{slide.highlight}</span>
                    <br />
                    <span className="text-[#ED251D]">{slide.sub}</span>
                  </h1>

                  {/* Scope Paragraph */}
                  <p className="text-sm sm:text-base text-blue-100/90 mt-4 mb-7 font-normal leading-relaxed max-w-lg">
                    {slide.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3.5">
                    <Link
                      to={slide.ctaPath}
                      className="group/btn inline-flex items-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white font-bold text-xs sm:text-sm tracking-wider uppercase px-6 sm:px-7 py-3.5 rounded-lg shadow-[0_10px_24px_rgba(237,37,29,0.35)] transition-all duration-200"
                    >
                      <span>{slide.ctaText}</span>
                      <ArrowRight size={15} weight="bold" className="transform group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                    </Link>

                    <Link
                      to={slide.secondaryCtaPath || '/contact'}
                      className="inline-flex items-center gap-2 bg-[#071B49]/55 hover:bg-white hover:text-[#071B49] text-white font-bold text-xs sm:text-sm tracking-wider uppercase px-6 sm:px-7 py-3.5 rounded-lg border border-white/40 backdrop-blur-xs transition-all duration-200"
                    >
                      <span>{slide.secondaryCtaText || 'REQUEST CONSULTATION'}</span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Floating Deep-Navy Feature Card */}
                <div className="hidden lg:flex w-64 xl:w-72 bg-[#071B49]/88 backdrop-blur-md rounded-2xl p-6 border border-white/15 shadow-[0_20px_50px_rgba(7,27,73,0.45)] flex-col space-y-5 shrink-0">
                  <Link
                    to="/services#construction-civil-engineering"
                    className="flex items-center gap-3.5 pb-4 border-b border-white/15 text-white group/item hover:translate-x-1 transition-transform"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#293FAD]/55 border border-white/15 flex items-center justify-center text-white shrink-0 group-hover/item:bg-[#ED251D] group-hover/item:border-[#ED251D] group-hover/item:scale-110 transition-all duration-300">
                      <HardHat size={22} weight="duotone" />
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-bold uppercase tracking-wider text-white block group-hover/item:text-blue-200 transition-colors">
                        CIVIL
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-white block group-hover/item:text-blue-200 transition-colors">
                        ENGINEERING
                      </span>
                    </div>
                  </Link>

                  <Link
                    to="/services"
                    className="flex items-center gap-3.5 pb-4 border-b border-white/15 text-white group/item hover:translate-x-1 transition-transform"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#293FAD]/55 border border-white/15 flex items-center justify-center text-white shrink-0 group-hover/item:bg-[#ED251D] group-hover/item:border-[#ED251D] group-hover/item:scale-110 transition-all duration-300">
                      <Wrench size={22} weight="duotone" />
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-bold uppercase tracking-wider text-white block group-hover/item:text-blue-200 transition-colors">
                        PIPELINE
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-white block group-hover/item:text-blue-200 transition-colors">
                        CONSTRUCTION
                      </span>
                    </div>
                  </Link>

                  <Link
                    to="/services"
                    className="flex items-center gap-3.5 pb-4 border-b border-white/15 text-white group/item hover:translate-x-1 transition-transform"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#293FAD]/55 border border-white/15 flex items-center justify-center text-white shrink-0 group-hover/item:bg-[#ED251D] group-hover/item:border-[#ED251D] group-hover/item:scale-110 transition-all duration-300">
                      <GearSix size={22} weight="duotone" />
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-bold uppercase tracking-wider text-white block group-hover/item:text-blue-200 transition-colors">
                        EPC
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-white block group-hover/item:text-blue-200 transition-colors">
                        SOLUTIONS
                      </span>
                    </div>
                  </Link>

                  <Link
                    to="/hse-policy"
                    className="flex items-center gap-3.5 text-white group/item hover:translate-x-1 transition-transform"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#293FAD]/55 border border-white/15 flex items-center justify-center text-white shrink-0 group-hover/item:bg-[#ED251D] group-hover/item:border-[#ED251D] group-hover/item:scale-110 transition-all duration-300">
                      <ShieldCheck size={22} weight="duotone" />
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-bold uppercase tracking-wider text-white block group-hover/item:text-blue-200 transition-colors">
                        SAFETY &
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-white block group-hover/item:text-blue-200 transition-colors">
                        QUALITY FIRST
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* Slide Indicator Dots Centered at Bottom */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                current === idx ? 'w-8 bg-[#ED251D]' : 'w-2 bg-white/45 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        {/* Subtle Brand Red Bottom-Left Diagonal Transition Accent */}
        <div className="absolute bottom-0 left-0 w-72 sm:w-96 pointer-events-none z-20 leading-none">
          <svg viewBox="0 0 400 26" preserveAspectRatio="none" className="w-full h-4 sm:h-5 block">
            <polygon points="0,0 240,26 0,26" fill="#ED251D" />
          </svg>
        </div>
      </div>

      {/* Royal-Blue Trust & Statistics Strip Docked at Bottom */}
      <div className="w-full bg-gradient-to-r from-[#071B49] via-[#142B78] to-[#071B49] border-t border-white/15 py-6 px-4 sm:px-6 lg:px-8 shadow-md">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {COMPANY_INFO.stats.map((stat, i) => {
            const words = stat.label.split(' ');
            const mid = Math.ceil(words.length / 2);
            const line1 = words.slice(0, mid).join(' ');
            const line2 = words.slice(mid).join(' ');

            return (
              <div
                key={i}
                className="pt-3 sm:pt-0 sm:px-4 flex items-center justify-center gap-3.5 first:pl-0 last:pr-0"
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight shrink-0">
                  {stat.value}
                </span>
                <div className="text-[10px] sm:text-[11px] font-bold text-blue-100 uppercase tracking-wider leading-tight text-left">
                  <span>{line1}</span>
                  {line2 && <span className="block text-blue-200/80 mt-0.5">{line2}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
