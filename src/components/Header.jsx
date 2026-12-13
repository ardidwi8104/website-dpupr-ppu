import Link from 'next/link';

const Header = () => {
  return (
    <header className="page-surface hair-b">
      <div className="flex w-full items-center justify-center px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center justify-center gap-3 sm:gap-4">
          <img
            src="/logo/logo PUPR.png"
            alt="Logo Dinas Pekerjaan Umum dan Penataan Ruang"
            className="h-10 w-auto flex-shrink-0 object-contain sm:h-12"
          />
          <span className="v-rule my-1 hidden h-9 sm:block" aria-hidden="true" />
          <span className="min-w-0 text-center leading-tight">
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
          <span className="v-rule my-1 hidden h-9 sm:block" aria-hidden="true" />
          <img
            src="/logo/logo PPU.png"
            alt="Logo PPU"
            className="h-10 w-auto flex-shrink-0 object-contain sm:h-12"
          />
        </Link>
      </div>
    </header>
  );
};

export default Header;
