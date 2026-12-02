import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, CheckSquare } from '@phosphor-icons/react';
import { PROJECTS } from '../data/topekData';

interface WelcomeSectionProps {
  onImageClick: (image: string, title: string) => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({ onImageClick }) => {
  const showcaseProjects = PROJECTS.slice(0, 3);
  const featured = PROJECTS[0];

  return (
    <section id="about" className="py-20 sm:py-24 lg:py-28 bg-[#F4F6FA] border-b border-[#DCE3EF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Narrative & Credentials */}
          <div className="lg:col-span-6 space-y-7">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Corporate Governance · CAC RC: 1946874
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black uppercase text-[#071B49] font-heading tracking-tight leading-[1.12]">
                ENGINEERING NIGERIA'S <br />
                <span className="text-[#ED251D]">INDUSTRIAL LANDMARKS.</span>
              </h2>
              <div className="w-12 h-1 bg-[#293FAD] mt-4 rounded-full"></div>
            </div>

            <p className="text-sm sm:text-base text-[#17233F] leading-relaxed font-sans">
              <strong className="text-[#071B49]">TOPEK Construction Limited</strong> is an indigenous Nigerian multidisciplinary general contractor. We engineer, procure, and construct heavy industrial complexes, natural gas pipeline infrastructure, reinforced civil structures, and commercial campuses.
            </p>

            <p className="text-sm text-[#65718A] leading-relaxed font-sans">
              Operating nationwide from head offices in Ikeja, Lagos, our in-house inventory of 70+ construction &amp; heavy equipment units — including 30+ owned heavy machines — and senior COREN-certified engineers enable turnkey mobilization without third-party rental delays.
            </p>

            {/* Engineering Standards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                { title: 'COREN Master Engineers', desc: 'Full Nigerian Engineering Regulation' },
                { title: '750,000+ Safe Hours', desc: 'Zero Lost Time Injury (LTI) Record' },
                { title: '30+ Owned Heavy Machines', desc: 'CAT, Sany, IVECO & Howo Fleet', fullWidth: true },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`group/cred bg-white p-4 border border-[#DCE3EF] hover:border-[#293FAD] rounded-xl shadow-[0_4px_16px_rgba(7,27,73,0.04)] hover:shadow-[0_10px_24px_rgba(7,27,73,0.08)] transition-all duration-300 ${
                    item.fullWidth ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <CheckSquare size={18} weight="fill" className="text-[#293FAD] group-hover/cred:text-[#ED251D] shrink-0 group-hover/cred:scale-115 transition-all duration-200" />
                    <span className="text-xs font-bold text-[#071B49] group-hover/cred:text-[#293FAD] uppercase tracking-wide font-heading transition-colors duration-200">{item.title}</span>
                  </div>
                  <p className="text-[11px] text-[#65718A] mt-1 pl-7">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <Link
                to="/who-we-are"
                className="group/btn inline-flex items-center gap-2 bg-[#142B78] hover:bg-[#293FAD] text-white px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all shadow-[0_8px_20px_rgba(20,43,120,0.25)]"
              >
                <span>Corporate Overview</span>
                <ArrowRight size={14} weight="bold" className="transform group-hover/btn:translate-x-1.5 transition-transform duration-200" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 border border-[#293FAD] text-[#142B78] hover:bg-[#142B78] hover:text-white px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors"
              >
                <span>Verified Portfolio</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Architectural Site Composition */}
          <div className="lg:col-span-6 relative">
            {/* Primary Site Photo Feature */}
            <div
              onClick={() => onImageClick(featured.image, featured.title)}
              className="relative rounded-2xl overflow-hidden border border-[#DCE3EF] shadow-[0_16px_40px_rgba(7,27,73,0.14)] group cursor-pointer bg-[#071B49] aspect-4/3"
            >
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/92 via-[#071B49]/30 to-transparent"></div>

              {/* Verified EPC Stamp */}
              <div className="absolute top-4 left-4 bg-[#ED251D] text-white text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-md font-bold shadow-sm">
                FLAGSHIP EPC PROJECT
              </div>

              {/* Bottom Project Legend */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] font-mono uppercase tracking-wider text-blue-200 font-bold">
                  Client: {featured.client}
                </span>
                <h3 className="text-base sm:text-lg font-bold font-heading uppercase text-white mt-0.5 line-clamp-1">
                  {featured.title}
                </h3>
                <p className="text-[11px] text-blue-100/85 mt-1 line-clamp-2">
                  {featured.scope} · {featured.location}
                </p>
              </div>

              {/* Hover Inspect Icon */}
              <div className="absolute inset-0 bg-[#071B49]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 bg-white text-[#142B78] group-hover:bg-[#ED251D] group-hover:text-white rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all duration-300">
                  <Eye size={22} weight="bold" />
                </div>
              </div>
            </div>

            {/* Secondary Site Cards */}
            <div className="hidden sm:grid grid-cols-2 gap-3.5 mt-3.5">
              {showcaseProjects.slice(1, 3).map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => onImageClick(proj.image, proj.title)}
                  className="relative h-28 rounded-xl overflow-hidden border border-[#DCE3EF] bg-[#071B49] group cursor-pointer shadow-xs hover:shadow-md transition-all"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#071B49]/60 group-hover:bg-[#071B49]/40 transition-colors"></div>
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <span className="text-[9px] font-mono uppercase text-blue-200 font-semibold block truncate">{proj.client}</span>
                    <p className="text-xs font-bold truncate font-heading">{proj.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
