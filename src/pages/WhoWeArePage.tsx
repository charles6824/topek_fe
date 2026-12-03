import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CoreValues } from '../components/CoreValues';
import { MissionVisionSection } from '../components/MissionVisionSection';
import { CtaBanner } from '../components/CtaBanner';
import { COMPANY_INFO } from '../data/topekData';
import { HardHat, Truck, FileText, Buildings, ShieldCheck, GearSix, UsersThree, ArrowRight } from '@phosphor-icons/react';

interface WhoWeArePageProps {
  onOpenContact: (service?: string) => void;
}

export const WhoWeArePage: React.FC<WhoWeArePageProps> = ({ onOpenContact }) => {
  const milestones = [
    {
      period: '2022',
      title: 'Corporate Incorporation & Civil Mobilization',
      detail: 'Incorporated under CAC RC: 1946874 as an indigenous multidisciplinary EPC & civil engineering contractor headquartered in Ikeja, Lagos.'
    },
    {
      period: '2022 – 2023',
      title: 'A.A. Rano 22 Storage Tanks & LOBP Plant',
      detail: 'Delivered geotechnical soil stabilization, 22 reinforced concrete tank foundations, and heavy civil works for A.A. Rano Lube Oil Blending Plant.'
    },
    {
      period: '2023 – 2024',
      title: 'BUA Cement 60 MMSCFD PRMS Phase 2',
      detail: 'Completed high-pressure PRMS civil foundations, pipe sleepers, and blast-resistant control buildings in Kalambaina, Sokoto with zero LTI.'
    },
    {
      period: '2024 – 2026',
      title: 'Multi-State Industrial Expansion',
      detail: 'Concurrent execution across Mangal Cement PRMS & Water Supply, Ardagh Nigeria Warehouse, Lindner School Campus, NIPCO Valve Pits, and Global Earth.'
    }
  ];

  const governanceDirectorates = [
    {
      icon: <Buildings size={24} weight="duotone" />,
      title: 'Executive & Project Directorate',
      desc: 'Contract governance, milestone valuations, open-book cost engineering, and direct client steering committee oversight.'
    },
    {
      icon: <HardHat size={24} weight="duotone" />,
      title: 'Civil, Structural & Geomatics',
      desc: 'COREN-registered resident engineers overseeing reinforced concrete casting, steel superstructures, and Leica RTK surveying.'
    },
    {
      icon: <ShieldCheck size={24} weight="duotone" />,
      title: 'QHSE & Regulatory Assurance',
      desc: 'Zero-harm safety enforcement, daily JHA briefings, material test certificate verification, and NUPRC / NipeX compliance.'
    },
    {
      icon: <GearSix size={24} weight="duotone" />,
      title: 'Plant, Fleet & Logistics Yard',
      desc: 'In-house preventive maintenance and rapid interstate mobilization for 30+ construction and heavy equipment units.'
    }
  ];

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="Who We Are &"
        titleAccent="Corporate Identity"
        badge="TIER-ONE NIGERIAN INFRASTRUCTURE BUILDER · RC 1946874"
        subtitle="Indigenous multidisciplinary general contractor delivering heavy civil engineering, industrial processing plants, energy pipeline networks, and commercial landmarks."
        breadcrumbs={[
          { label: 'Company Overview', path: '/who-we-are' },
          { label: 'Who We Are & Identity' }
        ]}
        bgImage="/assets/projects/hero-foundation-works.jpg"
      />

      {/* Main Executive Profile Section */}
      <section className="py-20 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Corporate Governance · CAC RC: {COMPANY_INFO.cacNumber}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight leading-tight">
                PIONEERING NIGERIAN INFRASTRUCTURE <span className="text-[#ED251D]">WITH RIGOR &amp; SCALE.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#17233F] leading-relaxed font-sans">
                {COMPANY_INFO.about}
              </p>

              <p className="text-sm text-[#65718A] leading-relaxed font-sans">
                {COMPANY_INFO.history}
              </p>

              {/* Pillars Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-white border border-[#DCE3EF] flex items-start gap-3.5 shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
                  <div className="w-11 h-11 rounded-xl bg-[#142B78] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <HardHat size={22} weight="duotone" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#071B49] font-heading">
                      100% Indigenous Nigerian Equity
                    </h4>
                    <p className="text-xs text-[#65718A] mt-1 font-sans leading-relaxed">
                      Fully registered under NCDMB / NOGIC guidelines with COREN-certified Nigerian engineering leadership.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#DCE3EF] flex items-start gap-3.5 shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
                  <div className="w-11 h-11 rounded-xl bg-[#ED251D] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Truck size={22} weight="duotone" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#071B49] font-heading">
                      30+ Construction &amp; Heavy Equipment Units
                    </h4>
                    <p className="text-xs text-[#65718A] mt-1 font-sans leading-relaxed">
                      Owned CAT, Sany, IVECO &amp; Howo heavy machines ready for immediate site mobilization.
                    </p>
                  </div>
                </div>
              </div>

              {/* Capability Profile CTA */}
              <div className="pt-2">
                <button
                  onClick={() => onOpenContact('Corporate Capability Profile (PDF) Request')}
                  className="inline-flex items-center gap-2.5 bg-[#142B78] hover:bg-[#293FAD] text-white px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all shadow-sm cursor-pointer"
                >
                  <FileText size={16} weight="bold" />
                  <span>Request Corporate Capability Profile</span>
                  <ArrowRight size={14} weight="bold" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-[0_18px_45px_rgba(7,27,73,0.16)] border border-[#DCE3EF] group bg-[#071B49]">
                <img
                  src="/assets/projects/lindner-school/lindner-building.jpg"
                  alt="TOPEK Construction Project Site"
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 min-h-[390px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/92 via-[#071B49]/25 to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-200">
                      Institutional &amp; Industrial Delivery
                    </span>
                    <h3 className="text-base sm:text-lg font-bold font-heading uppercase text-white">
                      High-Precision Civil &amp; Structural Construction Across Nigeria
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Milestones Timeline */}
      <section className="py-20 bg-white border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
              <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                Execution Track Record
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight">
              GROWTH &amp; DELIVERY <span className="text-[#ED251D]">MILESTONES.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div
                key={m.period}
                className="relative bg-[#F4F6FA] p-6 rounded-2xl border border-[#DCE3EF] hover:border-[#293FAD] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-lg bg-[#142B78] text-white font-mono text-xs font-bold">
                      {m.period}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#ED251D]">0{idx + 1}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#071B49] font-heading leading-snug mb-2">
                    {m.title}
                  </h3>
                  <p className="text-xs text-[#65718A] leading-relaxed font-sans">
                    {m.detail}
                  </p>
                </div>
                <div className="mt-5 h-1 w-10 bg-[#293FAD] group-hover:w-20 group-hover:bg-[#ED251D] rounded-full transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive & Engineering Governance Structure */}
      <section className="py-20 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Organizational Leadership
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight">
                ENGINEERING <span className="text-[#ED251D]">GOVERNANCE DIRECTORATES.</span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#142B78] bg-white px-4 py-2 rounded-xl border border-[#DCE3EF]">
              <UsersThree size={18} weight="duotone" className="text-[#ED251D]" />
              <span>COREN-Led Multidisciplinary Teams</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {governanceDirectorates.map((dir) => (
              <div
                key={dir.title}
                className="bg-white p-6 rounded-2xl border border-[#DCE3EF] hover:border-[#293FAD] shadow-[0_6px_22px_rgba(7,27,73,0.04)] hover:shadow-[0_14px_30px_rgba(7,27,73,0.1)] transition-all space-y-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#E9EEF7] text-[#142B78] group-hover:bg-[#142B78] group-hover:text-white flex items-center justify-center transition-colors">
                  {dir.icon}
                </div>
                <h3 className="text-sm font-black uppercase text-[#071B49] font-heading">
                  {dir.title}
                </h3>
                <p className="text-xs text-[#65718A] leading-relaxed font-sans">
                  {dir.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <CoreValues />

      {/* Mission & Vision */}
      <MissionVisionSection />

      {/* CTA */}
      <CtaBanner onContactClick={() => onOpenContact('Corporate Partnership Inquiry')} />
    </div>
  );
};
