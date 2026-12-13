'use client';

import { useState } from 'react';
import { AlertCircle, Check, Clock3, Loader2, Search, X } from 'lucide-react';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { trackPengaduanByCode } from '@/data/manajemenPengaduanUtils';

const formTypes = [
  { key: 'bagian-umum-sunram-keuangan', prefix: 'UMUM', label: 'Bagian Umum, Sunram, dan Keuangan' },
  { key: 'bina-marga', prefix: 'BM', label: 'Bina Marga' },
  { key: 'psda', prefix: 'PSDA', label: 'PSDA' },
  { key: 'cipta-karya', prefix: 'CK', label: 'Cipta Karya' },
  { key: 'tata-ruang', prefix: 'TR', label: 'Tata Ruang' },
  { key: 'bina-konstruksi', prefix: 'BK', label: 'Bina Konstruksi' },
  { key: 'upt-lab-alat-berat', prefix: 'LAB', label: 'UPT Lab & Alat Berat' },
];

const statusClassMap = {
  prosed: 'dot-prosed text-prosed-soft',
  diterima: 'dot-diterima text-diterima-soft',
  ditolak: 'dot-ditolak text-ditolak-soft',
};

const statusLabelMap = {
  prosed: 'Diproses',
  diterima: 'Diterima',
  ditolak: 'Ditolak',
};

const formatDateTimeId = (value) => {
  const dateObj = new Date(value);
  const tanggal = dateObj.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const jam = dateObj.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return { tanggal, jam };
};

