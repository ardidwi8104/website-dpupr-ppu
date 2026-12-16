'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';

const bidangItems = [
  { label: 'Bagian Umum & Sunram', href: '/kegiatan/bagian-umum-sunram' },
  { label: 'UPT-PU Lab dan Alat Berat', href: '/kegiatan/upt-lab-alat-berat' },
  { label: 'UPT-PU Penajam', href: '/kegiatan/upt-penajam' },
  { label: 'UPT-PU Sepaku', href: '/kegiatan/upt-sepaku' },
  { label: 'UPT-PU Waru', href: '/kegiatan/upt-waru' },
  { label: 'UPT-PU Babulu', href: '/kegiatan/upt-babulu' },
  { label: 'Bina Konstruksi', href: '/kegiatan/bina-konstruksi' },
  { label: 'Cipta Karya', href: '/kegiatan/cipta-karya' },
  { label: 'Tata Ruang', href: '/kegiatan/tata-ruang' },
  { label: 'PSDA', href: '/kegiatan/psda' },
  { label: 'Bina Marga', href: '/kegiatan/bina-marga' },
];

const profilItems = [
  { label: 'Visi dan Misi PUPR', href: '/profil/visi-misi-pupr' },
  { label: 'Landasan Hukum', href: '/profil/landasan-hukum' },
  { label: 'Tupoksi', href: '/profil/tupoksi' },
  { label: 'Daftar Pejabat', href: '/profil/daftar-pejabat' },
  { label: 'Riwayat Kepala Dinas', href: '/profil/riwayat-kepala-dinas' },
  { label: 'Informasi Kepala Dinas', href: '/profil/informasi-kepala-dinas' },
];

const ppidItems = [
  { label: 'Visi Misi PPID', href: '/ppid/visi-misi-ppid' },
  { label: 'Maklumat Pelayanan Informasi Publik', href: '/ppid/maklumat-pelayanan' },
  { 
    label: 'SOP Pelayanan Publik', 
    href: '/ppid/sop-pelayanan',
    hasNested: true 
  },
  { label: 'Formulir Permohonan Informasi Publik', href: '/ppid/formulir-permohonan' },
  { label: 'Tata Cara Permohonan Informasi Publik', href: '/ppid/tata-cara-permohonan' },
  { label: 'Tata Cara Pengajuan Keberatan Informasi Publik', href: '/ppid/tata-cara-keberatan' },
  { label: 'Tata Cara Pengajuan Sengketa Informasi Publik', href: '/ppid/tata-cara-sengketa' },
  { label: 'Jam Layanan Informasi Publik', href: '/ppid/jam-layanan' },
  { label: 'SK PPID', href: '/ppid/sk-ppid' },
  { label: 'Kanal Pengaduan Masyarakat', href: '/ppid/kanal-pengaduan' },
];

const layananItems = [
  { label: 'Tata Cara Layanan', href: '/layanan-publik/tata-cara' },
  { label: 'Form Layanan Publik', href: '/layanan-publik/form' },
  { label: 'Tracking Layanan', href: '/layanan-publik/tracking' },
  { label: 'Tracking Pengaduan', href: '/layanan-publik/tracking-pengaduan' },
];

const menus = [
  { label: 'Profil', items: profilItems, width: 'w-[300px]' },
  { label: 'Bidang & UPT', items: bidangItems, width: 'w-[560px]', columns: true },
  { label: 'PPID', items: ppidItems, width: 'w-[560px]', columns: true, align: 'right' },
  { label: 'Layanan Publik', items: layananItems, width: 'w-[280px]', align: 'right' },
];

