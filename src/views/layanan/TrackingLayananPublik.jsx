'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, Clock3, FileSearch, Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { getLayananTracking } from '@/data/layananPublikUtils';

const TrackingLayananPublik = () => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isActive = true;

    getLayananTracking()
      .then((rows) => {
        if (!isActive) return;
        setRequests(Array.isArray(rows) ? rows : []);
      })
      .catch((error) => {
        if (!isActive) return;
        setErrorMessage(error?.message || 'Gagal memuat data tracking layanan.');
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });
  }, []);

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

  return (
    <>
      <div className="sticky top-0 z-50">
        <Header />
        <Navbar />
      </div>

      <main className="bg-white animate-fadeInUp">
        <PageHeader
          title="Tracking Layanan Publik"
          description="Data pengajuan layanan publik yang telah dikirim masyarakat, lengkap dengan status dan tindak lanjut dari admin."
        />

        <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col lg:grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:items-end">

            <div>
              <div className="mb-4">
                <p className="meta">Data pengajuan</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#2d3e6e] sm:text-4xl lg:text-5xl">
                  Tracking Layanan Publik
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
                  Data pengajuan layanan publik yang telah dikirim masyarakat, lengkap dengan status dan
                  tindak lanjut dari admin.
                </p>
              </div>

              <section className="py-12 sm:py-16">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                  {isLoading ? (
                    <div className="flex flex-col items-center border border-slate-200 bg-[#f8fafc] px-6 py-16 text-center">
                      <Loader2 className="h-8 w-8 animate-spin text-[#6b7280]" strokeWidth={1.5} aria-hidden="true" />
                      <h2 className="mt-4 text-lg font-semibold text-[#2d3e6e]">Memuat data</h2>
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-[#6b7280]">
                        Sedang mengambil data pengajuan layanan publik.
                      </p>
                    </div>
                  ) : errorMessage ? (
                    <div role="alert" className="flex gap-3 border border-slate-200 bg-[#f8fafc] p-5">
                      <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fbc02d]" strokeWidth={1.5} aria-hidden="true" />
                      <div>
                        <h2 className="text-sm font-semibold text-[#2d3e6e]">Gagal memuat data</h2>
                        <p className="mt-1 text-sm leading-relaxed text-[#6b7280]">
                          {errorMessage}
                        </p>
                      </div>
                    </div>
                  ) : requests.length === 0 ? (
                    <div className="flex flex-col items-center border border-dashed border-slate-200 bg-[#f8fafc] px-6 py-16 text-center">
                      <FileSearch className="h-8 w-8 text-[#6b7280]" strokeWidth={1.5} aria-hidden="true" />
                      <h2 className="mt-4 text-lg font-semibold text-[#2d3e6e]">Belum ada pengajuan</h2>
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-[#6b7280]">
                        Pengajuan layanan publik yang dikirim masyarakat akan muncul di halaman ini.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[1000px] table-fixed">
                        <thead className="border-b border-slate-200 bg-[#f8fafc]">
                          <tr>
                            {['Tanggal', 'Nama', 'Instansi', 'WhatsApp', 'Keperluan', 'Status', 'Bukti', 'Keterangan', 'Link form'].map(
                              (label) => (
                                <th
                                  key={label}
                                  className="px-4 py-3 text-left text-xs font-semibold text-[#6b7280]"
                                >
                                  {label}
                                </th>
                              )
                            )}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {requests.map((item) => {
                            const status = item.status || 'prosed';
                            return (
                              <tr key={item.id} className="align-top transition-colors bg-[#f8fafc]">
                                <td className="whitespace-nowrap px-4 py-3 text-sm text-[#6b7280]">
                                  <p className="flex items-center gap-1.5">
                                    <Clock3 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                    {item.tanggal}
                                  </p>
                                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#6b7280]">
                                    <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                    {item.jam}
                                  </p>
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-[#2d3e6e]">
                                  {item.nama}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm text-[#6b7280]">
                                  {item.instansi}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm text-[#6b7280]">
                                  {item.whatsappLink ? (
                                    <a
                                      href={item.whatsappLink}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="underline decoration-slate-200 underline-offset-2 transition-colors hover:text-[#2d3e6e]"
                                    >
                                      {item.nomorHp}
                                    </a>
                                  ) : (
                                    item.nomorHp
                                  )}
                                </td>
                                <td className="min-w-[220px] px-4 py-3 text-sm text-[#6b7280]">
                                  {item.keperluan}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm">
                                  <span className={statusClassMap[status] || 'dot-prosed text-prosed-soft'}>
                                    {statusLabelMap[status] || statusLabelMap.prosed}
                                  </span>
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm text-[#6b7280]">
                                  {(item.hasBukti ?? Boolean(item.buktiFileData || item.suratFileData)) ? 'Tersedia' : '-'}
                                </td>
                                <td className="min-w-[240px] px-4 py-3 text-sm text-[#6b7280]">
                                  {status !== 'prosed' && item.adminNote ? item.adminNote : '-'}
                                </td>
                                <td className="min-w-[180px] px-4 py-3 text-sm text-[#6b7280]">
                                  {status !== 'prosed' && item.assignedFormLink ? (
                                    <a
                                      href={item.assignedFormLink}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="break-all underline decoration-slate-200 underline-offset-2 transition-colors hover:text-[#2d3e6e]"
                                    >
                                      {item.assignedFormLink}
                                    </a>
                                  ) : (
                                    '-'
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </section>
            </div>

            <aside className="bg-[#f8fafc] p-6 sm:p-10 rounded-md">
              <h2 className="text-base font-semibold text-[#2d3e6e]">Cara melacak</h2>
              <p className="mt-1 text-sm text-[#4b5563]">Gunakan kode tiket dari pengiriman formulir Anda untuk melacak status pengajuan.</p>
              <div className="mt-4">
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

export default TrackingLayananPublik;
