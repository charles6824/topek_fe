import React from 'react';
import { COMPANY_INFO } from '../data/topekData';

interface ComplianceStandard {
  code: string;
  body: string;
  scope: string;
}

const STATUTORY_ACCREDITATIONS: ComplianceStandard[] = [
  {
    code: 'COREN Practice Permit',
    body: 'Council for the Regulation of Engineering in Nigeria',
    scope: 'Statutory structural engineering design approval & resident site oversight'
  },
  {
    code: 'NUPRC & NipeX Registered',
    body: 'Nigerian Upstream Petroleum Regulatory Commission',
    scope: 'Authorized major pipeline civil works & heavy facility development'
  }
];

export const MissionVisionSection: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-br from-[#041842] via-[#072154] to-[#051a44] text-white overflow-hidden border-b border-[#0c275e]">
      {/* Subtle Left-Side Architectural Steelwork Silhouette */}
      <div
        className="absolute inset-y-0 left-0 w-full lg:w-3/5 bg-cover bg-center opacity-15 mix-blend-luminosity pointer-events-none select-none"
        style={{
          backgroundImage: 'url("/assets/projects/mangal-cement/WhatsApp Image 2026-10-16 at 2.38.19 PM.jpeg")'
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#041842]/92 via-[#061f50]/82 to-transparent pointer-events-none"></div>

      {/* Right-Side Crane, High-Rise & TOPEK Site Engineers Backdrop */}
      <div className="hidden lg:block absolute inset-y-0 right-0 z-0 pointer-events-none select-none">
        <img
          src="/assets/mission-vision-right.png"
          alt="TOPEK Site Engineers inspecting high-rise structure"
          className="h-full w-auto max-w-none object-cover object-right opacity-95"
        />
      </div>

      {/* Center Vertical Glass Hairline Divider (Desktop) */}
      <div className="hidden lg:block absolute left-1/2 top-12 bottom-16 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent z-10 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column: OUR MISSION. */}
          <div className="space-y-6 lg:pr-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-2 bg-[#ED251D] rounded-[1px]"></div>
                <span className="text-[11px] font-semibold text-white/90 uppercase tracking-[0.22em] font-sans">
                  Purpose & Strategic Mandate
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-black uppercase font-heading tracking-tight leading-none text-white mb-4">
                OUR <span className="text-[#ED251D]">MISSION.</span>
              </h2>

              <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed font-sans max-w-xl">
                {COMPANY_INFO.mission}
              </p>
            </div>

            {/* 4 Glass Pill Mission Key Points */}
            <div className="space-y-3.5 pt-2">
              {COMPANY_INFO.missionPoints.map((point, idx) => {
                const colonIdx = point.indexOf(':');
                const leadText = colonIdx > -1 ? point.slice(0, colonIdx + 1) : '';
                const restText = colonIdx > -1 ? point.slice(colonIdx + 1) : point;

                return (
                  <div
                    key={idx}
                    className="group flex items-center gap-4 p-4 sm:px-5 sm:py-4 rounded-2xl bg-[#15346c]/70 hover:bg-[#1a3e80]/85 backdrop-blur-md border border-white/15 border-t-white/25 hover:border-[#ED251D]/60 shadow-[0_10px_28px_rgba(2,10,30,0.35)] transition-all duration-300"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#ff2c1f] to-[#d5180e] text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-[0_6px_16px_rgba(235,44,31,0.45)] group-hover:scale-105 transition-transform duration-200 font-sans">
                      0{idx + 1}
                    </div>
                    <p className="text-xs sm:text-[13px] text-white/95 uppercase font-sans leading-relaxed tracking-wide">
                      {leadText && <span className="font-extrabold text-white">{leadText}</span>}
                      <span className="font-medium text-white/88">{restText}</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: OUR VISION. & Accreditations Glass Panel */}
          <div className="space-y-6 lg:pl-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-2 bg-[#ED251D] rounded-[1px]"></div>
                <span className="text-[11px] font-semibold text-white/90 uppercase tracking-[0.22em] font-sans">
                  Aspiration & Engineering Rigor
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-black uppercase font-heading tracking-tight leading-none text-white mb-4">
                OUR <span className="text-[#ED251D]">VISION.</span>
              </h2>

              <p className="text-sm sm:text-[15px] text-white/95 leading-relaxed font-sans max-w-lg drop-shadow-[0_2px_8px_rgba(4,24,66,0.85)]">
                {COMPANY_INFO.vision}
              </p>
            </div>

            {/* Statutory Regulatory Accreditations Glass Card with Crimson Header Tab */}
            <div className="pt-2 max-w-[440px] xl:max-w-[465px]">
              {/* Red Tab Header */}
              <div className="inline-block bg-gradient-to-r from-[#ED251D] to-[#d41810] text-white text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] px-4 py-2.5 rounded-t-xl shadow-md">
                Statutory Regulatory Accreditations & Standards:
              </div>

              {/* Glass Panel Body */}
              <div className="rounded-b-2xl rounded-tr-2xl bg-[#0d2552]/88 backdrop-blur-md border border-white/15 border-t-white/25 shadow-[0_18px_45px_rgba(2,10,30,0.5)] divide-y divide-white/15 px-5 py-2">
                {STATUTORY_ACCREDITATIONS.map((std, i) => (
                  <div
                    key={i}
                    className="py-4 first:pt-3.5 last:pb-3.5 flex flex-col justify-between group"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs sm:text-[13px] font-extrabold text-white font-heading uppercase tracking-wide group-hover:text-[#ff6a60] transition-colors">
                        {std.code}
                      </span>
                      <span className="bg-[#b91c1c]/90 border border-[#ff5c52]/40 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-[3px] shrink-0 shadow-xs">
                        VERIFIED
                      </span>
                    </div>
                    <div className="text-xs text-white/80 mt-1 font-medium font-sans">
                      {std.body}
                    </div>
                    <div className="text-[11px] text-white/60 mt-1 font-sans leading-relaxed">
                      {std.scope}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dynamic Angled Accents (White, Brand Crimson & Deep Navy) */}
      <div className="absolute bottom-0 inset-x-0 w-full pointer-events-none overflow-hidden z-20 leading-none">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-9 sm:h-12 lg:h-14 block">
          {/* Bottom-Left White Edge & Crimson Wedge */}
          <polygon points="0,34 250,64 218,64 0,40" fill="#ffffff" />
          <polygon points="0,40 218,64 0,64" fill="#ED251D" />

          {/* Bottom-Right Sweeping White, Crimson & Deep Navy Ribbon */}
          <polygon points="820,64 1440,6 1440,14 862,64" fill="#ffffff" />
          <polygon points="862,64 1440,14 1440,28 935,64" fill="#ED251D" />
          <polygon points="935,64 1440,28 1440,64" fill="#041438" />
        </svg>
      </div>
    </section>
  );
};
