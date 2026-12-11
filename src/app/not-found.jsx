import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-6">
      <div className="max-w-md text-center">
        <p className="text-sm font-medium c-accent">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          Tautan yang Anda buka tidak tersedia atau sudah dipindahkan.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
