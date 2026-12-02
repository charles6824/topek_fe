import React from 'react';
import { Link } from 'react-router-dom';
import {
  Buildings,
  Compass,
  Users,
  HouseLine,
  Armchair,
  Package,
  Plant,
  Truck,
  ArrowRight,
  CheckCircle
} from '@phosphor-icons/react';
import { DIVISIONS, type DivisionItem } from '../data/topekData';

const divisionIconMap: Record<string, React.ReactNode> = {
  Buildings: <Buildings size={22} weight="duotone" className="text-white" />,
  Compass: <Compass size={22} weight="duotone" className="text-white" />,
  Users: <Users size={22} weight="duotone" className="text-white" />,
  HouseLine: <HouseLine size={22} weight="duotone" className="text-white" />,
  Armchair: <Armchair size={22} weight="duotone" className="text-white" />,
  Package: <Package size={22} weight="duotone" className="text-white" />,
  Plant: <Plant size={22} weight="duotone" className="text-white" />,
  Truck: <Truck size={22} weight="duotone" className="text-white" />,
};

interface ServicesSectionProps {
  onSelectDivision?: (division: DivisionItem) => void;
  limit?: number;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectDivision, limit }) => {
  const displayedDivisions = limit ? DIVISIONS.slice(0, limit) : DIVISIONS;

  return (
    <section
      id="divisions"
      className="py-20 sm:py-24 lg:py-28 bg-white relative border-b border-[#DCE3EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
              <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                Multidisciplinary Synergy · Vertical Integration
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#071B49] uppercase font-heading tracking-tight leading-tight">
              8 INTEGRATED <span className="text-[#ED251D]">ENGINEERING DIVISIONS.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#65718A] font-sans leading-relaxed mt-3">
              From high-tolerance reinforced civil foundations and cross-country gas pipelines to turnkey property development, bespoke interior fit-outs, and heavy machinery logistics.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-2.5 rounded-full border border-[#ED251D]/50 text-[#ED251D] hover:bg-[#ED251D] hover:text-white text-xs font-bold uppercase tracking-wider transition-all shrink-0"
          >
            <span>View All Services</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        {/* Divisions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedDivisions.map((div) => (
            <div
              key={div.id}
              onClick={() => onSelectDivision && onSelectDivision(div)}
              className="bg-white rounded-2xl overflow-hidden border border-[#DCE3EF] hover:border-[#293FAD] shadow-[0_6px_22px_rgba(7,27,73,0.05)] hover:shadow-[0_18px_36px_rgba(7,27,73,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Division Image Header */}
                <div className="relative h-44 overflow-hidden bg-[#071B49]">
                  <img
                    src={div.image}
                    alt={div.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/70 via-transparent to-transparent"></div>

                  {/* Division Index Pill */}
                  <div className="absolute top-3 right-3 bg-[#071B49]/90 backdrop-blur-xs text-white text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md tracking-wider uppercase border border-white/15">
                    DIV 0{div.number}
                  </div>

                  {/* Royal-Blue Icon Badge anchored bottom-left (matching brand design) */}
                  <div className="absolute bottom-3 left-3 w-11 h-11 bg-[#142B78] group-hover:bg-[#ED251D] border border-white/25 rounded-xl flex items-center justify-center shadow-md transform group-hover:scale-105 transition-all duration-300">
                    {divisionIconMap[div.icon] || <Buildings size={20} weight="bold" className="text-white" />}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#071B49] group-hover:text-[#293FAD] transition-colors font-heading leading-snug line-clamp-2">
                    {div.title}
                  </h3>
                  <p className="text-[10px] font-mono font-bold text-[#293FAD] uppercase tracking-wider mt-1.5 mb-2.5 line-clamp-1">
                    {div.subtitle}
                  </p>
                  <p className="text-xs text-[#65718A] leading-relaxed line-clamp-3 mb-4 font-sans">
                    {div.shortDescription}
                  </p>

                  {/* Capabilities snippet */}
                  <div className="space-y-1.5 pt-3 border-t border-[#E9EEF7]">
                    {div.capabilities.slice(0, 2).map((cap, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-[#17233F] font-medium">
                        <CheckCircle size={13} weight="fill" className="text-[#293FAD] group-hover:text-[#ED251D] shrink-0 transition-colors" />
                        <span className="truncate">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="px-5 py-3.5 bg-[#F4F6FA] border-t border-[#DCE3EF] flex items-center justify-between text-xs font-bold text-[#142B78] group-hover:text-[#ED251D] uppercase tracking-wider transition-colors">
                <Link to={div.link} className="flex items-center justify-between w-full">
                  <span>Explore Division</span>
                  <ArrowRight size={14} weight="bold" className="text-[#ED251D] transform group-hover:translate-x-1.5 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {limit && (
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="group/btn inline-flex items-center gap-2 bg-[#142B78] hover:bg-[#293FAD] text-white px-8 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all shadow-[0_8px_20px_rgba(20,43,120,0.22)]"
            >
              <span>Inspect Detailed Technical Capabilities</span>
              <ArrowRight size={14} weight="bold" className="transform group-hover/btn:translate-x-1.5 transition-transform duration-200" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
