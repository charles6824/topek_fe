import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from '@phosphor-icons/react';
import { CLIENTS } from '../data/topekData';

export const ClientTrustStrip: React.FC = () => {
  return (
    <section className="py-10 sm:py-12 bg-white border-b border-[#DCE3EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-1 bg-[#ED251D] rounded-full"></div>
            <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
              Trusted by Nigeria&apos;s Tier-One Industrial &amp; Energy Operators
            </span>
          </div>
          <Link
            to="/clients"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#142B78] hover:text-[#ED251D] transition-colors"
          >
            <span>Explore Client Track Record</span>
            <ArrowRight size={13} weight="bold" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {CLIENTS.map((client) => (
            <Link
              key={client.name}
              to="/clients"
              className="group bg-[#F4F6FA] hover:bg-white border border-[#DCE3EF] hover:border-[#293FAD] rounded-xl px-3 py-3.5 flex flex-col items-center justify-center text-center transition-all duration-200 hover:shadow-[0_8px_20px_rgba(7,27,73,0.08)]"
            >
              <span className="text-[11px] font-black font-heading tracking-wide text-[#071B49] group-hover:text-[#293FAD] transition-colors leading-tight">
                {client.logoText}
              </span>
              <span className="mt-1 inline-flex items-center gap-1 text-[9px] font-mono text-[#65718A] uppercase">
                <ShieldCheck size={10} weight="fill" className="text-[#ED251D]" />
                Verified
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
