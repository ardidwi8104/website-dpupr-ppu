import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';

const steps = [
  'Siapkan data diri (nama, instansi, alamat, nomor HP) yang akan diisi ke dalam Buku Tamu.',
  'Tuliskan keperluan kunjungan dengan jelas dan ringkas.',
  'Jika diperlukan, unggah lampiran bukti pendukung dalam format foto atau dokumen.',
  'Lengkapi deskripsi tambahan untuk memperjelas tujuan kunjungan Anda.',
  'Klik "Kirim buku tamu" untuk menyimpan data kunjungan Anda.',
  'Data kunjungan Anda akan tersimpan di sistem Buku Tamu Digital kami.',
];

const TataCaraLayananPublik = () => {
  return (
    <>
      <Header />
      <Navbar />

      <main className="page-surface">
        <PageHeader
          title="Tata cara isi Buku Tamu Digital"
          description="Panduan singkat agar data kunjungan Anda tercatat dengan benar, tertib, dan mudah ditindaklanjuti."
        />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col lg:grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:items-end">

            <div>
              <ol className="mt-6 divide-y divide-line border-t border-line">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-4 py-4">
                    <span className="w-8 flex-shrink-0 text-sm font-semibold tabular-nums c-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm leading-relaxed c-sub sm:text-base">{step}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/buku-tamu"
                  className="btn btn-primary rounded-lg px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-dark"
                >
                  Buka buku tamu
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link
                  href="/layanan-publik/tracking"
                  className="btn btn-quiet rounded-lg border border-line px-5 py-3 text-sm font-semibold text-c-strong transition-colors hover:border-ink/30 hover:bg-paper"
                >
                  Tracking layanan
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="bg-paper-deep p-6 sm:p-10 rounded-md">
              <h2 className="text-xl font-semibold c-strong">Langkah pengisian</h2>
              <ol className="mt-4 space-y-3">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="w-6 flex-shrink-0 text-sm font-medium tabular-nums c-accent capitalize">
                      {String(index + 1)}
                    </span>
                    <p className="text-sm leading-relaxed c-sub">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default TataCaraLayananPublik;
