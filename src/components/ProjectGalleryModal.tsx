import React, { useState, useEffect, useRef } from 'react';
import { X, CaretLeft, CaretRight, MapPin, CalendarBlank, Buildings, ArrowRight } from '@phosphor-icons/react';
import type { ProjectItem } from '../data/topekData';

interface ProjectGalleryModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestQuote?: (projectTitle: string) => void;
}

export const ProjectGalleryModal: React.FC<ProjectGalleryModalProps> = ({
  project,
  onClose,
  onRequestQuote
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const images = project
    ? Array.from(new Set([project.image, ...(project.galleryImages || [])].filter(Boolean)))
    : [];

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    thumbRefs.current[activeIndex]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeIndex, project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, images.length, onClose]);

  if (!project) return null;

  const currentImg = images[activeIndex] || project.image;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0b1220]/95 backdrop-blur-xs overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-[#071B49] border border-[#2a2d35] rounded-xs shadow-2xl overflow-hidden my-auto"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#041233] border-b border-[#142B78]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`px-2 py-0.5 rounded-xs text-[10px] font-mono font-bold uppercase tracking-wider shrink-0 ${
                project.status === 'Ongoing'
                  ? 'bg-[#ED251D] text-white'
                  : 'bg-[#142B78] text-white border border-white/15'
              }`}
            >
              {project.status}
            </span>
            {project.year && (
              <span className="text-[11px] font-mono text-[#a1a1aa] flex items-center gap-1 shrink-0">
                <CalendarBlank size={12} className="text-[#ED251D]" />
                {project.year}
              </span>
            )}
            <span className="hidden sm:inline text-xs font-mono text-[#71717a] truncate">
              · Photo {activeIndex + 1} of {images.length}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close project gallery"
            className="text-[#a1a1aa] hover:text-white p-1.5 rounded-xs bg-[#142B78] hover:bg-[#ED251D] border border-[#293FAD] transition-colors cursor-pointer shrink-0"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* Main Image Stage */}
        <div className="relative bg-black flex items-center justify-center h-[42vh] sm:h-[54vh] select-none">
          <img
            src={currentImg}
            alt={`${project.title} - Photo ${activeIndex + 1}`}
            className="max-w-full max-h-full object-contain"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={() => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071B49]/80 hover:bg-[#ED251D] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
              >
                <CaretLeft size={20} weight="bold" />
              </button>
              <button
                onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                aria-label="Next photo"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071B49]/80 hover:bg-[#ED251D] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
              >
                <CaretRight size={20} weight="bold" />
              </button>
            </>
          )}

          {/* Counter Pill */}
          <div className="absolute bottom-3 right-3 bg-[#071B49]/85 text-white text-[11px] font-mono px-2.5 py-1 rounded-xs border border-white/15">
            {activeIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnail Strip */}
        {images.length > 1 && (
          <div className="flex items-center gap-2.5 px-5 py-3 bg-[#041233] border-t border-b border-[#142B78] overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={idx}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                onClick={() => setActiveIndex(idx)}
                className={`relative w-20 h-14 rounded-xs overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'border-[#ED251D] opacity-100 scale-105'
                    : 'border-transparent opacity-55 hover:opacity-90'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Project Details Footer */}
        <div className="p-5 sm:p-6 bg-[#071B49] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <h3 className="text-lg sm:text-xl font-black font-heading uppercase tracking-tight text-white leading-snug">
              {project.title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#a1a1aa] font-mono">
              <span className="flex items-center gap-1.5 text-blue-200 font-bold uppercase">
                <Buildings size={14} weight="fill" />
                {project.client}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={14} weight="fill" className="text-[#ED251D]" />
                {project.location}
              </span>
            </div>
            {project.scope && (
              <p className="text-xs sm:text-sm text-[#d4d4d8] leading-relaxed font-sans pt-1">
                {project.scope}
              </p>
            )}
          </div>

          {onRequestQuote && (
            <button
              onClick={() => {
                onClose();
                onRequestQuote(`Inquiry regarding project: ${project.title}`);
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white px-5 py-3 rounded-xs text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
            >
              <span>Request Similar Project</span>
              <ArrowRight size={14} weight="bold" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
