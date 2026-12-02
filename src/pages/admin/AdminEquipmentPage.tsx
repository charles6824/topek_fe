import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { api } from '../../lib/api';
import { EQUIPMENT_LIST } from '../../data/topekData';
import {
  Plus,
  PencilSimple,
  Trash,
  MagnifyingGlass,
  X,
  CheckCircle,
  WarningCircle
} from '@phosphor-icons/react';

function mapStaticEquipment() {
  return EQUIPMENT_LIST.map((eq, idx) => ({
    _id: eq.id,
    isStaticFallback: true,
    name: eq.name,
    category: eq.category,
    quantity: eq.quantity,
    specifications: eq.specifications,
    status: eq.status,
    order: idx + 1,
  }));
}

export const AdminEquipmentPage: React.FC = () => {
  const [equipment, setEquipment] = useState<any[]>(mapStaticEquipment);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Earthmoving',
    quantity: '1 Unit',
    specifications: '',
    status: 'Operational',
  });

  const loadEquipment = () => {
    api.getEquipment()
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setEquipment(res.data);
        } else {
          setEquipment(mapStaticEquipment());
        }
      })
      .catch((err) => {
        console.error(err);
        setEquipment(mapStaticEquipment());
      });
  };

  useEffect(() => {
    loadEquipment();
  }, []);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      category: 'Earthmoving',
      quantity: '1 Unit',
      specifications: '',
      status: 'Operational',
    });
    setModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      specifications: item.specifications,
      status: item.status || 'Operational',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem && !editingItem.isStaticFallback) {
        await api.updateEquipment(editingItem._id, formData);
        setNotification('Equipment unit updated');
      } else {
        await api.createEquipment(formData);
        setNotification('Machinery unit saved to fleet database');
      }
      setModalOpen(false);
      loadEquipment();
      setTimeout(() => setNotification(null), 3000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error saving equipment');
      setTimeout(() => setErrorMessage(null), 4000);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteEquipment(id);
      setDeleteConfirmId(null);
      setNotification('Machinery removed from fleet');
      loadEquipment();
      setTimeout(() => setNotification(null), 3000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error deleting equipment');
      setTimeout(() => setErrorMessage(null), 4000);
    }
  };

  const filtered = equipment.filter(
    (eq) =>
      eq.name.toLowerCase().includes(search.toLowerCase()) ||
      eq.category.toLowerCase().includes(search.toLowerCase()) ||
      eq.specifications.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE3EF]">
          <div>
            <h1 className="text-2xl font-black text-[#071B49] font-heading uppercase tracking-tight">
              Machinery & Fleet Manager
            </h1>
            <p className="text-xs text-[#65718A] mt-1">
              70+ Construction & Heavy Equipment Units · 30+ Owned Heavy Machines (CAT, Sany, IVECO & Howo Fleet)
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
          >
            <Plus size={16} weight="bold" />
            <span>Add Machinery Unit</span>
          </button>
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
              placeholder="Filter equipment by model, capacity..."
              className="w-full text-xs pl-9 pr-4 py-2.5 rounded-xl border border-[#DCE3EF] bg-white text-[#17233F] focus:outline-none focus:border-[#293FAD] shadow-2xs"
            />
            <MagnifyingGlass size={16} className="absolute left-3 top-3 text-[#65718A]" />
          </div>

          <span className="text-xs font-mono font-bold text-[#293FAD]">
            {filtered.length} Fleet Lines Listed
          </span>
        </div>

        {/* Equipment Table */}
        <div className="bg-white border border-[#DCE3EF] rounded-2xl overflow-hidden shadow-[0_6px_22px_rgba(7,27,73,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#17233F]">
              <thead className="bg-[#F4F6FA] text-[#65718A] uppercase tracking-wider text-[10px] font-bold border-b border-[#DCE3EF]">
                <tr>
                  <th className="p-4">Equipment Model</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Fleet Quantity</th>
                  <th className="p-4">Specifications</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9EEF7]">
                {filtered.map((item) => (
                  <tr key={item._id} className="hover:bg-[#F4F6FA]/75 transition-colors">
                    <td className="p-4 font-bold text-[#071B49]">{item.name}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#E9EEF7] text-[#142B78] border border-[#DCE3EF] font-semibold">
                        {item.category}
                      </span>
                    </td>
                    <td className="p-4 font-mono font-bold text-[#293FAD]">{item.quantity}</td>
                    <td className="p-4 text-[#65718A] max-w-xs truncate">{item.specifications}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.status === 'Operational'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : item.status === 'Mobilized'
                            ? 'bg-[#E9EEF7] text-[#293FAD] border border-[#DCE3EF]'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(item)}
                          className="p-1.5 rounded-lg bg-[#E9EEF7] hover:bg-[#142B78] text-[#142B78] hover:text-white transition-colors cursor-pointer"
                        >
                          <PencilSimple size={16} />
                        </button>
                        {!item.isStaticFallback && (
                          <button
                            onClick={() => setDeleteConfirmId(item._id)}
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-[#ED251D] text-[#ED251D] hover:text-white transition-colors cursor-pointer"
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

        {/* Modal: Add/Edit Equipment */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B49]/75 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white border border-[#DCE3EF] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl my-auto">
              <div className="bg-[#071B49] p-5 flex items-center justify-between text-white">
                <h3 className="text-base font-bold font-heading uppercase">
                  {editingItem ? 'Edit Equipment Unit' : 'Register Machinery Unit'}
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
                    Equipment Model & Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                    placeholder="e.g. CAT 330D Crawler Excavator"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                      Fleet Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                    >
                      <option value="Earthmoving">Earthmoving</option>
                      <option value="Lifting & Cranes">Lifting & Cranes</option>
                      <option value="Concrete & Paving">Concrete & Paving</option>
                      <option value="Haulage & Logistics">Haulage & Logistics</option>
                      <option value="Survey & Testing">Survey & Testing</option>
                      <option value="Power & Welding">Power & Welding</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                      Fleet Quantity *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                      placeholder="e.g. 4 Units"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                    Readiness Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD]"
                  >
                    <option value="Operational">Operational (Ready to Mobilize)</option>
                    <option value="Mobilized">Mobilized (Active on Site)</option>
                    <option value="Under Maintenance">Under Routine Maintenance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#071B49] mb-1">
                    Technical Specifications *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.specifications}
                    onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD] resize-none"
                    placeholder="Horsepower, bucket capacity, boom reach, hydraulic attachments..."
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
                    Save Equipment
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
              <h4 className="text-base font-bold text-[#071B49] font-heading">Remove Machinery?</h4>
              <p className="text-xs text-[#65718A]">
                Are you sure you want to remove this equipment record from the fleet database?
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
