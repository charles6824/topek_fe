import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { ShieldCheck, Heartbeat, CheckCircle, Warning, FirstAid, FileText } from '@phosphor-icons/react';

interface HsePolicyPageProps {
  onOpenContact: (service?: string) => void;
}

export const HsePolicyPage: React.FC<HsePolicyPageProps> = ({ onOpenContact }) => {
  const scorecard = [
    { value: '750,000+', label: 'Safe Man-Hours Logged', sub: 'Zero Lost Time Injury (LTI)' },
    { value: '0', label: 'Fatalities & Major Spills', sub: 'Across All Active Corridors' },
    { value: '100%', label: 'Daily JHA & PTW Audits', sub: 'Mandatory Pre-Task Briefings' },
    { value: '100%', label: 'Stop-Work Authority', sub: 'Empowered Site-Wide Protocol' },
  ];

  const policyRules = [
    {
      title: 'Zero Incident Philosophy',
      desc: 'All industrial accidents, work-related illnesses, and environmental spills are preventable through proactive risk assessments and safe systems of work.'
    },
    {
      title: 'Strict Permit To Work (PTW)',
      desc: 'No high-risk operations including hot works, confined space entry, lifting, or electrical isolation proceed without signed permits and toolbox briefings.'
    },
    {
      title: 'Environmental Stewardship',
      desc: 'Rigorous waste segregation, containment of hazardous effluents, oil spill mitigation kits, and full restoration of pipeline rights-of-way (ROW).'
    },
    {
      title: 'Mandatory PPE Compliance',
      desc: 'Strict enforcement of certified flame-retardant coveralls, steel-toe boots, hard hats, safety glasses, and multi-gas detectors for all personnel.'
    },
    {
      title: 'Stop Work Authority',
      desc: 'Every team member, irrespective of rank, is empowered and mandated to halt any activity deemed unsafe or non-compliant.'
    },
    {
      title: 'Emergency Preparedness',
      desc: 'Regular mock drills, fully stocked first-aid stations, qualified site medics, and immediate coordination with emergency services.'
    }
  ];

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="Health, Safety & Environment"
        titleAccent="Zero Incident Culture"
        badge="750,000+ LTI-FREE SAFE MAN-HOURS"
        subtitle="Our foundational commitment to safeguarding personnel, preserving the environment, and zero compromise on safety across all Nigerian sites."
        breadcrumbs={[
          { label: 'Company Overview', path: '/who-we-are' },
          { label: 'HSE Policy' }
        ]}
        bgImage="/assets/projects/pillar-environment-zero-harm.jpg"
      />

      {/* HSE Live Scorecard Strip */}
      <section className="py-10 bg-white border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {scorecard.map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-2xl bg-[#F4F6FA] border border-[#DCE3EF] text-center sm:text-left"
              >
                <div className="text-2xl sm:text-3xl font-black text-[#142B78] font-heading">
                  {item.value}
                </div>
                <div className="text-xs font-bold uppercase text-[#071B49] tracking-wide mt-1">
                  {item.label}
                </div>
                <div className="text-[11px] text-[#65718A] font-mono mt-0.5">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Statement */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Statutory HSE Mandate
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight leading-tight">
                SAFETY IS AN INTEGRAL <span className="text-[#ED251D]">ENGINEERING DISCIPLINE.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#65718A] leading-relaxed font-sans mt-3">
                It is the primary policy of TOPEK Construction Limited to execute all construction, heavy civil, pipeline installation, and project management operations ensuring that the health, safety, and welfare of our workforce, host communities, and stakeholders are safeguarded without exception.
              </p>
            </div>

            <button
              onClick={() => onOpenContact('HSE Manual & Safety Policy Document Request')}
              className="inline-flex items-center gap-2 self-start lg:self-auto bg-[#142B78] hover:bg-[#293FAD] text-white px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0 shadow-sm"
            >
              <FileText size={15} weight="bold" />
              <span>Request HSE Policy Pack</span>
            </button>
          </div>

          {/* 3 Core HSE Pillars (High Contrast Royal-Blue / Crimson / Navy) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 mb-16">
            <div className="bg-[#071B49] text-white p-8 rounded-2xl border border-[#142B78] shadow-lg space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#142B78] border border-white/15 flex items-center justify-center text-[#ff6b63]">
                <Heartbeat size={28} weight="duotone" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-blue-200 uppercase tracking-wider font-bold">Pillar 01</span>
                <h3 className="text-lg font-black uppercase font-heading text-white">
                  Occupational Health
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed font-sans">
                Ensuring work environments are ergonomically sound and free from respiratory, toxic gas, or noise hazards through regular medical surveillance and industrial hygiene monitoring.
              </p>
            </div>

            <div className="bg-[#ED251D] text-white p-8 rounded-2xl shadow-lg space-y-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-white">
                <ShieldCheck size={28} weight="duotone" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-red-100 uppercase tracking-wider font-bold">Pillar 02</span>
                <h3 className="text-lg font-black uppercase font-heading text-white">
                  Operational Safety
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-red-50/90 leading-relaxed font-sans">
                Executing rigorous Job Hazard Analyses (JHA), certified lifting tackle inspections, calibrated gas detection arrays, and comprehensive daily pre-job safety briefings.
              </p>
            </div>

            <div className="bg-[#142B78] text-white p-8 rounded-2xl border border-[#293FAD]/60 shadow-lg space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#071B49] border border-white/15 flex items-center justify-center text-emerald-400">
                <FirstAid size={28} weight="duotone" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-blue-200 uppercase tracking-wider font-bold">Pillar 03</span>
                <h3 className="text-lg font-black uppercase font-heading text-white">
                  Environmental Integrity
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed font-sans">
                Promoting sustainable resource management, zero unauthorized discharge into water bodies, safe chemical containment, and rapid hydrocarbon containment systems.
              </p>
            </div>
          </div>

          {/* Golden Safety Rules Grid */}
          <div className="border border-[#DCE3EF] rounded-2xl p-7 sm:p-10 bg-white shadow-[0_8px_28px_rgba(7,27,73,0.05)]">
            <div className="max-w-2xl mb-8">
              <div className="flex items-center gap-2 mb-2">
                <Warning size={16} className="text-[#ED251D]" weight="fill" />
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-widest">
                  Standard Operating Procedures
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-[#071B49] font-heading">
                Operational Safety Protocols
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {policyRules.map((rule, idx) => (
                <div key={idx} className="bg-[#F4F6FA] p-6 rounded-xl border border-[#DCE3EF] hover:border-[#293FAD] transition-colors space-y-2">
                  <div className="flex items-center gap-2 text-xs font-black uppercase text-[#071B49] font-heading">
                    <CheckCircle size={16} weight="fill" className="text-[#293FAD] shrink-0" />
                    <span>{rule.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans">
                    {rule.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner onContactClick={() => onOpenContact('HSE Compliance / Project Safety')} />
    </div>
  );
};