const Navbar = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    setOpenMenu(null);
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isGroupActive = (items) => items.some((item) => pathname === item.href);
  const linkClass = (active) =>
    `relative flex h-12 items-center gap-1 px-3 text-lg font-medium transition-colors ${
      active ? 'text-[#2d3e6e]' : 'text-[#4b5563] hover:text-[#2d3e6e]'
    }`;

  return (
    <nav ref={navRef} className="page-surface hair-b">
      <div className="relative flex w-full items-center justify-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center">
          <Link href="/" className={linkClass(pathname === '/')}>
            Beranda
            {pathname === '/' && (
              <span className="absolute inset-x-2 bottom-0 h-[2px] bg-[#fbc02d]" aria-hidden="true" />
            )}
          </Link>

          <div className="hidden items-center lg:flex">
            {menus.map((menu) => {
              const active = isGroupActive(menu.items);
              const isOpenMenu = openMenu === menu.label;

              return (
                <div key={menu.label} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenMenu(isOpenMenu ? null : menu.label)}
                    aria-expanded={isOpenMenu}
                    aria-haspopup="true"
                    className={linkClass(active)}
                  >
                    {menu.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        isOpenMenu ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    {active && (
                      <span
                        className="absolute inset-x-2 bottom-0 h-[2px] bg-[#fbc02d]"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {isOpenMenu && (
                    <div
                      className={`panel absolute top-full z-50 mt-1.5 rounded-md p-2 ${menu.width} ${
                        menu.align === 'right' ? 'right-0' : 'left-0'
                      }`}
                    >
                      <ul className={menu.columns ? 'grid grid-cols-2 gap-x-2' : ''}>
                        {menu.items.map((item) => {
                          const isActive = pathname === item.href;
                          const hasNested = item.hasNested;
                          const nestedIndicator = hasNested ? (
                            <ChevronDown
                              className="h-3.5 w-3.5 transition-transform rotate-180"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          ) : null;

                          return (
                            <li key={item.href} className="relative">
                              <Link
                                href={item.href}
                                className={`flex items-center justify-between gap-3 rounded-[4px] px-3 py-2 text-lg transition-colors ${
                                  isActive ? 'bg-[#f8fafc] text-[#2d3e6e]' : 'text-[#4b5563] row-hover-deep'
                                }`}
                              >
                                {item.label}{nestedIndicator}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}

            <Link href="/berita" className={linkClass(pathname === '/berita' || pathname.startsWith('/berita/'))}>
              Berita
              {(pathname === '/berita' || pathname.startsWith('/berita/')) && (
                <span className="absolute inset-x-2 bottom-0 h-[2px] bg-[#fbc02d]" aria-hidden="true" />
              )}
            </Link>

            <Link href="/buku-tamu" className={linkClass(pathname === '/buku-tamu')}>
              Buku Tamu
              {pathname === '/buku-tamu' && (
                <span className="absolute inset-x-2 bottom-0 h-[2px] bg-[#fbc02d]" aria-hidden="true" />
              )}
            </Link>
          </div>
        </div>

        <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-2 sm:right-6 lg:hidden">
          <Link
            href="/buku-tamu"
            className="hair text-[#2D3E6E] row-hover hidden items-center gap-1 rounded-md px-3 py-2 text-lg font-medium sm:inline-flex"
          >
            Buku Tamu
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            className="hair text-[#2D3E6E] row-hover inline-flex h-10 w-10 items-center justify-center rounded-md"
          >
            {isOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="page-surface hair-t absolute left-0 right-0 top-full z-50 max-h-[80vh] overflow-y-auto shadow-lg lg:hidden">
          <div className="w-full px-4 py-2 sm:px-6">
            <Link
              href="/"
              className="row-hover-deep flex h-10 items-center rounded px-3 text-lg font-medium text-[#2d3e6e]"
            >
              Beranda
            </Link>

            {menus.map((menu) => (
              <details key={menu.label} className="group hair-t">
                <summary className="flex h-11 cursor-pointer list-none items-center justify-between px-3 text-lg font-medium text-[#2d3e6e] marker:hidden">
                  {menu.label}
                  <ChevronDown
                    className="h-4 w-4 text-[#6b7280] transition-transform group-open:rotate-180"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </summary>
                <ul className="pb-2">
                  {menu.items.map((item) => {
                          const isActive = pathname === item.href;
                          const hasNested = item.hasNested;
                          const nestedIndicator = hasNested ? (
                            <ChevronDown
                              className="h-4 w-4 text-[#6b7280] transition-transform group-open:rotate-180"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          ) : null;

                          return (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                className="row-hover-deep flex min-h-10 items-center rounded px-5 py-2 text-lg text-[#4b5563]"
                              >
                                {item.label}{nestedIndicator}
                              </Link>
                            </li>
                          );
                        })}
                </ul>
              </details>
            ))}

            <Link
              href="/berita"
              className="hair-t flex h-11 items-center px-3 text-lg font-medium text-[#2d3e6e]"
            >
              Berita
            </Link>

            <Link
              href="/buku-tamu"
              className="hair-t flex h-11 items-center px-3 text-lg font-medium text-[#2d3e6e]"
            >
              Buku Tamu
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
