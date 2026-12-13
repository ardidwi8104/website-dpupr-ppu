import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="animate-fadeInUp flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-md text-center">
        <p className="text-sm font-medium text-[#FBC02D]">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#2D3E6E]">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          Tautan yang Anda buka tidak tersedia atau sudah dipindahkan.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#2D3E6E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E2B4D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBC02D] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
