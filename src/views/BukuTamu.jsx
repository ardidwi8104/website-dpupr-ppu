'use client';

import { useState } from 'react';
import { Building2, ClipboardList, FileText, MapPin, Paperclip, Phone, Send, User } from 'lucide-react';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { submitGuestEntry } from '@/lib/services/guestBookService';

const emptyForm = {
  nama: '',
  instansi: '',
  alamat: '',
  nomorHp: '',
  keperluan: '',
  deskripsi: '',
  buktiName: '',
  buktiType: '',
  buktiData: '',
};

const BukuTamu = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [daftarTamu, setDaftarTamu] = useState(() => {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem('bukuTamu');
    return saved ? JSON.parse(saved) : [];
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    setSubmitted(false);
    setErrorMessage('');
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((current) => ({
        ...current,
        buktiName: file.name,
        buktiType: file.type,
        buktiData: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.nama.trim() || !formData.keperluan.trim() || submitting) return;

    setSubmitting(true);
    setErrorMessage('');

    try {
      const saved = await submitGuestEntry({ ...formData, id: Date.now() });
      setDaftarTamu((current) => [...current, saved]);
      setFormData(emptyForm);
      setSubmitted(true);
      event.target.reset();
    } catch (error) {
      setErrorMessage(error.message || 'Buku tamu gagal dikirim. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const recentGuests = daftarTamu.slice(-5).reverse();

  return (
    <>
      <div className="sticky top-0 z-50">
        <Header />
        <Navbar />
      </div>

      <main className="bg-white animate-fadeInUp">
        <PageHeader
          title="Buku Tamu Digital"
          description="Catat kunjungan Anda ke Dinas Pekerjaan Umum dan Penataan Ruang Kabupaten Penajam Paser Utara."
        />

        <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 lg:py-16">

            <section aria-labelledby="form-title" className="sheet rounded-xl p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id="form-title" className="text-xl font-semibold text-[#2d3e6e]">
                    Formulir kunjungan
                  </h2>
                  <p className="mt-1 text-lg text-[#4b5563]">
                    Isian bertanda wajib perlu dilengkapi sebelum mengirim.
                  </p>
                </div>
                <ClipboardList className="h-5 w-5 flex-shrink-0 text-[#6b7280]" strokeWidth={1.5} aria-hidden="true" />
              </div>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 rounded-lg sheet-mt border border-slate-200 bg-[#f8fafc] px-4 py-3 text-lg text-[#2d3e6e]"
                >
                  Buku tamu berhasil dikirim. Terima kasih.
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-6 rounded-lg sheet-mt border border-slate-200 bg-[#f8fafc] px-4 py-3 text-lg"
                >
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <span className="meta">Nama lengkap <span className="text-[#6b7280]">*</span></span>
                    <input
                      id="nama"
                      name="nama"
                      type="text"
                      value={formData.nama}
                      onChange={handleInputChange}
                      placeholder="Nama lengkap"
                      className="field pl-9"
                      required
                    />
                  </div>
                  <div>
                    <span className="meta">Instansi</span>
                    <input
                      id="instansi"
                      name="instansi"
                      type="text"
                      value={formData.instansi}
                      onChange={handleInputChange}
                      placeholder="Asal instansi"
                      className="field pl-9"
                    />
                  </div>
                  <div>
                    <span className="meta">Nomor HP</span>
                    <input
                      id="nomorHp"
                      name="nomorHp"
                      type="tel"
                      value={formData.nomorHp}
                      onChange={handleInputChange}
                      placeholder="08xx xxxx xxxx"
                      className="field pl-9"
                    />
                  </div>
                  <div>
                    <span className="meta">Alamat</span>
                    <input
                      id="alamat"
                      name="alamat"
                      type="text"
                      value={formData.alamat}
                      onChange={handleInputChange}
                      placeholder="Alamat domisili"
                      className="field pl-9"
                    />
                  </div>
                </div>

                <div>
                  <span className="meta">Keperluan <span className="text-[#6b7280]">*</span></span>
                  <input
                    id="keperluan"
                    name="keperluan"
                    type="text"
                    value={formData.keperluan}
                    onChange={handleInputChange}
                    placeholder="Contoh: konsultasi perizinan"
                    className="field pl-9"
                    required
                  />
                </div>

                <div>
                  <span className="meta">Deskripsi kunjungan</span>
                  <textarea
                    id="deskripsi"
                    name="deskripsi"
                    rows={4}
                    value={formData.deskripsi}
                    onChange={handleInputChange}
                    placeholder="Jelaskan tujuan kunjungan secara singkat"
                    className="field pl-9"
                  />
                </div>

                <div className="mt-4 rounded-lg border border-slate-200 bg-[#f8fafc] p-4">
                  <span className="meta">Lampiran bukti</span>
                  <input
                    id="bukti"
                    type="file"
                    onChange={handleFileChange}
                    className="mt-2 block w-full text-lg text-[#6b7280] file:mr-3 file:rounded-md file:border-0 file:bg-[#2d3e6e] file:px-3 file:py-2 file:text-lg file:font-medium file:text-white hover:file:bg-[#1e2b4d]"
                  />
                  {formData.buktiName && (
                    <p className="mt-2 text-lg text-[#6b7280]">Terpilih: {formData.buktiName}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary w-full mt-6"
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  {submitting ? 'Mengirim…' : 'Kirim buku tamu'}
                </button>
              </form>
            </section>

            <aside className="sheet rounded-xl p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[#2d3e6e]">Kunjungan terakhir</h2>
              <p className="mt-1 text-lg text-[#4b5563]">Lima catatan terbaru yang tersimpan di perangkat ini.</p>

              <div className="mt-5 divide-hair hair-t">
                {recentGuests.length > 0 ? (
                  recentGuests.map((tamu) => (
                    <div key={tamu.id} className="py-4">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded bg-[#f8fafc] text-lg font-semibold text-[#2d3e6e]">
                          {(tamu.nama || '?').charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <p className="font-medium text-[#2d3e6e]">{tamu.nama}</p>
                          {tamu.instansi && <p className="text-lg text-[#6b7280]">{tamu.instansi}</p>}
                          <p className="mt-1 text-lg text-[#6b7280]">{tamu.keperluan}</p>
                          {tamu.buktiName && (
                            <p className="mt-1 flex items-center gap-1 text-lg text-[#6b7280]">
                              <Paperclip className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                              {tamu.buktiName}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="py-6 text-[#6b7280]">Belum ada kunjungan yang tercatat.</p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default BukuTamu;
