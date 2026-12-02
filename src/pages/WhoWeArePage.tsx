import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CoreValues } from '../components/CoreValues';
import { MissionVisionSection } from '../components/MissionVisionSection';
import { DeliveryMethodology } from '../components/DeliveryMethodology';
import { CtaBanner } from '../components/CtaBanner';
import { COMPANY_INFO, DIVISIONS } from '../data/topekData';
import { HardHat, Truck } from '@phosphor-icons/react';

interface WhoWeArePageProps {
  onOpenContact: (service?: string) => void;
}

export const WhoWeArePage: React.FC<WhoWeArePageProps> = ({ onOpenContact }) => {
  return (
    <div>
      <PageBanner
        title="Who We Are &"
        titleAccent="Corporate Identity"
        badge="TIER-ONE NIGERIAN INFRASTRUCTURE BUILDER · RC 1946874"
        subtitle="Indigenous multidisciplinary general contractor delivering heavy civil engineering, industrial processing plants, energy pipeline networks, and commercial landmarks."
        breadcrumbs={[
          { label: 'Company Overview', path: '/who-we-are' },
          { label: 'Who We Are & Identity' }
        ]}
        bgImage="/assets/projects/hero-pipeline-sunset.png"
      />

      {/* Main Profile Section */}
      <section className="py-20 sm:py-28 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#ED251D]"></div>
                <span className="font-mono text-[11px] font-semibold text-[#293FAD] uppercase tracking-[0.2em]">
                  Corporate Governance · CAC RC: {COMPANY_INFO.cacNumber}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight leading-tight">
                PIONEERING NIGERIAN INFRASTRUCTURE WITH RIGOR & SCALE.
              </h2>
              <div className="w-12 h-1 bg-[#ED251D]"></div>

              <p className="text-sm sm:text-base text-[#65718A] leading-relaxed font-sans">
                {COMPANY_INFO.about}
              </p>

              <p className="text-sm text-[#65718A] leading-relaxed font-sans">
                {COMPANY_INFO.history}
              </p>

              {/* Pillars Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xs bg-white border border-[#DCE3EF] flex items-start gap-3 shadow-2xs">
                  <div className="p-2.5 rounded-xs bg-[#E9EEF7] text-[#ED251D] shrink-0 border border-[#DCE3EF]">
                    <HardHat size={22} weight="fill" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#071B49] font-heading">
                      100% Indigenous Nigerian Equity
                    </h4>
                    <p className="text-xs text-[#71717a] mt-1 font-sans">
                      Fully registered under NCDMB / NOGIC guidelines with Nigerian engineering leadership.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xs bg-white border border-[#DCE3EF] flex items-start gap-3 shadow-2xs">
                  <div className="p-2.5 rounded-xs bg-[#E9EEF7] text-[#071B49] shrink-0 border border-[#DCE3EF]">
                    <Truck size={22} weight="fill" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#071B49] font-heading">
                      Owned Fleet (70+ Units)
                    </h4>
                    <p className="text-xs text-[#71717a] mt-1 font-sans">
                      Heavy excavators, 100T cranes, batching plants, and lowbeds ready for immediate site mobilization.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#DCE3EF] group bg-[#071B49]">
                <img
                  src="/assets/projects/lindner-school/lindner-building.jpg"
                  alt="TOPEK Construction Project Site"
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 min-h-[380px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/92 via-[#071B49]/30 to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-200">
                      Institutional Campus
                    </span>
                    <h3 className="text-base sm:text-lg font-bold font-heading uppercase text-white">
                      High-Precision Civil & Structural Construction Across Nigeria
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Stage Delivery Framework */}
      <DeliveryMethodology />

      {/* Core Values */}
      <CoreValues />

      {/* Mission & Vision */}
      <MissionVisionSection />

      {/* 8 Divisions Grid Preview */}
      <section className="py-16 sm:py-24 bg-[#F4F6FA] border-t border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 bg-[#ED251D]"></div>
              <span className="font-mono text-[11px] font-semibold text-[#293FAD] uppercase tracking-[0.2em]">
                Multidisciplinary Vertical Integration
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#071B49] font-heading">
              8 Specialized Divisions
            </h2>
            <div className="w-12 h-1 bg-[#ED251D] mt-3"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DIVISIONS.map((d) => (
              <div key={d.id} className="bg-white p-5 rounded-xs border border-[#DCE3EF] hover:border-[#071B49] shadow-2xs transition-colors">
                <span className="text-[10px] font-mono font-bold text-[#293FAD] block mb-1">
                  DIVISION 0{d.number}
                </span>
                <h4 className="text-sm font-bold text-[#071B49] font-heading mb-1 truncate">
                  {d.title}
                </h4>
                <p className="text-xs text-[#65718A] line-clamp-2 font-sans">
                  {d.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner onContactClick={() => onOpenContact('Corporate Partnership Inquiry')} />
    </div>
  );
};