const TrackingPengaduan = () => {
  const [searchCode, setSearchCode] = useState('');
  const [foundData, setFoundData] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFormType, setSelectedFormType] = useState('all');

  const handleSearch = async (event) => {
    event.preventDefault();
    const code = searchCode.trim();
    if (!code) return;

    setNotFound(false);
    setFoundData(null);
    setErrorMessage('');
    setIsLoading(true);

    try {
      const result = await trackPengaduanByCode(code);

      if (!result || (selectedFormType !== 'all' && result.category !== selectedFormType)) {
        setNotFound(true);
        return;
      }

      const form = formTypes.find((item) => item.key === result.category);
      setFoundData({
        ...result,
        formType: form?.label || 'Pengaduan',
        formPrefix: form?.prefix || 'ADU',
      });
    } catch (error) {
      setErrorMessage(error?.message || 'Gagal memuat data pengaduan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const status = foundData?.status || 'prosed';

  return (
    <>
      <div className="sticky top-0 z-50">
        <Header />
        <Navbar />
      </div>

      <main className="bg-white animate-fadeInUp">
        <PageHeader
          title="Tracking Pengaduan"
          description="Lacak status pengaduan Anda menggunakan kode tiket yang diberikan saat formulir berhasil dikirim."
        />

        <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col lg:grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:items-end">

            <div>
              <div className="mb-4">
                <p className="meta">Data pengaduan</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#2d3e6e] sm:text-4xl lg:text-5xl">
                  Tracking Pengaduan
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
                  Lacak status pengaduan Anda menggunakan kode tiket yang diberikan saat formulir berhasil dikirim.
                </p>
              </div>

              <section className="py-12 sm:py-16">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                  <div className="border border-slate-200 bg-[#f8fafc] p-6 sm:p-8 rounded-md">
                    <form onSubmit={handleSearch} className="space-y-5">
                      <div>
                        <label htmlFor="jenis-form" className="mb-1.5 block text-sm font-medium text-[#2d3e6e]">
                          Jenis form
                        </label>
                        <select
                          id="jenis-form"
                          value={selectedFormType}
                          onChange={(event) => setSelectedFormType(event.target.value)}
                          className="field pl-9"
                        >
                          <option value="all">Semua jenis form (cari otomatis)</option>
                          {formTypes.map((form) => (
                            <option key={form.key} value={form.key}>
                              {form.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="kode-tiket" className="mb-1.5 block text-sm font-medium text-[#2d3e6e]">
                          Kode tiket
                        </label>
                        <div className="flex flex-col gap-3 sm:flex-row">
                          <input
                            id="kode-tiket"
                            type="text"
                            value={searchCode}
                            onChange={(event) => setSearchCode(event.target.value.toUpperCase())}
                            placeholder="Contoh: BM-001"
                            className="flex-1 field pl-9 uppercase"
                          />
                          <button
                            type="submit"
                            disabled={isLoading}
                            className="btn btn-gold"
                          >
                            {isLoading ? 'Mencari...' : 'Cari'}
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>

                  {errorMessage && (
                    <div role="alert" className="mt-6 border border-slate-200 bg-[#f8fafc] p-5">
                      <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fbc02d]" strokeWidth={1.5} aria-hidden="true" />
                      <div>
                        <h2 className="text-sm font-semibold text-[#2d3e6e]">Gagal memuat data</h2>
                        <p className="mt-1 text-sm leading-relaxed text-[#6b7280]">
                          {errorMessage}
                        </p>
                      </div>
                    </div>
                  )}

                  {notFound && (
                    <div role="alert" className="mt-6 border border-slate-200 bg-[#f8fafc] p-5">
                      <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fbc02d]" strokeWidth={1.5} aria-hidden="true" />
                      <div>
                        <h2 className="text-sm font-semibold text-[#2d3e6e]">Kode tiket tidak ditemukan</h2>
                        <p className="mt-1 text-sm leading-relaxed text-[#6b7280]">
                          Kode tiket &ldquo;{searchCode}&rdquo; tidak tercatat. Periksa kembali kode Anda atau hubungi admin layanan.
                        </p>
                      </div>
                    </div>
                  )}

                  {foundData && (
                    <div className="mt-6 border border-slate-200 bg-[#f8fafc]">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 bg-white p-6">
                        <div>
                          <p className="text-xs text-[#6b7280]">Kode tiket</p>
                          <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-[#2d3e6e]">
                            {foundData.ticketCode}
                          </p>
                          <p className="mt-1 text-sm text-[#6b7280]">{foundData.formType}</p>
                        </div>
                        <span className={statusClassMap[status] || 'dot-prosed text-prosed-soft'}>
                          {statusLabelMap[status] || statusLabelMap.prosed}
                        </span>
                      </div>

                      <div className="p-6">
                        <h2 className="text-sm font-semibold text-[#2d3e6e]">Riwayat</h2>
                        <div className="mt-4 space-y-5">
                          <div className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded bg-[#f8fafc] text-sm font-semibold text-[#2d3e6e]">
                                {(foundData.namaPelapor || foundData.namaPemohon || '?').charAt(0).toUpperCase()}
                              </span>
                              <div>
                                <p className="text-sm font-medium text-[#2d3e6e]">Formulir dikirim</p>
                                <p className="mt-1 text-sm text-[#6b7280]">
                                  {formatDateTimeId(foundData.createdAt).tanggal} ·{' '}
                                  {formatDateTimeId(foundData.createdAt).jam} WIB
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-4">
                              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded bg-[#f8fafc]">
                                {status === 'prosed' ? (
                                  <Clock3 className="h-4 w-4 text-[#6b7280]" strokeWidth={1.5} aria-hidden="true" />
                                ) : status === 'diterima' ? (
                                  <Check className="h-4 w-4 text-[#6b7280]" strokeWidth={1.5} aria-hidden="true" />
                                ) : (
                                  <X className="h-4 w-4 text-[#6b7280]" strokeWidth={1.5} aria-hidden="true" />
                                )}
                              </span>
                              <div>
                                <p className="text-sm font-medium text-[#2d3e6e]">
                                  {statusLabelMap[status] || statusLabelMap.prosed}
                                </p>
                                {foundData.adminNote && (
                                  <p className="mt-2 rounded border border-slate-200 bg-[#f8fafc] p-3 text-sm leading-relaxed text-[#6b7280]">
                                    {foundData.adminNote}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {!foundData && !notFound && !isLoading && !errorMessage && (
                    <div className="mt-6 border border-dashed border-slate-200 bg-[#f8fafc] px-6 py-14 text-center">
                      <Search className="h-8 w-8 text-[#6b7280]" strokeWidth={1.5} aria-hidden="true" />
                      <h2 className="mt-4 text-lg font-semibold text-[#2d3e6e]">Cari pengaduan Anda</h2>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6b7280]">
                        Masukkan kode tiket yang diberikan saat Anda mengirim formulir pengaduan, misalnya
                        BM-001 atau PSDA-001.
                      </p>
                    </div>
                  )}
              </section>
            </div>

            <aside className="bg-[#f8fafc] p-6 sm:p-10 rounded-md">
              <h2 className="text-base font-semibold text-[#2d3e6e]">Cara melacak</h2>
              <p className="mt-1 text-sm text-[#4b5563]">Gunakan kode tiket dari pengiriman formulir Anda untuk melacak status pengaduan.</p>
              <div className="mt-4 space-y-3">
                <div className="flex gap-2">
                  <select className="field pl-9">
                    <option value="all">Semua jenis form</option>
                    <option value="bina-marga">Bina Marga</option>
                    <option value="psda">PSDA</option>
                    <option value="cipta-karya">Cipta Karya</option>
                  </select>
                  <input type="text" className="field pl-9" placeholder="Kode tiket" />
                  <button className="btn btn-gold">Cari</button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default TrackingPengaduan;
