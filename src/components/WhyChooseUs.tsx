import React from 'react';
import { CheckCircle, Truck, Certificate } from '@phosphor-icons/react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 sm:py-24 lg:py-28 bg-[#F4F6FA] border-b border-[#DCE3EF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Advantages */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Competitive Execution Advantage
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#071B49] uppercase font-heading tracking-tight leading-tight">
                THE TOPEK ADVANTAGE: <span className="text-[#ED251D]">CAPACITY, SPEED & ZERO-HARM.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#65718A] leading-relaxed font-sans mt-3">
                We combine tier-one engineering rigor with full in-house asset backing. Our company-owned heavy equipment fleet, resident COREN master engineers, and 8 specialized divisions guarantee zero third-party mobilization delays.
              </p>
            </div>

            {/* Benefit Box 1 */}
            <div className="group bg-white p-5 rounded-2xl shadow-[0_6px_20px_rgba(7,27,73,0.04)] border border-[#DCE3EF] flex gap-4 transition-all duration-300 hover:border-[#293FAD] hover:shadow-[0_14px_30px_rgba(7,27,73,0.1)] cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-[#E9EEF7] text-[#142B78] group-hover:bg-[#142B78] group-hover:text-white flex items-center justify-center shrink-0 border border-[#DCE3EF] transition-all duration-300 group-hover:scale-105">
                <Truck size={24} weight="duotone" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#071B49] group-hover:text-[#293FAD] transition-colors font-heading uppercase mb-1">
                  70+ Construction & Heavy Equipment Fleet Units
                </h3>
                <p className="text-xs text-[#65718A] leading-relaxed font-sans">
                  Zero dependence on rental bottlenecks. Our owned inventory includes CAT 330D excavators, Sany cranes, IVECO & Howo multi-axle haulage, and automated concrete batching plants.
                </p>
              </div>
            </div>

            {/* Benefit Box 2 */}
            <div className="group bg-white p-5 rounded-2xl shadow-[0_6px_20px_rgba(7,27,73,0.04)] border border-[#DCE3EF] flex gap-4 transition-all duration-300 hover:border-[#293FAD] hover:shadow-[0_14px_30px_rgba(7,27,73,0.1)] cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-[#E9EEF7] text-[#142B78] group-hover:bg-[#ED251D] group-hover:text-white flex items-center justify-center shrink-0 border border-[#DCE3EF] transition-all duration-300 group-hover:scale-105">
                <Certificate size={24} weight="duotone" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#071B49] group-hover:text-[#293FAD] transition-colors font-heading uppercase mb-1">
                  COREN & NUPRC / NipeX Regulatory Compliance
                </h3>
                <p className="text-xs text-[#65718A] leading-relaxed font-sans">
                  Total adherence to British Standards (BS 8110) and Nigerian statutory engineering codes, backed by geotechnical soil testing, certified concrete cylinder break tests, and strict HSE protocols.
                </p>
              </div>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {[
                '750,000+ LTI-Free Safe Man-Hours',
                '100% Indigenous Nigerian Equity',
                'Certified In-Situ Slump & Cube Tests',
                'Structured Milestone Valuations'
              ].map((item) => (
                <div
                  key={item}
                  className="group/check flex items-center gap-2.5 text-xs font-semibold text-[#17233F] bg-white p-3.5 rounded-xl border border-[#DCE3EF] hover:border-[#293FAD]/60 transition-all duration-200 cursor-default"
                >
                  <CheckCircle size={16} weight="fill" className="text-[#293FAD] group-hover/check:text-[#ED251D] shrink-0 transition-colors duration-200" />
                  <span className="group-hover/check:text-[#071B49] transition-colors duration-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Composite Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_18px_45px_rgba(7,27,73,0.14)] border border-[#DCE3EF] group bg-[#071B49]">
              <img
                src="/assets/projects/ardagh-warehouse-gallery.jpg"
                alt="TOPEK Heavy Construction Site"
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 min-h-[400px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/95 via-[#071B49]/30 to-transparent flex flex-col justify-end p-6 sm:p-8">
                <div className="text-white space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-white bg-[#ED251D] px-2.5 py-1 rounded-md inline-block">
                    Industrial Facility Expansion
                  </span>
                  <h4 className="text-base sm:text-lg font-bold font-heading uppercase text-white">
                    Ardagh Glass Packaging Heavy Warehouse & Generator Plinth
                  </h4>
                  <p className="text-xs text-blue-100/85 leading-relaxed">
                    Heavy structural steel erection, precision high-mass generator vibration dampening foundations, and 5,000 m² heavy duty industrial floor slab in Ikeja, Lagos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
