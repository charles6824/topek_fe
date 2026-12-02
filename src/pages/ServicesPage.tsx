import React, { useState } from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { DIVISIONS, PROJECTS, type DivisionItem, type ProjectItem } from '../data/topekData';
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
  MagnifyingGlass,
  CheckCircle,
  FileText,
  X,
  Images
} from '@phosphor-icons/react';

const iconMap: Record<string, React.ReactNode> = {
  Buildings: <Buildings size={26} weight="duotone" className="text-white" />,
  Compass: <Compass size={26} weight="duotone" className="text-white" />,
  Users: <Users size={26} weight="duotone" className="text-white" />,
  HouseLine: <HouseLine size={26} weight="duotone" className="text-white" />,
  Armchair: <Armchair size={26} weight="duotone" className="text-white" />,
  Package: <Package size={26} weight="duotone" className="text-white" />,
  Plant: <Plant size={26} weight="duotone" className="text-white" />,
  Truck: <Truck size={26} weight="duotone" className="text-white" />,
};

interface ServicesPageProps {
  onOpenContact: (division?: string) => void;
  onSelectDivision?: (division: DivisionItem) => void;
  onProjectSelect?: (project: ProjectItem) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenContact,
  onSelectDivision,
  onProjectSelect
}) => {
  const [search, setSearch] = useState('');

  const filteredDivisions = DIVISIONS.filter(
    (d) =>
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
      d.fullDescription.toLowerCase().includes(search.toLowerCase()) ||
      d.capabilities.some((c) => c.toLowerCase().includes(search.toLowerCase()))
  );

  const jumpToDivision = (slug: string) => {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="8 Integrated Divisions &"
        titleAccent="Specialist Engineering Trades"
        badge="COMPREHENSIVE TECHNICAL DIRECTORY · RC 1946874"
        subtitle="Multidisciplinary civil engineering, architectural geomatics, industrial gas networks, real estate development, and overland heavy haulage."
        breadcrumbs={[{ label: 'Our 8 Divisions' }]}
        bgImage="/assets/projects/ardagh-warehouse-gallery.jpg"
      />

      {/* Sticky Quick-Jump Division Navigation Bar */}
      <div className="sticky top-[62px] sm:top-[66px] z-30 bg-white/95 backdrop-blur-md border-b border-[#DCE3EF] shadow-[0_4px_14px_rgba(7,27,73,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#65718A] shrink-0 mr-1">
              Jump to:
            </span>
            {DIVISIONS.map((d) => (
              <button
                key={d.id}
                onClick={() => jumpToDivision(d.slug)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F6FA] hover:bg-[#142B78] text-[#071B49] hover:text-white border border-[#DCE3EF] hover:border-[#142B78] text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer shrink-0"
              >
                <span className="font-mono text-[10px] text-[#ED251D] group-hover:text-white">0{d.number}</span>
                <span>{d.title.split('&')[0].trim()}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-16 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#DCE3EF]">
            <div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Comprehensive Technical Directory · RC 1946874
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight">
                SPECIALIZED <span className="text-[#ED251D]">SERVICE DIVISIONS.</span>
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search divisions & capabilities..."
                className="w-full text-xs pl-9 pr-9 py-3 rounded-xl border border-[#DCE3EF] focus:outline-none focus:border-[#293FAD] bg-white shadow-2xs text-[#17233F]"
              />
              <MagnifyingGlass size={16} weight="bold" className="absolute left-3 top-3.5 text-[#293FAD]" />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-3.5 text-[#65718A] hover:text-[#071B49] transition-colors cursor-pointer"
                >
                  <X size={14} weight="bold" />
                </button>
              )}
            </div>
          </div>

          {/* 8 Divisions Detailed Editorial Cards */}
          <div className="space-y-10">
            {filteredDivisions.map((div, index) => {
              const isEven = index % 2 === 1;
              const relatedProjects = PROJECTS.filter(
                (p) => (p.division || '').toLowerCase() === div.title.toLowerCase()
              ).slice(0, 3);

              return (
                <div
                  key={div.id}
                  id={div.slug}
                  className="scroll-mt-36 bg-white rounded-2xl overflow-hidden border border-[#DCE3EF] hover:border-[#293FAD] shadow-[0_8px_28px_rgba(7,27,73,0.06)] hover:shadow-[0_18px_42px_rgba(7,27,73,0.12)] transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Visual Project Image */}
                    <div className={`lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] bg-[#071B49] overflow-hidden group ${isEven ? 'lg:order-2' : ''}`}>
                      <img
                        src={div.image}
                        alt={div.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/92 via-[#071B49]/25 to-transparent"></div>

                      <div className="absolute top-4 left-4 bg-[#071B49]/90 backdrop-blur-xs text-white text-xs font-mono font-bold px-3 py-1 rounded-lg border border-white/15">
                        DIVISION 0{div.number}
                      </div>

                      <div className="absolute bottom-5 inset-x-5 text-white">
                        <span className="text-[10px] font-mono font-bold text-blue-200 uppercase tracking-wider block">
                          Operational Portfolio
                        </span>
                        <h4 className="text-sm font-bold truncate font-heading mt-0.5">{div.subtitle}</h4>
                      </div>
                    </div>

                    {/* Narrative & Capabilities */}
                    <div className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between ${isEven ? 'lg:order-1' : ''}`}>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-[#142B78] text-white flex items-center justify-center shadow-sm shrink-0">
                            {iconMap[div.icon] || <Buildings size={24} weight="bold" />}
                          </div>
                          <div>
                            <span className="text-[11px] font-mono font-bold text-[#293FAD] uppercase tracking-wider block">
                              {div.subtitle}
                            </span>
                            <h3 className="text-xl sm:text-2xl font-black text-[#071B49] font-heading">
                              {div.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans">
                          {div.fullDescription}
                        </p>

                        {/* Capabilities Checklist */}
                        <div className="pt-2">
                          <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#293FAD] mb-2.5">
                            Specialist Technical Capabilities:
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {div.capabilities.map((cap, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#17233F] bg-[#F4F6FA] p-3 rounded-xl border border-[#DCE3EF]">
                                <CheckCircle size={15} weight="fill" className="text-[#293FAD] shrink-0" />
                                <span>{cap}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Related Executed Projects Proof Chips */}
                        {relatedProjects.length > 0 && (
                          <div className="pt-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#65718A] block mb-2">
                              Verified Projects Delivered Under This Division:
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {relatedProjects.map((proj) => (
                                <button
                                  key={proj.id}
                                  type="button"
                                  onClick={() => onProjectSelect && onProjectSelect(proj)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E9EEF7] hover:bg-[#142B78] text-[#142B78] hover:text-white text-[11px] font-bold transition-colors cursor-pointer border border-[#DCE3EF]"
                                >
                                  <Images size={13} weight="bold" className="text-[#ED251D]" />
                                  <span className="max-w-[220px] truncate">{proj.title}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Card Footer Actions */}
                      <div className="pt-6 mt-6 border-t border-[#E9EEF7] flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => onOpenContact(`Inquiry: Division ${div.number} - ${div.title}`)}
                          className="inline-flex items-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white text-xs font-bold uppercase tracking-widest px-5 py-3 rounded-lg transition-colors shadow-sm cursor-pointer"
                        >
                          <FileText size={15} weight="bold" />
                          <span>Request Division RFQ</span>
                        </button>

                        <button
                          onClick={() => onSelectDivision && onSelectDivision(div)}
                          className="text-xs font-bold text-[#142B78] hover:text-[#ED251D] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <span>Detailed Specifications</span>
                          <ArrowRight size={14} weight="bold" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner onContactClick={() => onOpenContact('General Divisions Consultation')} />
    </div>
  );
};
