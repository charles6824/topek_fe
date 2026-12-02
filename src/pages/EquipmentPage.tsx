import React, { useState, useEffect } from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { EQUIPMENT_LIST, type EquipmentItem } from '../data/topekData';
import { api } from '../lib/api';
import { CheckCircle, MagnifyingGlass, Truck, CheckSquare, Square, ArrowRight, X } from '@phosphor-icons/react';

interface EquipmentPageProps {
  onOpenContact: (service?: string) => void;
}

export const EquipmentPage: React.FC<EquipmentPageProps> = ({ onOpenContact }) => {
  const [equipmentList, setEquipmentList] = useState<EquipmentItem[]>(EQUIPMENT_LIST);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedUnits, setSelectedUnits] = useState<string[]>([]);

  const categories = [
    'all',
    'Earthmoving',
    'Lifting & Cranes',
    'Concrete & Paving',
    'Haulage & Logistics',
    'Survey & Testing',
    'Power & Welding'
  ];

  const oemBrands = ['CATERPILLAR (CAT)', 'SANY', 'IVECO', 'HOWO / SINOTRUK', 'LEICA GEOSYSTEMS', 'CUMMINS'];

  useEffect(() => {
    api.getEquipment()
      .then((res) => {
        if (res.data && Array.isArray(res.data) && res.data.length > 0) {
          const mapped: EquipmentItem[] = res.data.map((eq: any) => ({
            id: eq._id || eq.id,
            name: eq.name,
            category: eq.category,
            quantity: eq.quantity,
            specifications: eq.specifications,
            status: eq.status || 'Operational',
          }));
          setEquipmentList(mapped);
        }
      })
      .catch(() => {});
  }, []);

  const toggleUnit = (name: string) => {
    setSelectedUnits((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const filteredEquipment = equipmentList.filter((item) => {
    const matchesCat = filter === 'all' || item.category.toLowerCase() === filter.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.specifications.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-[#F4F6FA]">
      <PageBanner
        title="70+ Construction & Heavy"
        titleAccent="Equipment Units"
        badge="30+ OWNED HEAVY MACHINES · CAT · SANY · IVECO · HOWO"
        subtitle="In-house inventory of 70+ construction and heavy equipment units — including 30+ owned heavy machines — enabling zero-delay mobilization nationwide."
        breadcrumbs={[
          { label: 'Company Overview', path: '/who-we-are' },
          { label: 'Equipment Fleet' }
        ]}
        bgImage="/assets/divisions/div-08-heavy-haulage.jpg"
      />

      {/* Fleet Readiness & OEM Brand Showcase Strip */}
      <section className="py-10 bg-white border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative h-44 rounded-2xl overflow-hidden border border-[#DCE3EF] bg-[#071B49] group">
              <img
                src="/assets/divisions/div-08-heavy-haulage.jpg"
                alt="Heavy Haulage & Pipe Transport"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/90 via-transparent to-transparent flex items-end p-4">
                <div>
                  <span className="text-[10px] font-mono text-blue-200 uppercase font-bold block">Haulage &amp; Logistics</span>
                  <p className="text-sm font-bold text-white font-heading">Multi-Axle Flatbeds &amp; Lowbeds</p>
                </div>
              </div>
            </div>
            <div className="relative h-44 rounded-2xl overflow-hidden border border-[#DCE3EF] bg-[#071B49] group">
              <img
                src="/assets/projects/global-earth/global-earth-site.jpg"
                alt="Heavy Excavators on Site"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/90 via-transparent to-transparent flex items-end p-4">
                <div>
                  <span className="text-[10px] font-mono text-blue-200 uppercase font-bold block">Earthmoving Iron</span>
                  <p className="text-sm font-bold text-white font-heading">30+ Owned Heavy Machines</p>
                </div>
              </div>
            </div>
            <div className="relative h-44 rounded-2xl overflow-hidden border border-[#DCE3EF] bg-[#071B49] group">
              <img
                src="/assets/divisions/div-06-procurement.jpg"
                alt="Crane Truck & Pipe Handling"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/90 via-transparent to-transparent flex items-end p-4">
                <div>
                  <span className="text-[10px] font-mono text-blue-200 uppercase font-bold block">Lifting &amp; Rigging</span>
                  <p className="text-sm font-bold text-white font-heading">Mobile Cranes &amp; Site HIABs</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E9EEF7]">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#293FAD]">
              Core OEM Fleet Brands:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {oemBrands.map((brand) => (
                <span
                  key={brand}
                  className="px-3 py-1 rounded-lg bg-[#F4F6FA] border border-[#DCE3EF] text-[11px] font-extrabold font-heading text-[#071B49] tracking-wide"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F4F6FA] border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Search */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#DCE3EF]">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-1 bg-[#ED251D] rounded-full"></div>
                <span className="font-mono text-[11px] font-bold text-[#293FAD] uppercase tracking-[0.2em]">
                  Select One or Multiple Units for Rapid Mobilization
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#071B49] font-heading tracking-tight">
                EQUIPMENT FLEET INVENTORY <span className="text-[#ED251D]">({filteredEquipment.length})</span>
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search equipment, specs, tonnage..."
                className="w-full text-xs pl-9 pr-4 py-3 rounded-xl border border-[#DCE3EF] focus:outline-none focus:border-[#293FAD] bg-white shadow-2xs text-[#17233F]"
              />
              <MagnifyingGlass size={16} weight="bold" className="absolute left-3 top-3.5 text-[#293FAD]" />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                  filter === cat
                    ? 'bg-[#142B78] text-white border-[#142B78] shadow-xs'
                    : 'bg-white text-[#65718A] border-[#DCE3EF] hover:border-[#293FAD] hover:text-[#071B49]'
                }`}
              >
                {cat === 'all' ? 'All Fleet Units' : cat}
              </button>
            ))}
          </div>

          {/* Multi-Unit Mobilization Tray */}
          {selectedUnits.length > 0 && (
            <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-[#071B49] text-white border border-[#142B78] shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-200 font-bold">
                  <Truck size={16} weight="fill" className="text-[#ED251D]" />
                  <span>{selectedUnits.length} Equipment {selectedUnits.length === 1 ? 'Unit' : 'Units'} Selected for Mobilization Quote</span>
                </div>
                <p className="text-xs text-blue-100/80 line-clamp-1">
                  {selectedUnits.join(' · ')}
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={() => setSelectedUnits([])}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
                >
                  <X size={13} weight="bold" />
                  <span>Clear</span>
                </button>
                <button
                  onClick={() => onOpenContact(`Multi-Unit Equipment Mobilization: ${selectedUnits.join(', ')}`)}
                  className="inline-flex items-center gap-2 bg-[#ED251D] hover:bg-[#C91D18] text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm"
                >
                  <span>Request Consolidated Quote</span>
                  <ArrowRight size={14} weight="bold" />
                </button>
              </div>
            </div>
          )}

          {/* Equipment Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEquipment.map((eq) => {
              const isSelected = selectedUnits.includes(eq.name);

              return (
                <div
                  key={eq.id}
                  className={`bg-white p-6 rounded-2xl border shadow-[0_6px_22px_rgba(7,27,73,0.04)] hover:shadow-[0_14px_32px_rgba(7,27,73,0.1)] transition-all duration-300 flex flex-col justify-between group ${
                    isSelected ? 'border-[#293FAD] ring-2 ring-[#293FAD]/20' : 'border-[#DCE3EF] hover:border-[#293FAD]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#293FAD] bg-[#E9EEF7] px-2.5 py-1 rounded-md border border-[#DCE3EF]">
                        {eq.category}
                      </span>
                      <span className="text-xs font-bold text-white font-mono bg-[#142B78] px-2.5 py-1 rounded-md">
                        {eq.quantity}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#071B49] group-hover:text-[#293FAD] transition-colors font-heading leading-snug">
                      {eq.name}
                    </h3>

                    <p className="text-xs text-[#65718A] mt-2.5 font-sans leading-relaxed">
                      <strong className="text-[#17233F]">Specs:</strong> {eq.specifications}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E9EEF7] flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold font-mono ${
                      eq.status === 'Operational' ? 'text-emerald-700' : 'text-[#293FAD]'
                    }`}>
                      <CheckCircle size={14} weight="fill" className={eq.status === 'Operational' ? 'text-emerald-600' : 'text-[#293FAD]'} />
                      <span>{eq.status}</span>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleUnit(eq.name)}
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#142B78] text-white border-[#142B78]'
                            : 'bg-[#F4F6FA] text-[#17233F] border-[#DCE3EF] hover:border-[#293FAD]'
                        }`}
                      >
                        {isSelected ? <CheckSquare size={14} weight="fill" /> : <Square size={14} />}
                        <span>{isSelected ? 'Added' : 'Select'}</span>
                      </button>
                      <button
                        onClick={() => onOpenContact(`Equipment Mobilization Request: ${eq.name}`)}
                        className="text-xs font-bold uppercase text-[#ED251D] hover:text-[#142B78] transition-colors cursor-pointer"
                      >
                        Quote &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredEquipment.length === 0 && (
            <div className="text-center py-12 text-sm text-[#65718A] bg-white rounded-2xl border border-[#DCE3EF]">
              No equipment found matching &ldquo;{search}&rdquo;.
            </div>
          )}
        </div>
      </section>

      <CtaBanner onContactClick={() => onOpenContact('Heavy Equipment Mobilization')} />
    </div>
  );
};
