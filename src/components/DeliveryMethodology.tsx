import React, { useState } from 'react';
import {
  ChatCircleDots,
  Blueprint,
  FileText,
  Truck,
  Hammer,
  CheckCircle,
  CaretRight,
  ShieldCheck
} from '@phosphor-icons/react';
import { DELIVERY_STAGES } from '../data/topekData';

const stageIcons: Record<string, React.ReactNode> = {
  ChatCircleDots: <ChatCircleDots size={24} weight="fill" />,
  Blueprint: <Blueprint size={24} weight="fill" />,
  FileText: <FileText size={24} weight="fill" />,
  Truck: <Truck size={24} weight="fill" />,
  Hammer: <Hammer size={24} weight="fill" />,
  CheckCircle: <CheckCircle size={24} weight="fill" />,
};

export const DeliveryMethodology: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);
  const current = DELIVERY_STAGES[activeStage];

  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#071B49] text-white relative border-b border-[#142B78]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
            <span className="font-mono text-[11px] font-bold text-blue-200 uppercase tracking-[0.2em]">
              Turnkey Project Execution Framework · Governance
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase font-heading tracking-tight leading-tight text-white">
            6-STAGE PROJECT <span className="text-[#ED251D]">GOVERNANCE ROADMAP.</span>
          </h2>
          <p className="text-sm sm:text-base text-blue-100/80 font-sans leading-relaxed mt-3">
            Our systematic engineering governance eliminates cost overruns, safety incidents, and schedule drift through stringent gate sign-offs from initial soil mechanics to warranty aftercare.
          </p>
        </div>

        {/* Step Selector Horizontal Flow (Royal Blue inactive, Brand Red active) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8">
          {DELIVERY_STAGES.map((stage, idx) => {
            const isSelected = idx === activeStage;
            return (
              <button
                key={stage.step}
                onClick={() => setActiveStage(idx)}
                aria-pressed={isSelected}
                className={`group p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#ED251D] border-[#ED251D] text-white shadow-[0_10px_24px_rgba(237,37,29,0.35)] ring-2 ring-white/30'
                    : 'bg-[#142B78]/75 border-[#293FAD]/60 text-blue-100 hover:border-white/50 hover:text-white hover:bg-[#1e3a8a]'
                }`}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className={`font-mono text-[11px] font-bold ${isSelected ? 'text-white' : 'text-blue-200'}`}>
                    STAGE 0{stage.step}
                  </span>
                  <div
                    className={`p-1.5 rounded-lg transition-all duration-300 ${
                      isSelected
                        ? 'bg-white/20 text-white scale-105'
                        : 'bg-[#071B49]/70 text-blue-200 group-hover:bg-[#293FAD] group-hover:text-white'
                    }`}
                  >
                    {stageIcons[stage.icon] || <CheckCircle size={16} weight="fill" />}
                  </div>
                </div>
                <div className="text-xs font-bold font-heading line-clamp-1 leading-snug text-white">
                  {stage.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Panel */}
        <div className="bg-[#0d245c] rounded-2xl border border-[#293FAD]/45 p-6 sm:p-10 shadow-[0_20px_50px_rgba(3,12,35,0.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 rounded-xl bg-[#ED251D] text-white flex items-center justify-center font-black text-lg font-mono shadow-md shrink-0">
                  0{current.step}
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
                    {current.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-blue-200 mt-0.5">
                    {current.tagline}
                  </p>
                </div>
              </div>

              <p className="text-sm text-blue-100/90 leading-relaxed font-sans">
                {current.description}
              </p>

              {/* Verified Quality Deliverables */}
              <div className="pt-2">
                <h4 className="text-[11px] font-mono uppercase tracking-widest text-blue-200/80 mb-2.5">
                  Verified Engineering Deliverables:
                </h4>
                <div className="space-y-2">
                  {current.deliverables.map((item, i) => (
                    <div
                      key={i}
                      className="group/deliv flex items-start gap-2.5 bg-[#071B49]/80 hover:bg-[#142B78]/70 p-3.5 rounded-xl border border-[#293FAD]/35 hover:border-[#293FAD] text-xs text-blue-50 transition-colors duration-200"
                    >
                      <ShieldCheck size={16} weight="fill" className="text-[#ED251D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Visual Badge / Stepper Controls */}
            <div className="lg:col-span-5 bg-[#071B49]/90 p-6 sm:p-8 rounded-2xl border border-[#293FAD]/40 text-left flex flex-col justify-between h-full space-y-6">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-[#142B78] border border-[#293FAD] text-white hover:bg-[#ED251D] hover:border-[#ED251D] rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer shadow-sm">
                  {stageIcons[current.icon]}
                </div>
                <h4 className="text-sm font-bold text-white font-heading uppercase tracking-wide">
                  Stage-Gate Engineering Controls
                </h4>
                <p className="text-xs text-blue-100/80 leading-relaxed">
                  No subsequent phase commences until the Client Project Manager and TOPEK Lead Resident Engineer countersign off on milestone deliverables.
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/15">
                <button
                  disabled={activeStage === 0}
                  onClick={() => setActiveStage((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#142B78] hover:bg-[#293FAD] border border-white/15 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  Previous
                </button>

                <span className="text-xs font-mono text-blue-200">
                  Stage 0{activeStage + 1} of 0{DELIVERY_STAGES.length}
                </span>

                <button
                  disabled={activeStage === DELIVERY_STAGES.length - 1}
                  onClick={() => setActiveStage((prev) => Math.min(DELIVERY_STAGES.length - 1, prev + 1))}
                  className="group/btn px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#ED251D] hover:bg-[#C91D18] disabled:opacity-40 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>Next Stage</span>
                  <CaretRight size={14} weight="bold" className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
