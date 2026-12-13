'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        router.push('/admin-website-pupr-ppu/dashboard');
      } else {
        setError(result.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="animate-fadeInUp flex min-h-screen bg-[#f8fafc]">
      {/* Brand panel */}
      <aside className="relative hidden w-[46%] flex-col justify-between bg-[#1e2b4d] p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#f8fafc] p-1">
            <img src="/logo/logo PU.png" alt="Logo DPUPR" className="h-full w-full object-contain" />
          </span>
          <div>
            <p className="text-sm font-semibold leading-tight">DPUPR PPU</p>
            <p className="text-xs text-white/55">Kabupaten Penajam Paser Utara</p>
          </div>
        </div>

        <div>
          <span className="block h-px w-10 bg-[#fbc02d]" aria-hidden="true" />
          <p className="mt-6 max-w-sm text-2xl font-semibold leading-snug tracking-tight">
            Panel administrasi untuk mengelola berita, konten, dan layanan publik.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            Akses terbatas untuk administrator dinas. Setiap perubahan langsung tampil di situs
            publik.
          </p>
        </div>

        <p className="text-xs text-white/35">
          © 2026 Dinas Pekerjaan Umum dan Penataan Ruang
        </p>
      </aside>

      {/* Form panel */}
      <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <Link
            href="/"
            className="inline-flex min-h-9 items-center gap-2 text-sm text-[#4b5563] transition-colors hover:text-[#2d3e6e]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Kembali ke situs
          </Link>

          <div className="mt-8 flex items-center gap-3 lg:hidden">
            <img src="/logo/logo PUPR.png" alt="Logo DPUPR" className="h-10 w-auto object-contain" />
          </div>

          <h1 className="mt-8 text-2xl font-semibold tracking-tight text-[#2d3e6e] lg:mt-10">
            Masuk ke panel admin
          </h1>
          <p className="mt-2 text-sm text-[#4b5563]">
            Gunakan akun administrator dinas untuk melanjutkan.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#2d3e6e]">
                Email admin
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admindpuprppu@gmail.com"
                autoComplete="username"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#2d3e6e] placeholder:text-[#6b7280] focus:border-[#2d3e6e] focus:outline-none focus:ring-1 focus:ring-[#2d3e6e]"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#2d3e6e]">
                Kata sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 pr-11 text-sm text-[#2d3e6e] placeholder:text-[#6b7280] focus:border-[#2d3e6e] focus:outline-none focus:ring-1 focus:ring-[#2d3e6e]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#6b7280] transition-colors hover:bg-[#f8fafc] hover:text-[#2d3e6e]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-lg bg-[#2d3e6e] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e2b4d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fbc02d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Memproses…' : 'Masuk'}
            </button>
          </form>

          <p className="mt-8 border-t border-slate-200 pt-5 text-xs leading-relaxed text-[#6b7280]">
            Portal ini hanya untuk administrator sistem. Setiap aktivitas login akan dicatat.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;
