import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { CLIENTS, PROJECTS, type ProjectItem } from '../data/topekData';
import { Buildings, Handshake, CheckCircle, ArrowRight, Images, MapPin } from '@phosphor-icons/react';

interface ClientsPageProps {
  onOpenContact: (service?: string) => void;
  onProjectSelect?: (project: ProjectItem) => void;
}

function getClientProjects(clientName: string): ProjectItem[] {
  const key = clientName.toLowerCase().split(' ')[0]; // e.g. 'nnpc', 'bua', 'mangal', 'nipco', 'a.a.', 'ardagh', 'global', 'lindner'
  return PROJECTS.filter((p) => p.client.toLowerCase().includes(key));
}

export const ClientsPage: React.FC<ClientsPageProps> = ({ onOpenContact, onProjectSelect }) => {
  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="Tier-One Operators &"
        titleAccent="Strategic Partnerships"
        badge="TRUSTED BY NIGERIA'S FOREMOST INDUSTRIAL LEADERS"
        subtitle="Executing critical natural gas networks, PRMS stations, heavy concrete foundations, and capital facilities for Nigeria's leading enterprises."
        breadcrumbs={[
          { label: 'Projects & Operations', path: '/projects' },
          { label: 'Clients & Partners' }
        ]}
        bgImage="/assets/projects/hero-tank-foundation.jpg"
      />

      <section className="py-20 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mb-14">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
              <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                Track Record &amp; Client Portfolio
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight leading-tight">
              TIER-ONE OPERATORS <span className="text-[#ED251D]">TRUSTING TOPEK.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#65718A] font-sans leading-relaxed mt-3">
              Every partnership below is backed by real civil, structural, pipeline, or industrial infrastructure delivered across Nigeria. Click any client engagement to inspect site photography.
            </p>
          </div>

          {/* Client Cards Grid Dynamically Linked to Real Executed Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 mb-16">
            {CLIENTS.map((client, idx) => {
              const matchedProjects = getClientProjects(client.name);
              const leadProject = matchedProjects[0];

              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl overflow-hidden border border-[#DCE3EF] hover:border-[#293FAD] shadow-[0_6px_22px_rgba(7,27,73,0.05)] hover:shadow-[0_18px_36px_rgba(7,27,73,0.12)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="p-6 sm:p-7 space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-[#142B78] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#ED251D] transition-colors">
                          <Buildings size={24} weight="duotone" />
                        </div>
                        <div>
                          <span className="font-mono text-[10px] font-bold text-[#293FAD] uppercase tracking-wider block">
                            {client.industry}
                          </span>
                          <h3 className="text-lg font-black text-[#071B49] font-heading uppercase leading-snug">
                            {client.name}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] font-bold bg-[#E9EEF7] text-[#142B78] px-2.5 py-1 rounded-md border border-[#DCE3EF] shrink-0">
                        {matchedProjects.length} {matchedProjects.length === 1 ? 'Project' : 'Projects'}
                      </span>
                    </div>

                    {/* Linked Project Preview */}
                    {leadProject && (
                      <div
                        onClick={() => onProjectSelect && onProjectSelect(leadProject)}
                        className="flex flex-col sm:flex-row gap-4 p-3.5 rounded-xl bg-[#F4F6FA] border border-[#DCE3EF] hover:border-[#293FAD] transition-colors cursor-pointer"
                      >
                        <img
                          src={leadProject.image}
                          alt={leadProject.title}
                          className="w-full sm:w-28 h-24 object-cover rounded-lg border border-[#DCE3EF] shrink-0 bg-[#071B49]"
                          loading="lazy"
                        />
                        <div className="min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span
                                className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                                  leadProject.status === 'Ongoing'
                                    ? 'bg-[#ED251D] text-white'
                                    : 'bg-[#142B78] text-white'
                                }`}
                              >
                                {leadProject.status}
                              </span>
                              <span className="text-[10px] font-mono text-[#65718A]">{leadProject.year}</span>
                            </div>
                            <h4 className="text-xs font-bold text-[#071B49] line-clamp-2 font-heading">
                              {leadProject.title}
                            </h4>
                            <p className="text-[11px] text-[#65718A] line-clamp-2 mt-1 font-sans">
                              {leadProject.scope}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 text-[10px] text-[#65718A] mt-1.5 font-mono">
                            <MapPin size={11} weight="fill" className="text-[#ED251D]" />
                            <span className="truncate">{leadProject.location}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Additional Projects for Multi-Project Clients */}
                    {matchedProjects.length > 1 && (
                      <div className="flex flex-wrap gap-2">
                        {matchedProjects.slice(1).map((extra) => (
                          <button
                            key={extra.id}
                            onClick={() => onProjectSelect && onProjectSelect(extra)}
                            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#142B78] bg-[#E9EEF7] hover:bg-[#142B78] hover:text-white px-3 py-1 rounded-lg transition-colors cursor-pointer"
                          >
                            <Images size={12} weight="bold" className="text-[#ED251D]" />
                            <span className="truncate max-w-[260px]">{extra.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="px-6 py-3.5 bg-[#F4F6FA] border-t border-[#DCE3EF] flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-mono font-bold">
                      <CheckCircle size={14} weight="fill" className="text-emerald-600" />
                      <span>Verified Delivery</span>
                    </div>
                    {leadProject && (
                      <button
                        onClick={() => onProjectSelect && onProjectSelect(leadProject)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#ED251D] hover:text-[#142B78] transition-colors cursor-pointer"
                      >
                        <span>Inspect Project Gallery</span>
                        <ArrowRight size={13} weight="bold" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Partnership Commitment Box (High Contrast Navy) */}
          <div className="bg-[#071B49] text-white p-8 sm:p-12 rounded-2xl border border-[#142B78] shadow-xl text-center max-w-4xl mx-auto space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-[#142B78] border border-white/20 flex items-center justify-center mx-auto text-white shadow-md">
              <Handshake size={32} weight="duotone" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black uppercase font-heading text-white tracking-tight">
              A Relationship Built on Performance &amp; Rigor
            </h3>
            <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed max-w-2xl mx-auto font-sans">
              &ldquo;TOPEK Construction maintains an unblemished safety record (750,000+ LTI-free hours), strict schedule adherence, and rapid mobilization across Nigeria for planned shutdowns, turnaround maintenance, and capital infrastructure projects.&rdquo;
            </p>
            <div className="pt-2">
              <button
                onClick={() => onOpenContact('Corporate Partnership Inquiry')}
                className="bg-[#ED251D] hover:bg-[#C91D18] text-white px-8 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider font-heading transition-colors shadow-sm cursor-pointer inline-flex items-center gap-2"
              >
                <span>Partner With Us</span>
                <ArrowRight size={14} weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner onContactClick={() => onOpenContact('New Client Project')} />
    </div>
  );
};
