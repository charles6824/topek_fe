import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  SquaresFour,
  Buildings,
  Truck,
  EnvelopeOpen,
  ShieldCheck,
  SignOut,
  Globe,
  List,
  X,
  UserCircle
} from '@phosphor-icons/react';
import { api } from '../../lib/api';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    api.getMe()
      .then((res) => {
        if (res.user) {
          setCurrentUser(res.user);
        }
      })
      .catch(() => {
        navigate('/admin/login');
      });
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await api.logout();
    } finally {
      navigate('/admin/login');
    }
  };

  const navLinks = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: <SquaresFour size={20} weight="bold" /> },
    { label: 'Projects Manager', path: '/admin/projects', icon: <Buildings size={20} weight="bold" /> },
    { label: 'Equipment Fleet', path: '/admin/equipment', icon: <Truck size={20} weight="bold" /> },
    { label: 'Leads & RFQ Inbox', path: '/admin/leads', icon: <EnvelopeOpen size={20} weight="bold" /> },
    { label: 'Security Audit Trail', path: '/admin/audit-logs', icon: <ShieldCheck size={20} weight="bold" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6FA] text-[#17233F] flex flex-col md:flex-row font-sans">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-[#071B49] border-b border-[#142B78] p-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-2.5">
          <img src="/gear-mark.png" alt="TOPEK" className="w-8 h-8 object-contain shrink-0" />
          <div>
            <span className="font-heading font-black text-sm text-white">TOPEK</span>
            <span className="text-[10px] bg-[#ED251D] text-white font-bold ml-1.5 px-1.5 py-0.5 rounded">ADMIN CMS</span>
          </div>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-blue-100 hover:text-white"
          aria-label="Toggle admin sidebar"
        >
          {sidebarOpen ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
        </button>
      </div>

      {/* Deep Royal-Navy Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#071B49] border-r border-[#142B78] flex flex-col justify-between p-5 transform transition-transform duration-300 md:translate-x-0 md:static text-white shadow-xl ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6">
          {/* Brand Emblem */}
          <div className="flex items-center gap-3 pb-5 border-b border-white/15">
            <img src="/gear-mark.png" alt="TOPEK" className="w-10 h-10 object-contain shrink-0" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-black text-lg text-white">TOPEK</span>
                <span className="text-[9px] bg-[#ED251D] text-white px-1.5 py-0.5 rounded font-bold tracking-wider">
                  CMS
                </span>
              </div>
              <span className="text-[9px] font-bold tracking-widest text-blue-200/80 uppercase">
                CONSTRUCTION LTD
              </span>
            </div>
          </div>

          {/* Current User Card */}
          {currentUser && (
            <div className="bg-[#142B78]/75 p-3.5 rounded-xl border border-white/15 flex items-center gap-3">
              <UserCircle size={32} weight="duotone" className="text-blue-200 shrink-0" />
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
                <p className="text-[10px] text-blue-200/80 truncate">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[9px] font-mono font-bold uppercase bg-[#293FAD] text-white px-1.5 py-0.5 rounded">
                  {currentUser.role}
                </span>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navLinks.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all ${
                    active
                      ? 'bg-[#ED251D] text-white shadow-[0_6px_16px_rgba(237,37,29,0.35)]'
                      : 'text-blue-100/80 hover:text-white hover:bg-[#142B78]/80'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="pt-6 border-t border-white/15 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-blue-100/85 hover:text-white hover:bg-[#142B78]/80 transition-colors"
          >
            <Globe size={18} weight="bold" />
            <span>View Public Site</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-red-300 hover:text-white hover:bg-[#ED251D]/85 transition-colors cursor-pointer"
          >
            <SignOut size={18} weight="bold" />
            <span>Secure Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area (Clean Cool Light Canvas) */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
