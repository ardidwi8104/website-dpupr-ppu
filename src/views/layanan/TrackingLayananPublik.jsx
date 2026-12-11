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
      <Header />
      <Navbar />

      <main className="page-surface">
        <PageHeader
          title="Tracking Layanan Publik"
          description="Data pengajuan layanan publik yang telah dikirim masyarakat, lengkap dengan status dan tindak lanjut dari admin."
        />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col lg:grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:items-end">

            <div>
              <div className="mb-4">
                <p className="meta">Data pengajuan</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight c-strong sm:text-4xl lg:text-5xl">
                  Tracking Layanan Publik
                </h1>
                <p className="mt-4 text-base leading-relaxed c-sub">
                  Data pengajuan layanan publik yang telah dikirim masyarakat, lengkap dengan status dan
                  tindak lanjut dari admin.
                </p>
              </div>

              <section className="py-12 sm:py-16">
                <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
                  {isLoading ? (
                    <div className="flex flex-col items-center border border-line bg-paper-deep px-6 py-16 text-center">
                      <Loader2 className="h-8 w-8 animate-spin c-faint" strokeWidth={1.5} aria-hidden="true" />
                      <h2 className="mt-4 text-lg font-semibold c-strong">Memuat data</h2>
                      <p className="mt-1 max-w-md text-sm leading-relaxed c-faint">
                        Sedang mengambil data pengajuan layanan publik.
                      </p>
                    </div>
                  ) : errorMessage ? (
                    <div role="alert" className="flex gap-3 border border-line bg-paper-deep p-5">
                      <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 c-accent" strokeWidth={1.5} aria-hidden="true" />
                      <div>
                        <h2 className="text-sm font-semibold c-strong">Gagal memuat data</h2>
                        <p className="mt-1 text-sm leading-relaxed c-faint">
                          {errorMessage}
                        </p>
                      </div>
                    </div>
                  ) : requests.length === 0 ? (
                    <div className="flex flex-col items-center border border-dashed border-line bg-paper-deep px-6 py-16 text-center">
                      <FileSearch className="h-8 w-8 c-faint" strokeWidth={1.5} aria-hidden="true" />
                      <h2 className="mt-4 text-lg font-semibold c-strong">Belum ada pengajuan</h2>
                      <p className="mt-1 max-w-md text-sm leading-relaxed c-faint">
                        Pengajuan layanan publik yang dikirim masyarakat akan muncul di halaman ini.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[1000px] table-fixed">
                        <thead className="border-b border-line bg-paper-deep">
                          <tr>
                            {['Tanggal', 'Nama', 'Instansi', 'WhatsApp', 'Keperluan', 'Status', 'Bukti', 'Keterangan', 'Link form'].map(
                              (label) => (
                                <th
                                  key={label}
                                  className="px-4 py-3 text-left text-xs font-semibold c-faint"
                                >
                                  {label}
                                </th>
                              )
                            )}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                          {requests.map((item) => {
                            const status = item.status || 'prosed';
                            return (
                              <tr key={item.id} className="align-top transition-colors bg-paper-deep">
                                <td className="whitespace-nowrap px-4 py-3 text-sm c-faint">
                                  <p className="flex items-center gap-1.5">
                                    <Clock3 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                    {item.tanggal}
                                  </p>
                                  <p className="mt-0.5 flex items-center gap-1.5 text-xs c-faint">
                                    <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                    {item.jam}
                                  </p>
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm font-medium c-strong">
                                  {item.nama}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm c-faint">
                                  {item.instansi}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm c-faint">
                                  {item.whatsappLink ? (
                                    <a
                                      href={item.whatsappLink}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="underline decoration-line underline-offset-2 transition-colors hover:c-strong"
                                    >
                                      {item.nomorHp}
                                    </a>
                                  ) : (
                                    item.nomorHp
                                  )}
                                </td>
                                <td className="min-w-[220px] px-4 py-3 text-sm c-faint">
                                  {item.keperluan}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm">
                                  <span className={statusClassMap[status] || 'dot-prosed text-prosed-soft'}>
                                    {statusLabelMap[status] || statusLabelMap.prosed}
                                  </span>
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-sm c-faint">
                                  {(item.hasBukti ?? Boolean(item.buktiFileData || item.suratFileData)) ? 'Tersedia' : '-'}
                                </td>
                                <td className="min-w-[240px] px-4 py-3 text-sm c-faint">
                                  {status !== 'prosed' && item.adminNote ? item.adminNote : '-'}
                                </td>
                                <td className="min-w-[180px] px-4 py-3 text-sm c-faint">
                                  {status !== 'prosed' && item.assignedFormLink ? (
                                    <a
                                      href={item.assignedFormLink}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="break-all underline decoration-line underline-offset-2 transition-colors hover:c-strong"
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

            <aside className="bg-paper-deep p-6 sm:p-10 rounded-md">
              <h2 className="text-base font-semibold c-strong">Cara melacak</h2>
              <p className="mt-1 text-sm c-sub">Gunakan kode tiket dari pengiriman formulir Anda untuk melacak status pengajuan.</p>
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
