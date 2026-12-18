import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  EnvelopeSimple,
  Globe,
  CaretRight,
  ShieldCheck,
  LockKey,
  FacebookLogo,
  LinkedinLogo,
  InstagramLogo,
  XLogo
} from '@phosphor-icons/react';
import { COMPANY_INFO, DIVISIONS } from '../data/topekData';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#071B49] text-blue-100/80 pt-16 border-t border-[#142B78]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Link to="/" className="inline-block">
                <img
                  src="/logo-white.png"
                  alt="TOPEK Construction Limited"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </Link>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#142B78]/70 border border-[#293FAD]/50 text-white font-mono text-[11px]">
              <ShieldCheck size={14} weight="fill" className="text-[#ED251D]" />
              <span>CAC {COMPANY_INFO.cacNumber}</span>
            </div>

            <p className="text-xs text-blue-100/75 leading-relaxed">
              {COMPANY_INFO.about}
            </p>

            <div className="pt-2 text-xs text-blue-100/75 font-medium font-mono">
              <span className="text-white font-semibold">Corridors:</span> Lagos · Abuja · Northern Industrial Belt · Niger Delta
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={COMPANY_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TOPEK LinkedIn"
                className="w-8 h-8 rounded-lg bg-[#142B78]/80 hover:bg-[#ED251D] border border-white/15 flex items-center justify-center text-white transition-colors"
              >
                <LinkedinLogo size={15} weight="fill" />
              </a>
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TOPEK Facebook"
                className="w-8 h-8 rounded-lg bg-[#142B78]/80 hover:bg-[#ED251D] border border-white/15 flex items-center justify-center text-white transition-colors"
              >
                <FacebookLogo size={15} weight="fill" />
              </a>
              <a
                href={COMPANY_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TOPEK Instagram"
                className="w-8 h-8 rounded-lg bg-[#142B78]/80 hover:bg-[#ED251D] border border-white/15 flex items-center justify-center text-white transition-colors"
              >
                <InstagramLogo size={15} weight="fill" />
              </a>
              <a
                href={COMPANY_INFO.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TOPEK X"
                className="w-8 h-8 rounded-lg bg-[#142B78]/80 hover:bg-[#ED251D] border border-white/15 flex items-center justify-center text-white transition-colors"
              >
                <XLogo size={15} weight="bold" />
              </a>
            </div>
          </div>

          {/* Column 2: 8 Integrated Divisions */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b-2 border-[#ED251D] pb-2 inline-block font-heading">
              Integrated Divisions
            </h3>
            <ul className="space-y-2.5">
              {DIVISIONS.slice(0, 5).map((div) => (
                <li key={div.id}>
                  <Link
                    to={div.link}
                    className="text-xs text-blue-100/80 hover:text-white flex items-center gap-2 transition-colors group"
                  >
                    <CaretRight size={12} weight="bold" className="text-[#ED251D] group-hover:translate-x-1 transition-transform" />
                    <span className="truncate">{div.number}. {div.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-xs font-bold text-[#ff6b63] hover:text-white inline-flex items-center gap-1 mt-1 uppercase tracking-wider transition-colors"
                >
                  <span>View All 8 Divisions</span>
                  <CaretRight size={12} weight="bold" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links & Fleet */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b-2 border-[#ED251D] pb-2 inline-block font-heading">
              Verified Track Record
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/projects?filter=Ongoing" className="text-xs text-blue-100/80 hover:text-white flex items-center gap-2 transition-colors group">
                  <CaretRight size={12} weight="bold" className="text-[#ED251D] group-hover:translate-x-1 transition-transform" />
                  <span>Ongoing Flagship Projects</span>
                </Link>
              </li>
              <li>
                <Link to="/projects?filter=Completed" className="text-xs text-blue-100/80 hover:text-white flex items-center gap-2 transition-colors group">
                  <CaretRight size={12} weight="bold" className="text-[#ED251D] group-hover:translate-x-1 transition-transform" />
                  <span>Completed Engineering Works</span>
                </Link>
              </li>
              <li>
                <Link to="/equipment" className="text-xs text-blue-100/80 hover:text-white flex items-center gap-2 transition-colors group">
                  <CaretRight size={12} weight="bold" className="text-[#ED251D] group-hover:translate-x-1 transition-transform" />
                  <span>30+ Construction and Heavy Equipment Units</span>
                </Link>
              </li>
              <li>
                <Link to="/hse-policy" className="text-xs text-blue-100/80 hover:text-white flex items-center gap-2 transition-colors group">
                  <CaretRight size={12} weight="bold" className="text-[#ED251D] group-hover:translate-x-1 transition-transform" />
                  <span>HSE Zero-Harm Policy</span>
                </Link>
              </li>
              <li>
                <Link to="/certifications" className="text-xs text-blue-100/80 hover:text-white flex items-center gap-2 transition-colors group">
                  <CaretRight size={12} weight="bold" className="text-[#ED251D] group-hover:translate-x-1 transition-transform" />
                  <span>COREN / NUPRC / NipeX Accreditations</span>
                </Link>
              </li>
              <li>
                <Link to="/clients" className="text-xs text-blue-100/80 hover:text-white flex items-center gap-2 transition-colors group">
                  <CaretRight size={12} weight="bold" className="text-[#ED251D] group-hover:translate-x-1 transition-transform" />
                  <span>Distinguished Clients & Partners</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Head Office & Direct Contact */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b-2 border-[#ED251D] pb-2 inline-block font-heading">
              Contact & RFQ
            </h3>
            <div className="space-y-3 text-xs text-blue-100/80">
              <div className="group/contact flex items-start gap-2.5 transition-colors">
                <MapPin size={16} weight="fill" className="text-[#ED251D] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Head Office:</strong>
                  <br />
                  <span>{COMPANY_INFO.address}</span>
                </span>
              </div>

              <div className="group/contact flex items-center gap-2.5">
                <Phone size={16} weight="fill" className="text-[#ED251D] shrink-0" />
                <span>
                  <strong className="text-white">Direct Line:</strong>{' '}
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-white hover:text-blue-200 transition-colors font-medium">
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </span>
              </div>

              <div className="group/contact flex items-center gap-2.5">
                <EnvelopeSimple size={16} weight="fill" className="text-[#ED251D] shrink-0" />
                <span className="truncate">
                  <strong className="text-white">Email:</strong>{' '}
                  <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                    {COMPANY_INFO.email}
                  </a>
                </span>
              </div>

              <div className="group/contact flex items-center gap-2.5">
                <Globe size={16} weight="fill" className="text-[#ED251D] shrink-0" />
                <span>
                  <strong className="text-white">Web:</strong>{' '}
                  <span>{COMPANY_INFO.website}</span>
                </span>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-block w-full text-center bg-[#ED251D] hover:bg-[#C91D18] text-white py-2.5 rounded-lg font-bold text-xs uppercase tracking-widest transition-colors shadow-sm"
                >
                  Submit Project RFQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-footer with Security & Admin Portal link */}
      <div className="bg-[#041233] py-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/70">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} <strong className="text-white">TOPEK Construction Limited</strong> (CAC RC: 1946874). All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] font-mono text-blue-200/60">Built in Nigeria · Delivering Globally</span>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-[11px] text-blue-100 hover:text-white transition-colors bg-[#142B78] hover:bg-[#293FAD] border border-white/15 px-3 py-1 rounded-md"
            >
              <LockKey size={13} weight="bold" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
