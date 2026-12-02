import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LockKey, EnvelopeSimple, Eye, EyeSlash, ArrowRight, ShieldCheck, WarningCircle } from '@phosphor-icons/react';
import { api } from '../../lib/api';

export const AdminLoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await api.login({ email, password });
      if (res.success) {
        navigate('/admin/dashboard');
      } else {
        setErrorMessage(res.message || 'Authentication failed');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Invalid email or password. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#071B49] via-[#142B78] to-[#071B49] flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans select-none">
      {/* Subtle Architectural Grid Pattern */}
      <div
        className="absolute inset-0 opacity-8 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(to right, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      ></div>

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-3">
            <img
              src="/logo-white.png"
              alt="TOPEK Construction Limited"
              className="h-12 sm:h-14 w-auto object-contain mx-auto"
            />
          </Link>
          <p className="text-xs text-blue-200 font-mono tracking-wider uppercase mt-1">
            Executive Content Management Portal · RC 1946874
          </p>
        </div>

        {/* Crisp White Corporate Login Card */}
        <div className="bg-white border border-[#DCE3EF] rounded-2xl p-7 sm:p-9 shadow-[0_24px_60px_rgba(4,18,51,0.45)]">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#E9EEF7]">
            <ShieldCheck size={20} weight="fill" className="text-[#293FAD]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#071B49]">
              OWASP Hardened Authentication
            </span>
          </div>

          {errorMessage && (
            <div className="p-3.5 mb-5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2.5 text-xs text-red-700">
              <WarningCircle size={18} weight="fill" className="shrink-0 text-[#ED251D]" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#071B49] mb-1.5">
                Admin Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD] transition-colors"
                  placeholder="admin@topekconstruction.com"
                />
                <EnvelopeSimple size={18} className="absolute left-3.5 top-3 text-[#65718A]" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#071B49] mb-1.5">
                Secret Access Key / Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs pl-10 pr-10 py-3 rounded-xl border border-[#DCE3EF] bg-[#F4F6FA] text-[#17233F] focus:bg-white focus:outline-none focus:border-[#293FAD] transition-colors"
                  placeholder="••••••••••••"
                />
                <LockKey size={18} className="absolute left-3.5 top-3 text-[#65718A]" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-[#65718A] hover:text-[#071B49] cursor-pointer"
                  aria-label="Toggle password view"
                >
                  {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#ED251D] hover:bg-[#C91D18] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-[0_10px_24px_rgba(237,37,29,0.28)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{loading ? 'Authenticating Credentials...' : 'Sign In to Portal'}</span>
                <ArrowRight size={15} weight="bold" />
              </button>
            </div>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E9EEF7] text-center">
            <Link
              to="/"
              className="text-xs text-[#293FAD] hover:text-[#ED251D] transition-colors font-mono font-bold uppercase"
            >
              &larr; Return to Public Website
            </Link>
          </div>
        </div>

        {/* Audit footer note */}
        <p className="text-center text-[11px] text-blue-200/75 mt-6 font-mono">
          Session activity is encrypted & logged in MongoDB audit logs.
        </p>
      </div>
    </div>
  );
};
