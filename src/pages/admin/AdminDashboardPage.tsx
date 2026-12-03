import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { api } from '../../lib/api';
import { PROJECTS, DIVISIONS, EQUIPMENT_LIST, HERO_SLIDES } from '../../data/topekData';
import {
  Buildings,
  Truck,
  EnvelopeOpen,
  ShieldCheck,
  Plus,
  ArrowRight,
  Images,
  CheckCircle
} from '@phosphor-icons/react';

export const AdminDashboardPage: React.FC = () => {
  const defaultOngoing = PROJECTS.filter((p) => p.status === 'Ongoing').length;
  const defaultCompleted = PROJECTS.filter((p) => p.status === 'Completed').length;

  const [stats, setStats] = useState({
    projectsCount: PROJECTS.length,
    ongoingCount: defaultOngoing,
    completedCount: defaultCompleted,
    equipmentCount: EQUIPMENT_LIST.length,
    leadsCount: 0,
    newLeadsCount: 0,
  });
  const [recentLeads, setRecentLeads] = useState<any[]>([]);
  const [recentLogs, setRecentLogs] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([
      api.getProjects().catch(() => ({ data: [] })),
      api.getEquipment().catch(() => ({ data: [] })),
      api.getLeads().catch(() => ({ data: [] })),
      api.getAuditLogs(10).catch(() => ({ data: [] })),
    ])
      .then(([projRes, eqRes, leadsRes, logsRes]) => {
        const dbProjects = projRes.data || [];
        const activeProjects = dbProjects.length >= PROJECTS.length ? dbProjects : PROJECTS;
        const ongoing = activeProjects.filter((p: any) => p.status === 'Ongoing').length;
        const completed = activeProjects.filter((p: any) => p.status === 'Completed').length;
        const dbEquipment = eqRes.data || [];
        const activeEquipment = dbEquipment.length > 0 ? dbEquipment : EQUIPMENT_LIST;
        const leads = leadsRes.data || [];
        const newLeads = leads.filter((l: any) => l.status === 'New').length;

        setStats({
          projectsCount: activeProjects.length,
          ongoingCount: ongoing,
          completedCount: completed,
          equipmentCount: activeEquipment.length,
          leadsCount: leads.length,
          newLeadsCount: newLeads,
        });

        setRecentLeads(leads.slice(0, 5));
        setRecentLogs(logsRes.data || []);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE3EF]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-6 h-1 bg-[#ED251D] rounded-full"></span>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#293FAD]">
                TOPEK Corporate Engineering CMS
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#071B49] font-heading tracking-tight">
              Executive CMS Overview
            </h1>
            <p className="text-xs text-[#65718A] mt-1">
              Current website state & live MongoDB synchronization · TOPEK Construction Limited (RC 1946874)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/admin/projects"
              className="inline-flex items-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              <Plus size={16} weight="bold" />
              <span>Manage Projects</span>
            </Link>

            <Link
              to="/admin/equipment"
              className="inline-flex items-center gap-2 bg-[#142B78] hover:bg-[#293FAD] text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              <Truck size={16} weight="bold" />
              <span>Manage Fleet</span>
            </Link>
          </div>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Projects Metric */}
          <div className="bg-white border border-[#DCE3EF] p-5 rounded-2xl shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
            <div className="flex items-center justify-between text-[#65718A] mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Verified Projects</span>
              <div className="w-9 h-9 rounded-xl bg-[#E9EEF7] text-[#293FAD] flex items-center justify-center">
                <Buildings size={20} weight="duotone" />
              </div>
            </div>
            <div className="text-3xl font-black text-[#071B49] font-heading">
              {stats.projectsCount}
            </div>
            <div className="flex items-center gap-2 mt-2 text-[11px] font-semibold">
              <span className="text-[#ED251D]">{stats.ongoingCount} Ongoing</span>
              <span className="text-[#DCE3EF]">·</span>
              <span className="text-[#293FAD]">{stats.completedCount} Completed</span>
            </div>
          </div>

          {/* Heavy Equipment Metric */}
          <div className="bg-white border border-[#DCE3EF] p-5 rounded-2xl shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
            <div className="flex items-center justify-between text-[#65718A] mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Equipment Fleet</span>
              <div className="w-9 h-9 rounded-xl bg-[#E9EEF7] text-[#142B78] flex items-center justify-center">
                <Truck size={20} weight="duotone" />
              </div>
            </div>
            <div className="text-3xl font-black text-[#071B49] font-heading">
              {stats.equipmentCount}
            </div>
            <p className="mt-2 text-[11px] font-semibold text-[#65718A]">
              30+ Construction and Heavy Equipment Units
            </p>
          </div>

          {/* RFQ Leads Metric */}
          <div className="bg-white border border-[#DCE3EF] p-5 rounded-2xl shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
            <div className="flex items-center justify-between text-[#65718A] mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Client RFQs</span>
              <div className="w-9 h-9 rounded-xl bg-red-50 text-[#ED251D] flex items-center justify-center">
                <EnvelopeOpen size={20} weight="duotone" />
              </div>
            </div>
            <div className="text-3xl font-black text-[#071B49] font-heading">
              {stats.leadsCount}
            </div>
            <p className="mt-2 text-[11px] font-semibold text-[#ED251D]">
              {stats.newLeadsCount} Pending Review
            </p>
          </div>

          {/* Security & Accreditations Metric */}
          <div className="bg-white border border-[#DCE3EF] p-5 rounded-2xl shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
            <div className="flex items-center justify-between text-[#65718A] mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Security State</span>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ShieldCheck size={20} weight="fill" />
              </div>
            </div>
            <div className="text-2xl font-black text-emerald-600 font-heading">
              SECURED
            </div>
            <p className="mt-2 text-[11px] font-mono text-[#65718A]">
              COREN · NUPRC / NipeX Active
            </p>
          </div>
        </div>

        {/* Live Website Content Snapshot: Hero Sliders & 8 Divisions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Active Hero Slides Snapshot */}
          <div className="lg:col-span-5 bg-white border border-[#DCE3EF] rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
            <div className="p-5 border-b border-[#E9EEF7] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Images size={18} weight="duotone" className="text-[#293FAD]" />
                <h3 className="text-xs font-bold text-[#071B49] uppercase tracking-wider font-heading">
                  Active Hero Sliders ({HERO_SLIDES.length})
                </h3>
              </div>
              <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                LIVE
              </span>
            </div>
            <div className="divide-y divide-[#E9EEF7]">
              {HERO_SLIDES.map((slide) => (
                <div key={slide.id} className="p-4 flex items-center gap-3.5 hover:bg-[#F4F6FA] transition-colors">
                  <img
                    src={slide.image}
                    alt={slide.highlight}
                    className="w-16 h-12 object-cover rounded-lg border border-[#DCE3EF] shrink-0 bg-[#071B49]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#071B49] truncate">
                      {slide.highlight} <span className="text-[#ED251D]">{slide.sub}</span>
                    </p>
                    <p className="text-[11px] text-[#65718A] line-clamp-1 mt-0.5">{slide.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 8 Integrated Divisions Snapshot */}
          <div className="lg:col-span-7 bg-white border border-[#DCE3EF] rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
            <div className="p-5 border-b border-[#E9EEF7] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle size={18} weight="fill" className="text-[#293FAD]" />
                <h3 className="text-xs font-bold text-[#071B49] uppercase tracking-wider font-heading">
                  8 Integrated Divisions (Current Photography)
                </h3>
              </div>
              <Link to="/services" className="text-xs font-bold text-[#293FAD] hover:text-[#ED251D]">
                Preview Public &rarr;
              </Link>
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DIVISIONS.map((div) => (
                <div
                  key={div.id}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F6FA] border border-[#DCE3EF]"
                >
                  <img
                    src={div.image}
                    alt={div.title}
                    className="w-12 h-10 object-cover rounded-lg border border-[#DCE3EF] shrink-0 bg-[#071B49]"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono font-bold text-[#293FAD] uppercase block">
                      DIV 0{div.number}
                    </span>
                    <p className="text-xs font-bold text-[#071B49] truncate">{div.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Inquiries & RFQs */}
        <div className="bg-white border border-[#DCE3EF] rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
          <div className="p-5 border-b border-[#E9EEF7] flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#071B49] uppercase tracking-wider font-heading">
                Recent Client Quotation Inquiries
              </h3>
              <p className="text-xs text-[#65718A] mt-0.5">
                Incoming engineering RFQs and contact messages from MongoDB
              </p>
            </div>
            <Link
              to="/admin/leads"
              className="text-xs font-bold text-[#ED251D] hover:underline flex items-center gap-1"
            >
              <span>View All Inquiries</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            {recentLeads.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#65718A]">
                No client inquiries in database yet. Form submissions will appear here live.
              </div>
            ) : (
              <table className="w-full text-left text-xs text-[#17233F]">
                <thead className="bg-[#F4F6FA] text-[#65718A] uppercase tracking-wider text-[10px] font-bold border-b border-[#DCE3EF]">
                  <tr>
                    <th className="p-4">Client Name</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Division Interest</th>
                    <th className="p-4">Budget</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EEF7]">
                  {recentLeads.map((lead) => (
                    <tr key={lead._id} className="hover:bg-[#F4F6FA]">
                      <td className="p-4 font-bold text-[#071B49]">{lead.fullName}</td>
                      <td className="p-4">
                        <div>{lead.email}</div>
                        <div className="text-[11px] text-[#65718A]">{lead.phone}</div>
                      </td>
                      <td className="p-4 text-[#293FAD] font-semibold">{lead.divisionInterest || 'General Civil'}</td>
                      <td className="p-4 font-mono text-[#142B78] font-semibold">{lead.budget || 'Unspecified'}</td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            lead.status === 'New'
                              ? 'bg-red-50 text-[#ED251D] border border-red-200'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>
                      <td className="p-4 text-[#65718A] text-[11px]">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Security Audit Trail Preview */}
        <div className="bg-white border border-[#DCE3EF] rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(7,27,73,0.04)]">
          <div className="p-5 border-b border-[#E9EEF7] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} weight="fill" className="text-emerald-600" />
              <h3 className="text-sm font-bold text-[#071B49] uppercase tracking-wider font-heading">
                Recent Security Audit Logs
              </h3>
            </div>
            <Link
              to="/admin/audit-logs"
              className="text-xs font-bold text-[#293FAD] hover:text-[#ED251D]"
            >
              Full Security Log &rarr;
            </Link>
          </div>

          <div className="p-4 divide-y divide-[#E9EEF7] text-xs">
            {recentLogs.length === 0 ? (
              <div className="py-4 text-center text-[#65718A]">No recent audit logs available.</div>
            ) : (
              recentLogs.slice(0, 5).map((log) => (
                <div key={log._id} className="py-2.5 flex items-center justify-between text-[#65718A]">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] bg-[#E9EEF7] px-2 py-0.5 rounded text-[#142B78] font-bold border border-[#DCE3EF]">
                      {log.action}
                    </span>
                    <span className="text-[#071B49] font-semibold">{log.resource}</span>
                    <span className="text-[#65718A] text-[11px] hidden sm:inline">{log.userEmail || 'System'}</span>
                  </div>
                  <div className="font-mono text-[10px] text-[#65718A]">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
