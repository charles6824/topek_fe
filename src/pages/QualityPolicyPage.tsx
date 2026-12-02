import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { Medal, CheckCircle, ShieldCheck, Flask, ClipboardText, Certificate } from '@phosphor-icons/react';

interface QualityPolicyPageProps {
  onOpenContact: (service?: string) => void;
}

export const QualityPolicyPage: React.FC<QualityPolicyPageProps> = ({ onOpenContact }) => {
  const qualityFlow = [
    {
      step: '01',
      icon: <ClipboardText size={22} weight="duotone" />,
      title: 'Material Traceability & MTC Verification',
      description: 'Strict verification of Mill Test Certificates (MTC), batch tracking, and incoming laboratory sampling for all structural steel, rebar, pipes, and fittings.'
    },
    {
      step: '02',
      icon: <Flask size={22} weight="duotone" />,
      title: 'Concrete Slump, Cube & Soil Testing',
      description: '7-day and 28-day concrete cube compressive break audits, slump verification, and geotechnical compaction tests aligned with BS 8110 and Eurocode standards.'
    },
    {
      step: '03',
      icon: <ShieldCheck size={22} weight="duotone" />,
      title: 'Certified Welding & NDT Proofing',
      description: 'Qualified welding procedures backed by Non-Destructive Testing (Radiography, Ultrasonic, Magnetic Particle, Dye Penetrant) and hydrostatic pressure proofing.'
    },
    {
      step: '04',
      icon: <Certificate size={22} weight="duotone" />,
      title: 'Punch-List Closure & As-Built Handover',
      description: 'Joint client walk-throughs, full punch-list resolution, calibrated instrumentation logs, and signed COREN As-Built engineering documentation.'
    }
  ];

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="Quality Assurance &"
        titleAccent="Zero-Defect Standards"
        badge="COREN ENGINEERING RIGOR · BS 8110 · EUROCODE"
        subtitle="Engineering excellence grounded in rigorous material traceability, laboratory concrete & soil verification, certified NDT testing, and continuous inspection."
        breadcrumbs={[
          { label: 'Company Overview', path: '/who-we-are' },
          { label: 'Quality Policy' }
        ]}
        bgImage="/assets/projects/pillar-engineering-quality.jpg"
      />

      <section className="py-20 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Quality Assurance Framework
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight leading-tight">
                DOING IT RIGHT THE FIRST TIME, <span className="text-[#ED251D]">EVERY TIME.</span>
              </h2>

              <div className="border-l-4 border-[#293FAD] pl-5 py-3.5 italic text-[#071B49] text-sm sm:text-base leading-relaxed bg-white rounded-r-xl border border-l-4 border-[#DCE3EF] shadow-2xs font-sans">
                &ldquo;TOPEK Construction Limited is firmly committed to delivering civil, structural, mechanical, and infrastructural projects that consistently meet or exceed our clients&rsquo; technical requirements and statutory engineering codes.&rdquo;
              </div>

              <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans">
                Our quality policy is enforced across every site by resident COREN-registered engineers, independent third-party testing laboratories, and strict hold-point inspections prior to every concrete pour, steel erection, or pipeline hydrotest.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <span className="inline-flex items-center gap-2 bg-white text-[#071B49] px-4 py-2.5 rounded-xl border border-[#DCE3EF] text-xs font-mono font-bold shadow-2xs">
                  <CheckCircle size={16} weight="fill" className="text-[#293FAD]" />
                  COREN REGISTERED PRACTICE
                </span>
                <span className="inline-flex items-center gap-2 bg-white text-[#071B49] px-4 py-2.5 rounded-xl border border-[#DCE3EF] text-xs font-mono font-bold shadow-2xs">
                  <ShieldCheck size={16} weight="fill" className="text-[#ED251D]" />
                  BS 8110 / EUROCODE / ASTM
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#071B49] text-white p-7 sm:p-9 rounded-2xl border border-[#142B78] shadow-xl space-y-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#142B78] border border-white/15 flex items-center justify-center text-white shadow-sm">
                    <Medal size={24} weight="duotone" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-blue-200 font-bold block">
                      Site Control Benchmarks
                    </span>
                    <h3 className="text-lg font-black font-heading uppercase text-white">
                      QA/QC Objectives
                    </h3>
                  </div>
                </div>

                <ul className="space-y-3.5 text-xs sm:text-sm text-blue-100/85 font-sans">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle size={16} weight="fill" className="text-[#ED251D] shrink-0 mt-0.5" />
                    <span>Deliver 100% defect-free welded joints verified via calibrated NDT testing.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle size={16} weight="fill" className="text-[#ED251D] shrink-0 mt-0.5" />
                    <span>Eliminate rework and material wastage through pre-construction constructability reviews.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle size={16} weight="fill" className="text-[#ED251D] shrink-0 mt-0.5" />
                    <span>Ensure 100% calibration traceability for all survey and laboratory instruments.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle size={16} weight="fill" className="text-[#ED251D] shrink-0 mt-0.5" />
                    <span>Achieve full pre-commissioning readiness and prompt milestone sign-offs.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 4-Stage Inspection & Testing Flow */}
          <div className="space-y-6">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#293FAD]">
                End-to-End Site Verification
              </span>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-[#071B49] font-heading mt-1">
                4-STAGE QA/QC <span className="text-[#ED251D]">INSPECTION FLOW.</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {qualityFlow.map((pillar) => (
                <div
                  key={pillar.step}
                  className="bg-white p-6 rounded-2xl border border-[#DCE3EF] shadow-[0_6px_22px_rgba(7,27,73,0.04)] hover:border-[#293FAD] hover:shadow-[0_14px_30px_rgba(7,27,73,0.1)] transition-all space-y-3.5 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#E9EEF7] text-[#142B78] group-hover:bg-[#142B78] group-hover:text-white flex items-center justify-center transition-colors">
                      {pillar.icon}
                    </div>
                    <span className="font-mono text-xs font-extrabold text-[#ED251D] bg-red-50 px-2.5 py-1 rounded-md border border-red-100">
                      STAGE {pillar.step}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-[#071B49] font-heading uppercase leading-snug">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[#65718A] leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner onContactClick={() => onOpenContact('Quality Assurance / QA/QC Consultation')} />
    </div>
  );
};
