import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageBanner } from '../components/layout/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { PROJECTS, type ProjectItem } from '../data/topekData';
import { Eye, MapPin, ArrowRight, Images, CalendarBlank, Buildings } from '@phosphor-icons/react';

interface ProjectsPageProps {
  onImageClick: (image: string, title: string) => void;
  onProjectSelect: (project: ProjectItem) => void;
  onOpenContact: (service?: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onImageClick,
  onProjectSelect,
  onOpenContact
}) => {
  const [searchParams] = useSearchParams();
  const initialStatus = searchParams.get('filter') || 'All';

  const projectsList = PROJECTS;
  const [statusFilter, setStatusFilter] = useState<string>(initialStatus);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');

  useEffect(() => {
    const qStatus = searchParams.get('filter');
    if (qStatus && (qStatus === 'Ongoing' || qStatus === 'Completed')) {
      setStatusFilter(qStatus);
    }
  }, [searchParams]);

  const categories = [
    { key: 'all', label: 'All Sectors' },
    { key: 'civil-infrastructure', label: 'Civil Infrastructure' },
    { key: 'gas-energy', label: 'Gas & Energy EPC' },
    { key: 'industrial-commercial', label: 'Industrial & Commercial' },
    { key: 'specialized', label: 'Specialized Civil Works' }
  ];

  const regions = [
    { key: 'all', label: 'All States', count: projectsList.length },
    { key: 'lagos', label: 'Lagos State', count: projectsList.filter((p) => p.location.toLowerCase().includes('lagos')).length },
    { key: 'ogun', label: 'Ogun State', count: projectsList.filter((p) => p.location.toLowerCase().includes('ogun')).length },
    { key: 'kogi', label: 'Kogi State', count: projectsList.filter((p) => p.location.toLowerCase().includes('kogi')).length },
    { key: 'kano', label: 'Kano State', count: projectsList.filter((p) => p.location.toLowerCase().includes('kano')).length },
    { key: 'abia', label: 'Abia State', count: projectsList.filter((p) => p.location.toLowerCase().includes('abia')).length },
    { key: 'sokoto', label: 'Sokoto State', count: projectsList.filter((p) => p.location.toLowerCase().includes('sokoto')).length },
  ];

  const filteredProjects = projectsList.filter((p) => {
    const matchesStatus = statusFilter === 'All' ? true : p.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' ? true : p.category === categoryFilter;
    const matchesRegion = regionFilter === 'all' ? true : p.location.toLowerCase().includes(regionFilter);
    return matchesStatus && matchesCategory && matchesRegion;
  });

  // Flagship Case Study Spotlight (BUA Cement 60 MMSCFD PRMS)
  const spotlight = projectsList.find((p) => p.id === 'p-bua-prms-phase2') || projectsList[0];

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title={`${projectsList.length} Verified Landmark Projects &`}
        titleAccent="National Capital Portfolio"
        badge="NIGERIAN INFRASTRUCTURE TRACK RECORD"
        subtitle="Delivering cross-country natural gas pipelines, heavy reinforced foundations, industrial warehouses, and campus landmarks for blue-chip operators."
        breadcrumbs={[{ label: `All ${projectsList.length} Verified Projects` }]}
        bgImage="/assets/projects/gallery/09-bua-cement/01.jpg"
      />

      {/* Flagship Case Study Spotlight */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-1 bg-[#ED251D] rounded-full"></div>
            <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
              Flagship Case Study Spotlight
            </span>
          </div>

          <div className="bg-[#071B49] rounded-2xl overflow-hidden border border-[#142B78] shadow-[0_18px_45px_rgba(7,27,73,0.16)] grid grid-cols-1 lg:grid-cols-12">
            <div
              onClick={() => onProjectSelect(spotlight)}
              className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] cursor-pointer group overflow-hidden"
            >
              <img
                src={spotlight.image}
                alt={spotlight.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-[#ED251D] text-white text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-md shadow-sm">
                COMPLETED FLAGSHIP EPCIC
              </div>
              <div className="absolute bottom-4 right-4 bg-[#071B49]/90 backdrop-blur-xs text-white text-xs font-mono px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-1.5">
                <Images size={14} weight="bold" className="text-[#ED251D]" />
                <span>Open {(spotlight.galleryImages?.length || 1)}-Photo Gallery</span>
              </div>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 text-white flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-blue-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Buildings size={14} weight="fill" className="text-[#ED251D]" />
                    {spotlight.client}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarBlank size={14} className="text-[#ED251D]" />
                    {spotlight.year}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black font-heading uppercase tracking-tight leading-tight">
                  {spotlight.title}
                </h2>

                <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed font-sans">
                  {spotlight.scope}
                </p>

                <div className="flex items-center gap-1.5 text-xs text-blue-200 font-mono pt-1">
                  <MapPin size={14} weight="fill" className="text-[#ED251D]" />
                  <span>{spotlight.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
                <button
                  onClick={() => onProjectSelect(spotlight)}
                  className="inline-flex items-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                >
                  <Eye size={15} weight="bold" />
                  <span>Inspect Site Photos</span>
                </button>
                <button
                  onClick={() => onOpenContact(`Similar Project Inquiry: ${spotlight.title}`)}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white hover:text-[#071B49] text-white px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors border border-white/25 cursor-pointer"
                >
                  <span>Request Similar EPC</span>
                  <ArrowRight size={14} weight="bold" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Nationwide Regional Footprint Bar */}
          <div className="mb-10 bg-white rounded-2xl p-5 border border-[#DCE3EF] shadow-[0_4px_16px_rgba(7,27,73,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#293FAD] block">
                Nationwide Delivery Footprint
              </span>
              <p className="text-xs text-[#65718A] mt-0.5">Filter portfolio by operational corridor state:</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {regions.map((r) => (
                <button
                  key={r.key}
                  onClick={() => setRegionFilter(r.key)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    regionFilter === r.key
                      ? 'bg-[#142B78] text-white border-[#142B78]'
                      : 'bg-[#F4F6FA] text-[#17233F] border-[#DCE3EF] hover:border-[#293FAD]'
                  }`}
                >
                  <MapPin size={12} weight="fill" className={regionFilter === r.key ? 'text-[#ED251D]' : 'text-[#293FAD]'} />
                  <span>{r.label}</span>
                  <span className={`text-[10px] font-mono px-1.5 rounded ${regionFilter === r.key ? 'bg-white/15 text-white' : 'bg-white text-[#65718A]'}`}>
                    {r.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Header & Dual Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#DCE3EF]">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-8 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Project Picture Gallery · RC 1946874
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#071B49] font-heading tracking-tight">
                ENGINEERING PROJECTS <span className="text-[#ED251D]">({filteredProjects.length})</span>
              </h2>
            </div>

            {/* Filters Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              {/* Status Toggle */}
              <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#DCE3EF]">
                {['All', 'Ongoing', 'Completed'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#142B78] text-white shadow-xs'
                        : 'text-[#65718A] hover:text-[#071B49]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {categories.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => setCategoryFilter(c.key)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                      categoryFilter === c.key
                        ? 'bg-[#ED251D] text-white border-[#ED251D]'
                        : 'bg-white text-[#65718A] border-[#DCE3EF] hover:border-[#293FAD] hover:text-[#071B49]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#DCE3EF] hover:border-[#293FAD] shadow-[0_6px_22px_rgba(7,27,73,0.05)] hover:shadow-[0_18px_36px_rgba(7,27,73,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Image Wrap */}
                <div
                  className="relative aspect-16/10 overflow-hidden bg-[#071B49] cursor-pointer"
                  onClick={() => onProjectSelect ? onProjectSelect(project) : onImageClick(project.image, project.title)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/90 via-transparent to-transparent"></div>

                  <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs ${
                      project.status === 'Ongoing'
                        ? 'bg-[#ED251D] text-white'
                        : 'bg-[#142B78] text-white border border-white/20'
                    }`}>
                      {project.status}
                    </span>

                    {project.year && (
                      <span className="bg-[#071B49]/90 text-white text-[10px] font-mono px-2.5 py-0.5 rounded-md border border-white/15">
                        {project.year}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 inset-x-3 text-white z-10 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono font-bold text-blue-200 uppercase tracking-wider block truncate">
                        {project.client}
                      </span>
                    </div>
                    {project.galleryImages && project.galleryImages.length > 1 && (
                      <span className="inline-flex items-center gap-1 bg-[#071B49]/90 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded-md border border-white/15 shrink-0">
                        <Images size={12} weight="bold" className="text-[#ED251D]" />
                        {project.galleryImages.length}
                      </span>
                    )}
                  </div>

                  <div className="absolute inset-0 bg-[#071B49]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                    <div className="w-11 h-11 bg-white text-[#142B78] group-hover:bg-[#ED251D] group-hover:text-white rounded-xl flex items-center justify-center shadow-lg transition-colors">
                      <Eye size={20} weight="bold" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex flex-col justify-between grow space-y-4">
                  <div>
                    <h3
                      onClick={() => onProjectSelect(project)}
                      className="text-base font-bold text-[#071B49] group-hover:text-[#293FAD] transition-colors leading-snug cursor-pointer font-heading line-clamp-2"
                    >
                      {project.title}
                    </h3>

                    {project.scope && (
                      <p className="text-xs text-[#65718A] mt-2 font-sans line-clamp-3 leading-relaxed">
                        {project.scope}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#E9EEF7] flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#65718A] font-medium min-w-0">
                      <MapPin size={13} weight="fill" className="text-[#ED251D] shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => onOpenContact(`Inquiry regarding project: ${project.title}`)}
                        className="text-[11px] font-bold text-[#293FAD] hover:text-[#ED251D] uppercase tracking-wider cursor-pointer"
                      >
                        RFQ
                      </button>
                      <button
                        onClick={() => onProjectSelect(project)}
                        aria-label={`Inspect ${project.title}`}
                        className="w-8 h-8 rounded-full border border-[#ED251D]/45 text-[#ED251D] group-hover:bg-[#ED251D] group-hover:text-white flex items-center justify-center transition-all cursor-pointer"
                      >
                        <ArrowRight size={14} weight="bold" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#DCE3EF] text-sm text-[#65718A]">
              No projects match the current filters.{' '}
              <button
                onClick={() => {
                  setStatusFilter('All');
                  setCategoryFilter('all');
                  setRegionFilter('all');
                }}
                className="text-[#293FAD] font-bold underline cursor-pointer ml-1"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBanner onContactClick={() => onOpenContact('Major Infrastructure Project Consultation')} />
    </div>
  );
};
