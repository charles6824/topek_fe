import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ArrowRight, MapPin, Images, SquaresFour, GridNine } from '@phosphor-icons/react';
import { PROJECTS } from '../data/topekData';
import type { ProjectItem } from '../data/topekData';

interface ProjectsSectionProps {
  onImageClick: (image: string, title: string) => void;
  onProjectSelect?: (project: ProjectItem) => void;
  limit?: number;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onImageClick,
  onProjectSelect,
  limit
}) => {
  const projectsList = PROJECTS;
  const [statusFilter, setStatusFilter] = useState<'All' | 'Ongoing' | 'Completed'>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'wall'>('cards');

  const categories = [
    { key: 'all', label: 'All Sectors' },
    { key: 'civil-infrastructure', label: 'Civil Infrastructure' },
    { key: 'gas-energy', label: 'Gas & Energy EPC' },
    { key: 'industrial-commercial', label: 'Industrial & Commercial' },
    { key: 'specialized', label: 'Specialized Civil' }
  ];

  const filteredProjects = projectsList.filter((p) => {
    const matchesStatus = statusFilter === 'All' ? true : p.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' ? true : p.category === categoryFilter;
    return matchesStatus && matchesCategory;
  });

  const displayedProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <section id="projects" className="py-20 sm:py-24 lg:py-28 bg-white relative border-b border-[#DCE3EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
              <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                Verified Infrastructure Portfolio · Project Picture Gallery
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#071B49] uppercase font-heading tracking-tight leading-tight">
              {projectsList.length} VERIFIED PROJECTS <span className="text-[#ED251D]">DELIVERED & UNDER EXECUTION.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#65718A] font-sans leading-relaxed mt-3">
              Multi-billion Naira EPC gas pipeline networks, heavy factory foundations, warehouse logistics terminals, and multi-storey institutional complexes delivered to tier-one industrial clients.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-2.5 rounded-full border border-[#ED251D]/50 text-[#ED251D] hover:bg-[#ED251D] hover:text-white text-xs font-bold uppercase tracking-wider transition-all shrink-0"
          >
            <span>View All Projects</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        {/* Filter Controls: Royal-Blue Status + Category Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-5 border-b border-[#DCE3EF]">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 bg-[#F4F6FA] p-1 rounded-xl border border-[#DCE3EF]">
            {(['All', 'Ongoing', 'Completed'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[#142B78] text-white shadow-xs'
                    : 'text-[#65718A] hover:text-[#071B49]'
                }`}
              >
                {status === 'All' ? `All (${projectsList.length})` : status}
              </button>
            ))}
          </div>

          {/* Category Tabs & Gallery View Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setCategoryFilter(c.key)}
                className={`px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer rounded-lg border ${
                  categoryFilter === c.key
                    ? 'bg-[#ED251D] text-white border-[#ED251D] shadow-xs'
                    : 'bg-white text-[#65718A] border-[#DCE3EF] hover:border-[#293FAD] hover:text-[#142B78]'
                }`}
              >
                {c.label}
              </button>
            ))}

            <div className="flex items-center bg-[#F4F6FA] p-1 rounded-lg border border-[#DCE3EF] ml-1">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-label="Detailed cards view"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                  viewMode === 'cards' ? 'bg-[#142B78] text-white' : 'text-[#65718A] hover:text-[#071B49]'
                }`}
              >
                <SquaresFour size={13} weight="bold" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('wall')}
                aria-label="Compact photo wall view"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                  viewMode === 'wall' ? 'bg-[#142B78] text-white' : 'text-[#65718A] hover:text-[#071B49]'
                }`}
              >
                <GridNine size={13} weight="bold" />
                <span>Photo Wall</span>
              </button>
            </div>
          </div>
        </div>

        {/* Projects Gallery Grid or Compact Photo Wall */}
        {viewMode === 'wall' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {displayedProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => onProjectSelect ? onProjectSelect(project) : onImageClick(project.image, project.title)}
                className="group relative aspect-4/3 rounded-2xl overflow-hidden bg-[#071B49] border border-[#DCE3EF] hover:border-[#293FAD] shadow-xs hover:shadow-xl cursor-pointer transition-all"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/95 via-[#071B49]/25 to-transparent"></div>
                <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${project.status === 'Ongoing' ? 'bg-[#ED251D] text-white' : 'bg-[#142B78] text-white'}`}>
                    {project.status}
                  </span>
                  {project.galleryImages && project.galleryImages.length > 1 && (
                    <span className="inline-flex items-center gap-1 bg-[#071B49]/85 text-white text-[10px] font-mono px-2 py-0.5 rounded border border-white/15">
                      <Images size={11} weight="bold" className="text-[#ED251D]" />
                      {project.galleryImages.length}
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 inset-x-3 text-white">
                  <span className="text-[9px] font-mono text-blue-200 uppercase block">{project.year}</span>
                  <h3 className="text-xs font-bold font-heading line-clamp-2 leading-snug mt-0.5">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden border border-[#DCE3EF] hover:border-[#293FAD] shadow-[0_6px_22px_rgba(7,27,73,0.05)] hover:shadow-[0_18px_36px_rgba(7,27,73,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Preview with Hover */}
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

                <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/85 via-[#071B49]/15 to-transparent"></div>

                {/* Status & Year Badges */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs ${
                      project.status === 'Ongoing'
                        ? 'bg-[#ED251D] text-white'
                        : 'bg-[#142B78] text-white border border-white/20'
                    }`}
                  >
                    {project.status}
                  </span>

                  {project.year && (
                    <span className="bg-[#071B49]/90 backdrop-blur-xs text-white text-[10px] font-mono px-2.5 py-0.5 rounded-md border border-white/15">
                      {project.year}
                    </span>
                  )}
                </div>

                {/* Client Overlay & Gallery Count */}
                <div className="absolute bottom-3 inset-x-3 z-10 text-white flex items-end justify-between gap-2">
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

                {/* Hover Inspect Icon */}
                <div className="absolute inset-0 bg-[#071B49]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                  <div className="w-11 h-11 bg-white text-[#142B78] group-hover:bg-[#ED251D] group-hover:text-white rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all duration-300">
                    <Eye size={20} weight="bold" />
                  </div>
                </div>
              </div>

              {/* Title, Scope & Circular Red Arrow Footer (matching brand design) */}
              <div className="p-5 flex flex-col justify-between grow space-y-3">
                <div>
                  <h3
                    onClick={() => onProjectSelect && onProjectSelect(project)}
                    className="text-base font-bold text-[#071B49] group-hover:text-[#293FAD] transition-colors leading-snug line-clamp-2 cursor-pointer font-heading"
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#65718A] leading-relaxed line-clamp-2 mt-2 font-sans">
                    {project.scope}
                  </p>
                </div>

                {/* Footer details */}
                <div className="pt-3 border-t border-[#E9EEF7] flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#65718A] font-medium min-w-0">
                    <MapPin size={13} weight="fill" className="text-[#ED251D] shrink-0" />
                    <span className="truncate">{project.location}</span>
                  </div>
                  <button
                    onClick={() => onProjectSelect ? onProjectSelect(project) : onImageClick(project.image, project.title)}
                    aria-label={`Inspect ${project.title}`}
                    className="w-8 h-8 rounded-full border border-[#ED251D]/45 text-[#ED251D] group-hover:bg-[#ED251D] group-hover:text-white group-hover:border-[#ED251D] flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0"
                  >
                    <ArrowRight size={14} weight="bold" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}

        {limit && (
          <div className="mt-12 text-center">
            <Link
              to="/projects"
              className="group/btn inline-flex items-center gap-2 bg-[#142B78] hover:bg-[#293FAD] text-white px-8 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all shadow-sm"
            >
              <span>Explore All {projectsList.length} Verified Projects</span>
              <ArrowRight size={14} weight="bold" className="transform group-hover/btn:translate-x-1.5 transition-transform duration-200" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
