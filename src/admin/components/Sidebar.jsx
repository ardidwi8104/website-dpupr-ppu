'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Newspaper,
  LogOut,
  Archive,
  HardDrive,
  X,
  Users,
} from 'lucide-react';

const menuItems = [
  {
    path: '/admin-website-pupr-ppu/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    path: '/admin-website-pupr-ppu/manajemen-berita',
    icon: Newspaper,
    label: 'Manajemen Berita',
  },
  {
    path: '/admin-website-pupr-ppu/buku-tamu',
    icon: Users,
    label: 'Buku Tamu Digital',
  },
  {
    path: '/admin-website-pupr-ppu/arsip',
    icon: Archive,
    label: 'Arsip Berita',
  },
  {
    path: '/admin-website-pupr-ppu/ekspor-dan-backup',
    icon: HardDrive,
    label: 'Ekspor & Backup',
  },
];

const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/admin-website-pupr-ppu');
  };

  const handleLinkClick = () => {
    if (setIsMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#1E2B4D]/50 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-[#2D3E6E] text-white
          transition-transform duration-300
          lg:sticky lg:translate-x-0
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <button
          type="button"
          onClick={() => setIsMobileOpen(false)}
          className="absolute right-4 top-4 text-white/70 transition-colors hover:text-[#FBC02D] lg:hidden"
          aria-label="Tutup menu"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <div className="border-b border-white/10 p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white p-1">
              <img
                src="/logo/logo PU.png"
                alt="Logo DPUPR"
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <p className="text-base font-semibold leading-tight">DPUPR PPU</p>
              <p className="mt-0.5 text-xs text-white/55">Admin panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3" aria-label="Navigasi admin">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path || pathname.startsWith(`${item.path}/`);

              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-[#FBC02D] font-semibold text-[#1E2B4D]'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-red-600/90 hover:text-white"
          >
            <LogOut className="h-5 w-5 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>

        <p className="px-6 pb-5 text-xs text-white/35">© 2026 DPUPR PPU</p>
      </aside>
    </>
  );
};

export default Sidebar;
