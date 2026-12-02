import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { api } from '../../lib/api';
import {
  CheckCircle,
  Trash,
  X,
  User,
  WarningCircle
} from '@phosphor-icons/react';

export const AdminLeadsPage: React.FC = () => {
  const [leads, setLeads] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [internalNotes, setInternalNotes] = useState('');
  const [leadStatus, setLeadStatus] = useState('New');
  const [notification, setNotification] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const loadLeads = () => {
    const filter = statusFilter === 'All' ? undefined : statusFilter;
    api.getLeads(filter)
      .then((res) => {
        if (res.data) setLeads(res.data);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadLeads();
  }, [statusFilter]);

  const openLeadDrawer = (lead: any) => {
    setSelectedLead(lead);
    setLeadStatus(lead.status || 'New');
    setInternalNotes(lead.notes || '');
  };

  const handleUpdateStatus = async () => {
    if (!selectedLead) return;
    try {
      await api.updateLeadStatus(selectedLead._id, {
        status: leadStatus,
        notes: internalNotes,
      });
      setNotification('Lead status & notes updated successfully');
      setSelectedLead(null);
      loadLeads();
      setTimeout(() => setNotification(null), 3000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error updating lead');
      setTimeout(() => setErrorMessage(null), 4000);
    }
  };

  const confirmDeleteLead = async () => {
    if (!deleteTargetId) return;
    try {
      await api.deleteLead(deleteTargetId);
      setNotification('Lead deleted successfully');
      if (selectedLead && selectedLead._id === deleteTargetId) setSelectedLead(null);
      setDeleteTargetId(null);
      loadLeads();
      setTimeout(() => setNotification(null), 3000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error deleting lead');
      setTimeout(() => setErrorMessage(null), 4000);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE3EF]">
          <div>
            <h1 className="text-2xl font-black text-[#071B49] font-heading uppercase tracking-tight">
              Client RFQ & Leads Inbox
            </h1>
            <p className="text-xs text-[#65718A] mt-1">
              Live prospective inquiries, tenders, and quotation requests submitted through the portal
            </p>
          </div>

          {/* Status Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#DCE3EF] shadow-2xs">
            {['All', 'New', 'In-Review', 'Contacted', 'Closed'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#142B78] text-white shadow-xs'
                    : 'text-[#65718A] hover:text-[#071B49]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {notification && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs text-emerald-800 font-medium">
            <CheckCircle size={18} weight="fill" className="text-emerald-600 shrink-0" />
            <span>{notification}</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700 font-medium">
            <WarningCircle size={18} weight="fill" className="text-[#ED251D] shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Leads Table */}
        <div className="bg-white border border-[#DCE3EF] rounded-2xl overflow-hidden shadow-[0_6px_22px_rgba(7,27,73,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#17233F]">
              <thead className="bg-[#F4F6FA] text-[#65718A] uppercase tracking-wider text-[10px] font-bold border-b border-[#DCE3EF]">
                <tr>
                  <th className="p-4">Contact Person</th>
                  <th className="p-4">Client / Organization</th>
                  <th className="p-4">Division Interest</th>
                  <th className="p-4">Budget Range</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Submission Date</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9EEF7]">
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-[#65718A]">
                      No quotation requests found for this filter.
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr
                      key={lead._id}
                      onClick={() => openLeadDrawer(lead)}
                      className="hover:bg-[#F4F6FA]/75 transition-colors cursor-pointer"
                    >
                      <td className="p-4 font-bold text-[#071B49] flex items-center gap-2">
                        <User size={16} className="text-[#293FAD]" />
                        <span>{lead.fullName}</span>
                      </td>
                      <td className="p-4 text-[#17233F] font-semibold">
                        {lead.organization || 'Individual Client'}
                      </td>
                      <td className="p-4 text-[#293FAD] font-semibold">
                        {lead.divisionInterest || 'General Civil Engineering'}
                      </td>
                      <td className="p-4 font-mono text-[#142B78] font-semibold">
                        {lead.budget || 'Not specified'}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            lead.status === 'New'
                              ? 'bg-red-50 text-[#ED251D] border border-red-200'
                              : lead.status === 'In-Review'
                              ? 'bg-[#E9EEF7] text-[#293FAD] border border-[#DCE3EF]'
                              : lead.status === 'Contacted'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-[#65718A]'
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>
                      <td className="p-4 text-[#65718A] text-[11px] font-mono">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setDeleteTargetId(lead._id)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-[#ED251D] text-[#ED251D] hover:text-white transition-colors cursor-pointer"
                          title="Delete Lead"
                        >
                          <Trash size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Inspection Drawer */}
        {selectedLead && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B49]/75 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white border border-[#DCE3EF] rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl my-auto">
              <div className="bg-[#071B49] p-5 flex items-center justify-between text-white">
                <div>
                  <h3 className="text-base font-bold font-heading uppercase">
                    Quotation Request Review
                  </h3>
                  <span className="text-xs text-blue-200 font-mono">
                    ID: {selectedLead._id} · Received {new Date(selectedLead.createdAt).toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="p-1 text-blue-200 hover:text-white cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3 p-4 bg-[#F4F6FA] rounded-xl border border-[#DCE3EF]">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#65718A] block">Name</span>
                    <span className="text-xs font-bold text-[#071B49]">{selectedLead.fullName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#65718A] block">Organization</span>
                    <span className="text-xs text-[#17233F]">{selectedLead.organization || 'None'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#65718A] block">Email</span>
                    <a href={`mailto:${selectedLead.email}`} className="text-xs text-[#293FAD] font-semibold hover:underline">
                      {selectedLead.email}
                    </a>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#65718A] block">Phone</span>
                    <a href={`tel:${selectedLead.phone}`} className="text-xs text-[#142B78] font-semibold hover:underline">
                      {selectedLead.phone}
                    </a>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#071B49] block mb-1">
                    Project Brief & Specifications:
                  </span>
                  <div className="p-4 bg-[#F4F6FA] rounded-xl border border-[#DCE3EF] text-xs text-[#17233F] leading-relaxed font-sans whitespace-pre-wrap">
                    {selectedLead.message}
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#E9EEF7] rounded-xl border border-[#DCE3EF] text-xs text-[#071B49]">
                  <span><strong>Division:</strong> {selectedLead.divisionInterest || 'General'}</span>
                  <span><strong>Budget:</strong> <span className="font-mono text-[#293FAD] font-bold">{selectedLead.budget || 'Open'}</span></span>
                </div>

                <div className="pt-2 space-y-3 border-t border-[#E9EEF7]">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                      Update Review Status
                    </label>
                    <select
                      value={leadStatus}
                      onChange={(e) => setLeadStatus(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                    >
                      <option value="New">New (Unaddressed)</option>
                      <option value="In-Review">In-Review (Estimating Team Analyzing)</option>
                      <option value="Contacted">Contacted (Called / Emailed Client)</option>
                      <option value="Closed">Closed (Contract Finalized or Archived)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                      Internal Engineering Estimator Notes
                    </label>
                    <textarea
                      rows={3}
                      value={internalNotes}
                      onChange={(e) => setInternalNotes(e.target.value)}
                      placeholder="e.g. Sent BOQ template, site inspection scheduled for Thursday in Ikeja..."
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD] resize-none"
                    ></textarea>
                  </div>
                </div>

                <div className="pt-3 flex justify-end gap-3 border-t border-[#E9EEF7]">
                  <button
                    type="button"
                    onClick={() => setSelectedLead(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#65718A] hover:text-[#071B49] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handleUpdateStatus}
                    className="bg-[#ED251D] hover:bg-[#C91D18] text-white px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow cursor-pointer"
                  >
                    Save Status & Notes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteTargetId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B49]/75 backdrop-blur-sm">
            <div className="bg-white border border-[#DCE3EF] rounded-2xl w-full max-w-sm p-6 shadow-2xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-[#ED251D]">
                  <WarningCircle size={22} weight="fill" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#071B49] uppercase tracking-tight">Delete Lead</h4>
                  <p className="text-xs text-[#65718A]">This action cannot be undone.</p>
                </div>
              </div>
              <p className="text-xs text-[#17233F]">
                Are you sure you want to permanently delete this client inquiry?
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteTargetId(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#65718A] hover:text-[#071B49] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmDeleteLead}
                  className="bg-[#ED251D] hover:bg-[#C91D18] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
