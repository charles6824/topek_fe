import React, { useState } from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { MapSection } from '../components/MapSection';
import { COMPANY_INFO, DIVISIONS } from '../data/topekData';
import { api } from '../lib/api';
import {
  MapPin,
  Phone,
  EnvelopeSimple,
  Clock,
  PaperPlaneRight,
  CheckCircle,
  WarningCircle,
  WhatsappLogo,
  ArrowRight
} from '@phosphor-icons/react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    divisionInterest: '',
    projectLocation: '',
    timeline: '',
    budget: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const whatsappNumber = COMPANY_INFO.phone.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello TOPEK Construction Limited, I would like to discuss a civil / industrial construction project.'
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const metaPrefix = [
        formData.projectLocation ? `Project Location: ${formData.projectLocation}` : '',
        formData.timeline ? `Target Timeline: ${formData.timeline}` : ''
      ]
        .filter(Boolean)
        .join(' | ');

      const enrichedMessage = metaPrefix ? `[${metaPrefix}]\n\n${formData.message}` : formData.message;

      await api.submitLead({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        organization: formData.organization,
        divisionInterest: formData.divisionInterest,
        budget: formData.budget,
        message: enrichedMessage,
      });
      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit your inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="Project Inquiries &"
        titleAccent="Tender Consultations"
        badge="DIRECT EXECUTIVE & ENGINEERING OFFICES"
        subtitle="Submit technical tenders, request architectural/civil engineering consultations, or reach our executive project management office in Lagos."
        breadcrumbs={[{ label: 'Contact Us & RFQ' }]}
        bgImage="/assets/projects/bua-prms-phase2.jpg"
      />

      <section className="py-16 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Column: Corporate Directory + Instant WhatsApp Desk */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                  <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                    Corporate Contact &amp; RFQ Directory
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#071B49] font-heading mt-1 mb-3">
                  EXECUTIVE <span className="text-[#ED251D]">HEAD OFFICE.</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans">
                  Have an upcoming civil infrastructure tender, heavy industrial foundation, natural gas pipeline, or property development project? Connect directly with our engineering estimators.
                </p>
              </div>

              {/* Instant WhatsApp Engineering Desk CTA Card */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-5 rounded-2xl bg-[#071B49] hover:bg-[#142B78] text-white border border-[#142B78] shadow-lg transition-all"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                      <WhatsappLogo size={26} weight="fill" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 font-bold block">
                        Fastest Direct Channel
                      </span>
                      <h4 className="text-sm font-black uppercase font-heading text-white">
                        WhatsApp Engineering Desk
                      </h4>
                      <p className="text-xs text-blue-100/80 mt-0.5">
                        Chat live with project estimators · {COMPANY_INFO.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={18} weight="bold" className="text-[#ED251D] group-hover:translate-x-1 transition-transform shrink-0" />
                </div>
              </a>

              <div className="space-y-3.5">
                {/* Address Card */}
                <div className="bg-white p-5 rounded-2xl border border-[#DCE3EF] flex items-start gap-4 shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
                  <div className="w-10 h-10 rounded-xl bg-[#E9EEF7] text-[#142B78] flex items-center justify-center shrink-0">
                    <MapPin size={20} weight="fill" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#071B49] font-heading">
                      Registered Corporate Address
                    </h4>
                    <p className="text-xs text-[#65718A] mt-1 leading-relaxed">
                      {COMPANY_INFO.address}
                    </p>
                    <span className="inline-block mt-2 text-[10px] font-mono font-bold text-[#293FAD] bg-[#E9EEF7] px-2.5 py-0.5 rounded-md">
                      Lagos · Ogun · Kogi · Sokoto · Abuja
                    </span>
                  </div>
                </div>

                {/* Direct Telephone */}
                <div className="bg-white p-5 rounded-2xl border border-[#DCE3EF] flex items-start gap-4 shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
                  <div className="w-10 h-10 rounded-xl bg-[#E9EEF7] text-[#142B78] flex items-center justify-center shrink-0">
                    <Phone size={20} weight="fill" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#071B49] font-heading">
                      Direct Telephone
                    </h4>
                    <a
                      href={`tel:${COMPANY_INFO.phone}`}
                      className="text-xs font-bold text-[#071B49] hover:text-[#ED251D] mt-1 block font-mono"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <span className="text-[11px] text-[#65718A] font-mono">Alt: {COMPANY_INFO.altPhone}</span>
                  </div>
                </div>

                {/* Email Address */}
                <div className="bg-white p-5 rounded-2xl border border-[#DCE3EF] flex items-start gap-4 shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
                  <div className="w-10 h-10 rounded-xl bg-[#E9EEF7] text-[#ED251D] flex items-center justify-center shrink-0">
                    <EnvelopeSimple size={20} weight="fill" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#071B49] font-heading">
                      Official Inquiries Email
                    </h4>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-xs font-bold text-[#071B49] hover:text-[#293FAD] mt-1 block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="bg-white p-5 rounded-2xl border border-[#DCE3EF] flex items-start gap-4 shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
                  <div className="w-10 h-10 rounded-xl bg-[#E9EEF7] text-[#293FAD] flex items-center justify-center shrink-0">
                    <Clock size={20} weight="fill" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#071B49] font-heading">
                      Office &amp; Site Schedule
                    </h4>
                    <p className="text-xs text-[#65718A] mt-1 leading-relaxed">
                      Monday – Friday: 8:00 AM – 5:00 PM
                      <br />
                      24/7 Field Site Support for Active Mobilizations
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Structured RFQ Brief Builder */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-[#DCE3EF] shadow-[0_10px_32px_rgba(7,27,73,0.06)]">
              <div className="mb-6 pb-5 border-b border-[#E9EEF7]">
                <span className="text-[11px] font-mono font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Structured Project Brief
                </span>
                <h3 className="text-xl sm:text-2xl font-black uppercase text-[#071B49] font-heading mt-1">
                  Request A Quotation <span className="text-[#ED251D]">(RFQ)</span>
                </h3>
                <p className="text-xs text-[#65718A] mt-1 font-sans">
                  Complete the project parameters below. Our estimating department will review your submission and reply with a preliminary technical assessment.
                </p>
              </div>

              {submitted ? (
                <div className="text-center py-10 space-y-4 bg-[#F4F6FA] rounded-2xl border border-[#DCE3EF] p-8">
                  <CheckCircle size={52} weight="fill" className="text-emerald-600 mx-auto" />
                  <h4 className="text-xl font-black text-[#071B49] font-heading uppercase">
                    Inquiry Transmitted Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#65718A] max-w-sm mx-auto leading-relaxed font-sans">
                    Thank you for contacting TOPEK Construction Limited. Your RFQ has been logged in our executive portal and assigned to our Project Engineering Directorate.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        organization: '',
                        divisionInterest: '',
                        projectLocation: '',
                        timeline: '',
                        budget: '',
                        message: ''
                      });
                    }}
                    className="mt-3 bg-[#142B78] hover:bg-[#ED251D] text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700">
                      <WarningCircle size={18} weight="fill" className="shrink-0 text-[#ED251D]" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5 font-heading">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Engr. John Doe"
                        className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5 font-heading">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@organization.com"
                        className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5 font-heading">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+234 803 000 0000"
                        className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5 font-heading">
                        Company / Client Organization
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Organization Name"
                        className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5 font-heading">
                        Target Engineering Division
                      </label>
                      <select
                        value={formData.divisionInterest}
                        onChange={(e) => setFormData({ ...formData, divisionInterest: e.target.value })}
                        className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                      >
                        <option value="">Select Division / Service...</option>
                        {DIVISIONS.map((d) => (
                          <option key={d.id} value={d.title}>
                            {d.number}. {d.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5 font-heading">
                        Project Site Location (State / Corridor)
                      </label>
                      <input
                        type="text"
                        value={formData.projectLocation}
                        onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
                        placeholder="e.g. Ikeja, Lagos / Agbara, Ogun"
                        className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5 font-heading">
                        Target Mobilization Timeline
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                      >
                        <option value="">Select Timeline...</option>
                        <option value="Immediate (Within 30 Days)">Immediate (Within 30 Days)</option>
                        <option value="1 - 3 Months">1 – 3 Months</option>
                        <option value="3 - 6 Months">3 – 6 Months</option>
                        <option value="Tender / Feasibility Stage">Tender / Feasibility Stage</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5 font-heading">
                        Estimated Project Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                      >
                        <option value="">Select Budget Range...</option>
                        <option value="Under ₦50M">Under ₦50 Million</option>
                        <option value="₦50M - ₦250M">₦50M – ₦250 Million</option>
                        <option value="₦250M - ₦1B">₦250M – ₦1 Billion</option>
                        <option value="Above ₦1B">Above ₦1 Billion (Mega Capital)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5 font-heading">
                      Project Scope &amp; Technical Requirements *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe site parameters, structural requirements, BOQ status, or mobilization schedule..."
                      className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F] resize-none"
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#ED251D] hover:bg-[#C91D18] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors shadow-[0_8px_20px_rgba(237,37,29,0.28)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <PaperPlaneRight size={15} weight="bold" />
                      <span>{loading ? 'Transmitting Engineering RFQ...' : 'Submit Official RFQ'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <MapSection />
    </div>
  );
};
