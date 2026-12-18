import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { api } from '../../lib/api';
import { PROJECTS } from '../../data/topekData';
import {
  Plus,
  PencilSimple,
  Trash,
  MagnifyingGlass,
  X,
  CheckCircle,
  WarningCircle,
  ArrowsClockwise,
  Images
} from '@phosphor-icons/react';

function mapStaticProjects() {
  return PROJECTS.map((p, idx) => ({
    _id: p.id,
    isStaticFallback: true,
    title: p.title,
    client: p.client,
    scope: p.scope,
    location: p.location,
    year: p.year,
    status: p.status,
    category: p.category,
    division: p.division,
    featured: p.featured,
    mainImage: p.image,
    galleryImages: p.galleryImages || [p.image],
    order: idx + 1,
  }));
}

export const AdminProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<any[]>(mapStaticProjects);
  const [dbProjectsRaw, setDbProjectsRaw] = useState<any[]>([]);
  const [needsSync, setNeedsSync] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    client: '',
    scope: '',
    location: '',
    year: '2026 - Till date',
    status: 'Ongoing',
    category: 'civil-infrastructure',
    division: 'Construction & Civil Engineering',
    featured: true,
    mainImage: '/assets/projects/ardagh-warehouse-gallery.jpg',
    galleryImagesText: '',
  });

  const loadProjects = () => {
    api.getProjects()
      .then((res) => {
        const dbList: any[] = res.data || [];
        setDbProjectsRaw(dbList);

        const staticList = mapStaticProjects();
        if (dbList.length === 0) {
          setProjects(staticList);
          setNeedsSync(true);
          return;
        }

        // Check if DB matches our latest curated portfolio (titles, years, images, gallery counts)
        const dbMatchesCurrent = staticList.every((sp) =>
          dbList.some(
            (dp) =>
              dp.title === sp.title &&
              dp.location === sp.location &&
              dp.mainImage === sp.mainImage &&
              dp.year === sp.year &&
              dp.status === sp.status &&
              (dp.galleryImages?.length || 0) === sp.galleryImages.length
          )
        );
        setNeedsSync(!dbMatchesCurrent);

        if (dbMatchesCurrent) {
          setProjects(dbList);
        } else {
          // Display the latest curated state immediately, paired with matching DB IDs where possible
          const merged = staticList.map((sp, idx) => {
            const match =
              dbList.find((dp) => dp.title === sp.title) ||
              dbList.find((dp) => dp.order === idx + 1);
            return match
              ? { ...sp, _id: match._id, isStaticFallback: false }
              : sp;
          });
          // Append any extra custom projects created beyond the 11 core ones
          const usedIds = new Set(merged.map((m) => m._id));
          const extras = dbList.filter((dp) => !usedIds.has(dp._id) && dp.order > staticList.length);
          setProjects([...merged, ...extras]);
        }
      })
      .catch((err) => {
        console.error(err);
        setProjects(mapStaticProjects());
      });
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleSyncToMongo = async () => {
    setSyncing(true);
    setErrorMessage(null);
    try {
      const staticList = mapStaticProjects();
      for (let i = 0; i < staticList.length; i++) {
        const sp = staticList[i];
        const payload = {
          title: sp.title,
          client: sp.client,
          scope: sp.scope,
          location: sp.location,
          year: sp.year,
          status: sp.status,
          category: sp.category,
          division: sp.division,
          featured: sp.featured,
          mainImage: sp.mainImage,
          galleryImages: sp.galleryImages,
          order: sp.order,
        };
        const existing =
          dbProjectsRaw.find((dp) => dp.title === sp.title) ||
          dbProjectsRaw.find((dp) => dp.order === sp.order) ||
          dbProjectsRaw[i];
        if (existing && existing._id) {
          await api.updateProject(existing._id, payload);
        } else {
          await api.createProject(payload);
        }
      }
      setNotification('All 11 current projects & galleries synchronized to MongoDB!');
      setNeedsSync(false);
      loadProjects();
      setTimeout(() => setNotification(null), 4000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Could not sync projects to MongoDB');
      setTimeout(() => setErrorMessage(null), 5000);
    } finally {
      setSyncing(false);
    }
  };

  const openCreateModal = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      client: '',
      scope: '',
      location: '',
      year: '2026 - Till date',
      status: 'Ongoing',
      category: 'civil-infrastructure',
      division: 'Construction & Civil Engineering',
      featured: true,
      mainImage: '/assets/projects/ardagh-warehouse-gallery.jpg',
      galleryImagesText: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (proj: any) => {
    setEditingProject(proj);
    setFormData({
      title: proj.title,
      client: proj.client,
      scope: proj.scope,
      location: proj.location,
      year: proj.year || '',
      status: proj.status,
      category: proj.category,
      division: proj.division || '',
      featured: !!proj.featured,
      mainImage: proj.mainImage,
      galleryImagesText: (proj.galleryImages || []).join('\n'),
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const galleryImages = formData.galleryImagesText
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: formData.title,
      client: formData.client,
      scope: formData.scope,
      location: formData.location,
      year: formData.year,
      status: formData.status,
      category: formData.category,
      division: formData.division,
      featured: formData.featured,
      mainImage: formData.mainImage,
      galleryImages: galleryImages.length > 0 ? galleryImages : [formData.mainImage],
    };

    try {
      if (editingProject && !editingProject.isStaticFallback) {
        await api.updateProject(editingProject._id, payload);
        setNotification('Project updated successfully in MongoDB');
      } else {
        await api.createProject(payload);
        setNotification('Project saved to MongoDB database');
      }
      setModalOpen(false);
      loadProjects();
      setTimeout(() => setNotification(null), 3000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error saving project');
      setTimeout(() => setErrorMessage(null), 4000);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteProject(id);
      setDeleteConfirmId(null);
      setNotification('Project removed from database');
      loadProjects();
      setTimeout(() => setNotification(null), 3000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error deleting project');
      setTimeout(() => setErrorMessage(null), 4000);
    }
  };

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.client.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE3EF]">
          <div>
            <h1 className="text-2xl font-black text-[#071B49] font-heading uppercase tracking-tight">
              Verified Projects & Gallery Manager
            </h1>
            <p className="text-xs text-[#65718A] mt-1">
              Manage all 11 current engineering projects, timelines, statuses, and photo galleries
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {needsSync && (
              <button
                onClick={handleSyncToMongo}
                disabled={syncing}
                className="inline-flex items-center gap-2 bg-[#142B78] hover:bg-[#293FAD] text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer disabled:opacity-60"
              >
                <ArrowsClockwise size={16} weight="bold" className={syncing ? 'animate-spin' : ''} />
                <span>{syncing ? 'Syncing to DB...' : 'Sync Current Portfolio to DB'}</span>
              </button>
            )}

            <button
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
            >
              <Plus size={16} weight="bold" />
              <span>Add New Project</span>
            </button>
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

        {/* Search */}
        <div className="flex items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by title, client, location..."
              className="w-full text-xs pl-9 pr-4 py-2.5 rounded-xl border border-[#DCE3EF] bg-white text-[#17233F] focus:outline-none focus:border-[#293FAD] shadow-2xs"
            />
            <MagnifyingGlass size={16} className="absolute left-3 top-3 text-[#65718A]" />
          </div>

          <span className="text-xs font-mono font-bold text-[#293FAD]">
            Showing {filtered.length} of {projects.length}
          </span>
        </div>

        {/* Projects Table */}
        <div className="bg-white border border-[#DCE3EF] rounded-2xl overflow-hidden shadow-[0_6px_22px_rgba(7,27,73,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#17233F]">
              <thead className="bg-[#F4F6FA] text-[#65718A] uppercase tracking-wider text-[10px] font-bold border-b border-[#DCE3EF]">
                <tr>
                  <th className="p-4">Project Photo & Title</th>
                  <th className="p-4">Client</th>
                  <th className="p-4">Gallery</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9EEF7]">
                {filtered.map((proj) => (
                  <tr key={proj._id} className="hover:bg-[#F4F6FA]/75 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={proj.mainImage}
                          alt={proj.title}
                          className="w-14 h-11 object-cover rounded-lg bg-[#071B49] border border-[#DCE3EF] shrink-0"
                          onError={(e) => {
                            (e.currentTarget as any).src = '/assets/projects/ardagh-warehouse-gallery.jpg';
                          }}
                        />
                        <div>
                          <p className="font-bold text-[#071B49] line-clamp-1">{proj.title}</p>
                          <p className="text-[10px] text-[#65718A] font-mono mt-0.5">{proj.year}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-[#293FAD]">{proj.client}</td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E9EEF7] text-[#142B78] font-mono text-[10px] font-bold">
                        <Images size={12} weight="bold" />
                        {(proj.galleryImages?.length || 1)} Photos
                      </span>
                    </td>
                    <td className="p-4 text-[#65718A]">{proj.location}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          proj.status === 'Ongoing'
                            ? 'bg-red-50 text-[#ED251D] border border-red-200'
                            : 'bg-[#E9EEF7] text-[#142B78] border border-[#DCE3EF]'
                        }`}
                      >
                        {proj.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(proj)}
                          className="p-1.5 rounded-lg bg-[#E9EEF7] hover:bg-[#142B78] text-[#142B78] hover:text-white transition-colors cursor-pointer"
                          title="Edit Project"
                        >
                          <PencilSimple size={16} />
                        </button>
                        {!proj.isStaticFallback && (
                          <button
                            onClick={() => setDeleteConfirmId(proj._id)}
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-[#ED251D] text-[#ED251D] hover:text-white transition-colors cursor-pointer"
                            title="Delete Project"
                          >
                            <Trash size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Add/Edit Project */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B49]/75 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white border border-[#DCE3EF] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl my-auto">
              <div className="bg-[#071B49] p-5 flex items-center justify-between text-white">
                <h3 className="text-base font-bold font-heading uppercase">
                  {editingProject ? 'Edit Project Details' : 'Register New Project'}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 text-blue-200 hover:text-white cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                      Client / Operator *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.client}
                      onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                      placeholder="e.g. NNPC/NGML or BUA Cement"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                      Site Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                      placeholder="e.g. Ikeja, Lagos"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                      Status *
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                    >
                      <option value="Ongoing">Ongoing</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                      Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                    >
                      <option value="civil-infrastructure">Civil Infrastructure</option>
                      <option value="gas-energy">Gas & Energy EPC</option>
                      <option value="industrial-commercial">Industrial & Commercial</option>
                      <option value="specialized">Specialized Civil</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                      Timeline / Year
                    </label>
                    <input
                      type="text"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                      placeholder="2026 - Till date"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                    Main Photo Asset Path / URL *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.mainImage}
                    onChange={(e) => setFormData({ ...formData, mainImage: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                    Gallery Photo Paths (One per line)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.galleryImagesText}
                    onChange={(e) => setFormData({ ...formData, galleryImagesText: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD] font-mono resize-none"
                    placeholder="/assets/projects/photo-1.jpg"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                    Scope of Engineering Works *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD] resize-none"
                    placeholder="Describe technical engineering deliverables, foundation piling, earthmoving, etc..."
                  ></textarea>
                </div>

                <div className="pt-3 flex justify-end gap-3 border-t border-[#E9EEF7]">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#65718A] hover:text-[#071B49] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#ED251D] hover:bg-[#C91D18] text-white px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow cursor-pointer"
                  >
                    Save Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B49]/75 backdrop-blur-sm">
            <div className="bg-white border border-[#DCE3EF] rounded-2xl p-6 max-w-sm w-full space-y-4 text-center shadow-2xl">
              <WarningCircle size={48} weight="fill" className="text-[#ED251D] mx-auto" />
              <h4 className="text-base font-bold text-[#071B49] font-heading">Delete Project?</h4>
              <p className="text-xs text-[#65718A]">
                Are you sure you want to delete this project from the database? This action is permanent and recorded in the audit trail.
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#65718A] hover:text-[#071B49] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirmId)}
                  className="bg-[#ED251D] hover:bg-[#C91D18] text-white px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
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
