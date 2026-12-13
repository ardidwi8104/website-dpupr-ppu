import Link from 'next/link';
import { LockKeyhole, Mail, MapPin } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const Header = () => {
  return (
    <header className="page-surface hair-b">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <img
            src="/logo/logo PUPR.png"
            alt="Logo Dinas Pekerjaan Umum dan Penataan Ruang"
            className="h-10 w-auto flex-shrink-0 object-contain sm:h-12"
          />
          <span className="v-rule my-1 hidden h-9 sm:block" aria-hidden="true" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[13px] font-semibold text-[#2d3e6e] sm:hidden">
              DPUPR PPU
            </span>
            <span className="hidden truncate text-sm font-semibold text-[#2d3e6e] sm:block">
              Dinas Pekerjaan Umum dan Penataan Ruang
            </span>
            <span className="mt-0.5 block truncate text-[11px] text-[#4b5563] sm:text-xs">
              Kabupaten Penajam Paser Utara
            </span>
          </span>
        </Link>

        <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-5 lg:flex">
            <span className="flex items-center gap-1.5 text-xs text-[#4b5563]">
              <MapPin className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
              Jl. Provinsi KM 09, Nipah-nipah
            </span>
            <a
              href="mailto:puprpenajamkab@gmail.com"
              className="flex items-center gap-1.5 text-xs text-[#4b5563] transition-colors hover:text-[#2d3e6e]"
            >
              <Mail className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
              puprpenajamkab@gmail.com
            </a>
            <span className="v-rule h-6" aria-hidden="true" />
          </div>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
