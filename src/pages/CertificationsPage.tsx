import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { CERTIFICATIONS } from '../data/topekData';
import { Certificate, CheckCircle, ShieldCheck, FileText } from '@phosphor-icons/react';

interface CertificationsPageProps {
  onOpenContact: (service?: string) => void;
}

export const CertificationsPage: React.FC<CertificationsPageProps> = ({ onOpenContact }) => {
  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="Regulatory Accreditations &"
        titleAccent="Statutory Licenses"
        badge="COREN · NUPRC · NIPEX · NCDMB (NOGIC)"
        subtitle="Fully licensed, pre-qualified, and registered with Nigeria's foremost engineering, oil & gas, and industrial regulatory authorities."
        breadcrumbs={[{ label: 'Certifications & Accreditations' }]}
        bgImage="/assets/projects/mangal-prms-station.jpg"
      />

      <section className="py-20 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mb-14">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
              <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                Statutory Compliance Matrix
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight leading-tight">
              LICENSES, PERMITS &amp; <span className="text-[#ED251D]">STATUTORY STANDING.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#65718A] font-sans leading-relaxed mt-3">
              TOPEK Construction Limited operates with full statutory compliance across Federal and State regulatory bodies overseeing oil, gas, manufacturing, civil engineering, and infrastructure operations in Nigeria.
            </p>
          </div>

          {/* 4 Verified Statutory Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={idx}
                className="bg-white p-7 rounded-2xl border border-[#DCE3EF] shadow-[0_6px_22px_rgba(7,27,73,0.05)] hover:border-[#293FAD] hover:shadow-[0_16px_36px_rgba(7,27,73,0.12)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#E9EEF7] text-[#142B78] px-3 py-1 rounded-md border border-[#DCE3EF]">
                      {cert.category}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#142B78] group-hover:bg-[#ED251D] text-white flex items-center justify-center transition-colors shadow-xs">
                      <Certificate size={20} weight="duotone" />
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-[#071B49] group-hover:text-[#293FAD] transition-colors font-heading uppercase mb-3 leading-snug">
                    {cert.title}
                  </h3>

                  <div className="p-3 bg-[#F4F6FA] border border-[#DCE3EF] rounded-xl font-mono text-xs font-bold text-[#142B78] mb-4">
                    REF: {cert.number}
                  </div>

                  <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E9EEF7] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-mono font-bold">
                    <CheckCircle size={15} weight="fill" className="text-emerald-600 shrink-0" />
                    <span>Active &amp; Verified</span>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-[#293FAD] uppercase bg-[#E9EEF7] px-2 py-0.5 rounded">
                    Good Standing
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Compliance Assurance Box */}
          <div className="mt-14 bg-[#071B49] text-white p-8 sm:p-12 rounded-2xl border border-[#142B78] shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-left max-w-2xl">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#ED251D]" weight="fill" />
                <span className="font-mono text-xs uppercase tracking-widest text-blue-200 font-bold">
                  Tender &amp; Bidding Support
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-heading uppercase text-white tracking-tight">
                Require Verified Pre-Qualification Documents?
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed font-sans">
                We provide certified copies of our COREN permits, NipeX joint qualification slips, NUPRC permits, NCDMB registration, audited financial statements, and HSE manuals for corporate bidding consortiums.
              </p>
            </div>

            <button
              onClick={() => onOpenContact('Tender / Certification Pack Request')}
              className="bg-[#ED251D] hover:bg-[#C91D18] text-white px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider font-heading transition-colors shadow-sm shrink-0 cursor-pointer flex items-center gap-2"
            >
              <FileText size={16} weight="bold" />
              <span>Request Compliance Pack</span>
            </button>
          </div>
        </div>
      </section>

      <CtaBanner onContactClick={() => onOpenContact('Compliance & Certification')} />
    </div>
  );
};
