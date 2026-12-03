import React, { useState } from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { MapPin, CheckCircle, PaperPlaneRight, GraduationCap, Briefcase, WarningCircle, LinkSimple } from '@phosphor-icons/react';
import { api } from '../lib/api';

interface CareerPageProps {
  onOpenContact: (service?: string) => void;
}

export const CareerPage: React.FC<CareerPageProps> = ({ onOpenContact }) => {
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [selectedRole, setSelectedRole] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cvLink, setCvLink] = useState('');
  const [qualifications, setQualifications] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [appSubmitted, setAppSubmitted] = useState(false);

  const jobs = [
    {
      id: 'job1',
      title: 'Senior Civil / Structural Engineer',
      department: 'Engineering & Design',
      location: 'Lagos / Field Sites',
      type: 'Full Time',
      experience: '7+ Years',
      description: 'Lead reinforced concrete design, foundation engineering, steel structural analysis, and compliance with BS 8110 / Eurocode standards.'
    },
    {
      id: 'job2',
      title: 'QA/QC Welding & NDT Inspector',
      department: 'Quality Assurance',
      location: 'Northern Sites (Kano / Sokoto)',
      type: 'Project-based',
      experience: '5+ Years',
      description: 'Certified ASNT Level II in UT, RT, MT, PT to monitor welding procedures, witness hydrotests, and maintain punch-list logs.'
    },
    {
      id: 'job3',
      title: 'Project Controls & Planning Engineer',
      department: 'Project Management',
      location: 'Ikeja, Lagos',
      type: 'Full Time',
      experience: '4+ Years',
      description: 'Develop Primavera P6 / MS Project WBS baselines, monitor critical path deviations, and prepare client progress curve reports.'
    },
    {
      id: 'job4',
      title: 'Heavy Equipment Fleet Coordinator',
      department: 'Logistics & Fleet Operations',
      location: 'Ikeja / Operational Yards',
      type: 'Full Time',
      experience: '5+ Years',
      description: 'Manage mobilization, preventive maintenance schedules, and daily inspection logs for 30+ construction and heavy equipment units.'
    }
  ];

  const departments = ['All', ...Array.from(new Set(jobs.map((j) => j.department)))];
  const filteredJobs =
    departmentFilter === 'All' ? jobs : jobs.filter((j) => j.department === departmentFilter);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const compiledMessage = cvLink.trim()
        ? `${qualifications}\n\nCV / Portfolio Link: ${cvLink.trim()}`
        : qualifications;

      await api.submitLead({
        fullName,
        email,
        phone,
        organization: 'Career Applicant',
        divisionInterest: selectedRole ? `Career: ${selectedRole}` : 'Career / Engineering Application',
        message: compiledMessage,
      });
      setAppSubmitted(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setCvLink('');
      setQualifications('');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit application. Please check your network and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="Engineering Careers &"
        titleAccent="Professional Growth"
        badge="JOIN OUR TALENT & MENTORSHIP POOL"
        subtitle="Join our multidisciplinary team of licensed engineers, technical specialists, and project managers shaping Nigerian infrastructure."
        breadcrumbs={[{ label: 'Careers & Talent' }]}
        bgImage="/assets/divisions/div-03-manpower.jpg"
      />

      <section className="py-20 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Intro culture */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Talent &amp; Human Capital
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#071B49] font-heading tracking-tight leading-tight">
                BUILD YOUR ENGINEERING CAREER <span className="text-[#ED251D]">WITH PURPOSE.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#65718A] leading-relaxed font-sans">
                At TOPEK Construction Limited, our personnel drive our operational superiority. We foster an engineering culture founded upon zero-compromise safety, continuous technical advancement, and direct participation in transformative infrastructure projects across Nigeria.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  'COREN Structured Mentorship',
                  '750,000+ LTI-Free Safety Culture',
                  'Competitive Remuneration & Welfare',
                  'Mega Industrial Project Exposure'
                ].map((perk) => (
                  <div key={perk} className="flex items-center gap-2.5 text-xs font-semibold text-[#071B49] bg-white p-3.5 rounded-xl border border-[#DCE3EF]">
                    <CheckCircle size={16} weight="fill" className="text-[#293FAD] shrink-0" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#071B49] text-white p-8 rounded-2xl border border-[#142B78] shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#142B78] border border-white/15 flex items-center justify-center text-white shadow-sm">
                <GraduationCap size={28} weight="duotone" />
              </div>
              <h3 className="text-lg font-black font-heading uppercase text-white">
                Graduate Trainee &amp; Mentorship
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed font-sans">
                We periodically recruit distinguished engineering graduates from Nigerian universities for structured field mentorship under registered COREN Fellows and project directors.
              </p>
              <button
                onClick={() => {
                  setSelectedRole('Graduate Engineering Trainee');
                  const elem = document.getElementById('application-form');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-2 inline-flex items-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
              >
                <span>Apply for Traineeship Program</span>
                <span>&rarr;</span>
              </button>
            </div>
          </div>

          {/* Open Positions + Department Filters */}
          <div className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#DCE3EF]">
              <div>
                <h3 className="text-xl sm:text-2xl font-black uppercase text-[#071B49] font-heading">
                  Active Openings <span className="text-[#ED251D]">({filteredJobs.length})</span>
                </h3>
                <p className="text-xs text-[#293FAD] font-mono font-bold mt-1">
                  FIELD &amp; CORPORATE VACANCIES
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setDepartmentFilter(dept)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                      departmentFilter === dept
                        ? 'bg-[#142B78] text-white border-[#142B78]'
                        : 'bg-white text-[#65718A] border-[#DCE3EF] hover:border-[#293FAD] hover:text-[#071B49]'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white p-7 rounded-2xl border border-[#DCE3EF] shadow-[0_6px_22px_rgba(7,27,73,0.04)] hover:border-[#293FAD] hover:shadow-[0_14px_30px_rgba(7,27,73,0.1)] transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#E9EEF7] text-[#142B78] px-3 py-1 rounded-md border border-[#DCE3EF]">
                        {job.department}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[#293FAD] bg-[#F4F6FA] px-2.5 py-0.5 rounded-md">
                        {job.type}
                      </span>
                    </div>

                    <h4 className="text-lg font-black text-[#071B49] font-heading uppercase">
                      {job.title}
                    </h4>

                    <div className="flex items-center gap-4 text-xs font-mono text-[#65718A]">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} weight="fill" className="text-[#ED251D]" />
                        {job.location}
                      </span>
                      <span className="font-semibold text-[#17233F]">EXP: {job.experience}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#65718A] leading-relaxed font-sans pt-1">
                      {job.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#E9EEF7] flex justify-end">
                    <button
                      onClick={() => {
                        setSelectedRole(job.title);
                        const elem = document.getElementById('application-form');
                        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-[#142B78] hover:bg-[#ED251D] text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider font-heading transition-colors cursor-pointer"
                    >
                      Apply for Position
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Application Form */}
          <div id="application-form" className="bg-white rounded-2xl p-8 sm:p-12 border border-[#DCE3EF] max-w-3xl mx-auto shadow-[0_10px_32px_rgba(7,27,73,0.06)]">
            <div className="text-left mb-8 pb-6 border-b border-[#E9EEF7]">
              <div className="flex items-center gap-2 mb-1">
                <Briefcase size={16} className="text-[#ED251D]" weight="bold" />
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-widest">
                  Candidate Portal
                </span>
              </div>
              <h3 className="text-2xl font-black uppercase text-[#071B49] font-heading">
                Submit Your Application
              </h3>
              <p className="text-xs text-[#65718A] font-mono mt-1">
                {selectedRole ? `TARGET ROLE: ${selectedRole.toUpperCase()}` : 'SUBMIT YOUR CREDENTIALS & EXPERIENCE SUMMARY'}
              </p>
            </div>

            {appSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle size={36} weight="fill" />
                </div>
                <h4 className="text-xl font-black text-[#071B49] font-heading uppercase">
                  Application Logged Successfully
                </h4>
                <p className="text-xs sm:text-sm text-[#65718A] max-w-md mx-auto font-sans leading-relaxed">
                  Thank you for your submission to TOPEK Construction Limited. Our human resources and engineering evaluation panel will review your credentials and contact shortlisted applicants.
                </p>
                <button
                  onClick={() => setAppSubmitted(false)}
                  className="bg-[#142B78] hover:bg-[#293FAD] text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                {errorMessage && (
                  <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700">
                    <WarningCircle size={18} weight="fill" className="text-[#ED251D] shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Engr. Adebayo Adeyemi"
                      className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="candidate@email.com"
                      className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5">
                      Target Role / Discipline
                    </label>
                    <input
                      type="text"
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      placeholder="e.g. Senior Civil Engineer"
                      className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5">
                    CV / LinkedIn / Portfolio Link (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type="url"
                      value={cvLink}
                      onChange={(e) => setCvLink(e.target.value)}
                      placeholder="https://linkedin.com/in/... or Google Drive CV link"
                      className="w-full text-xs pl-9 pr-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F]"
                    />
                    <LinkSimple size={15} weight="bold" className="absolute left-3.5 top-3.5 text-[#293FAD]" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#071B49] uppercase tracking-wider mb-1.5">
                    Experience Summary, COREN / Trade Certifications *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={qualifications}
                    onChange={(e) => setQualifications(e.target.value)}
                    placeholder="Outline your years of experience, notable civil/EPC projects delivered, and professional certifications..."
                    className="w-full text-xs px-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] focus:bg-white focus:outline-none focus:border-[#293FAD] text-[#17233F] resize-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#ED251D] hover:bg-[#C91D18] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <PaperPlaneRight size={15} weight="bold" />
                    <span>{submitting ? 'Submitting Application...' : 'Submit Candidate Application'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <CtaBanner onContactClick={() => onOpenContact('Talent & Careers Inquiry')} />
    </div>
  );
};
