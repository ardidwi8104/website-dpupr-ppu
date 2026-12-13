import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import AdminHeader from '../components/AdminHeader';
import { CalendarDays, Clock3, MessageCircle, Eye, Trash2, Edit } from 'lucide-react';
import PopupKonfirmasi from '../components/PopupKonfirmasi';
import PopupBerhasil from '../components/PopupBerhasil';
import BuktiPreviewModal from '@/components/BuktiPreviewModal';
import { listGuestEntries, updateGuestEntry, deleteGuestEntry } from '@/lib/services/guestBookService';

const ManajemenBukuTamu = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [daftarTamu, setDaftarTamu] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [showUpdateSuccess, setShowUpdateSuccess] = useState(false);
  const [pesanBerhasil, setPesanBerhasil] = useState('');
  const [popupType, setPopupType] = useState('success');
  const [editStatus, setEditStatus] = useState('menunggu');
  const [editNote, setEditNote] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [viewingItem, setViewingItem] = useState(null);
  const [previewData, setPreviewData] = useState(null);
  const [showDeleteForm, setShowDeleteForm] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/admin-website-pupr-ppu');
    }
  }, [user, router]);

  useEffect(() => {
    if (!user) return undefined;

    let isActive = true;
    listGuestEntries().then((rows) => {
      if (isActive) setDaftarTamu(rows);
    });

    return () => {
      isActive = false;
    };
  }, [user]);

  if (!user) return null;

  const handleSaveEdit = async () => {
    if (!editingItem) return;
    try {
      const updated = await updateGuestEntry(editingItem.id, { status: editStatus, adminNote: editNote });
      setDaftarTamu((prev) =>
        prev.map((t) => String(t.id) === String(editingItem.id) ? updated : t)
      );
      setEditStatus('menunggu');
      setEditNote('');
      setEditingItem(null);
      setShowUpdateSuccess(true);
      setPesanBerhasil('Status buku tamu berhasil diperbarui.');
      setPopupType('success');
    } catch (error) {
      setPesanBerhasil(error?.message || 'Gagal memperbarui status.');
      setPopupType('info');
      setShowUpdateSuccess(true);
    }
  };

  const handleDelete = async (id) => {
    setDeleteTarget(id);
    setShowDeleteForm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteGuestEntry(deleteTarget);
      setDaftarTamu((prev) => prev.filter((t) => String(t.id) !== String(deleteTarget)));
      setDeleteTarget(null);
      setShowDeleteSuccess(true);
      setPesanBerhasil('Data buku tamu berhasil dihapus.');
      setPopupType('success');
    } catch (error) {
      setPesanBerhasil(error?.message || 'Gagal menghapus data buku tamu.');
      setPopupType('info');
      setShowDeleteSuccess(true);
    }
    setShowDeleteForm(false);
  };

  const formatDateTimeId = (value) => {
    if (!value) return { tanggal: '-', jam: '-' };
    const dateObj = new Date(value);
    const tanggal = dateObj.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const jam = dateObj.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    return { tanggal, jam };
  };

  const formatWhatsAppNumber = (phone) => {
    if (!phone) return '';
    let cleaned = phone.replace(/\D/g, '');
    if (cleaned.startsWith('0')) {
      cleaned = '62' + cleaned.slice(1);
    } else if (!cleaned.startsWith('62')) {
      cleaned = '62' + cleaned;
    }
    return cleaned;
  };

  const statusClassMap = {
    menunggu: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    diterima: 'bg-[#F1F5F9] text-[#1E2B4D] border-[#E2E8F0]',
    ditolak: 'bg-red-100 text-red-800 border-red-200'
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar isMobileOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />

      <div className="flex-1 min-w-0 animate-fadeInUp">
        <AdminHeader
          title="Manajemen Buku Tamu Digital"
          subtitle="Daftar pengunjung lengkap dengan pemisahan nama & instansi, nomor WhatsApp, serta status"
          onMenuClick={() => setIsMobileMenuOpen(true)}
        />

        <div className="p-4 sm:p-6 space-y-6">
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Daftar Pengunjung Masuk</h2>
              <p className="text-sm text-[#4B5563] mt-1">Total tamu tercatat: {daftarTamu.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-x-auto">
            <table className="w-full min-w-[1100px] table-fixed">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#4B5563] w-36">Waktu</th>
                  <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#4B5563] w-44">Nama Pengunjung</th>
                  <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#4B5563] w-40">Instansi</th>
                  <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#4B5563] w-36">WhatsApp</th>
                  <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#4B5563] w-48">Keperluan</th>
                  <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#4B5563] w-32">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#4B5563] w-28">Bukti</th>
                  <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-[#4B5563] w-28">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {daftarTamu.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-4 py-12 text-center text-[#6B7280]">
                      Belum ada data buku tamu digital.
                    </td>
                  </tr>
                ) : (
                  daftarTamu.map((t) => {
                    const waktu = formatDateTimeId(t.id || t.createdAt);
                    const waNumber = formatWhatsAppNumber(t.nomorHp);
                    const waLink = waNumber ? `https://wa.me/${waNumber}` : '';
                    const statusVal = t.status || 'menunggu';

                    return (
                      <tr key={t.id} className="hover:bg-[#F8FAFC] align-top">
                        <td className="px-4 py-3 text-sm text-[#374151]">
                          <p className="flex items-center gap-1 font-semibold text-[#2D3E6E]">
                            <CalendarDays className="w-3.5 h-3.5" />
                            <span>{waktu.tanggal}</span>
                          </p>
                          <p className="text-xs text-[#6B7280] mt-0.5 flex items-center gap-1">
                            <Clock3 className="w-3.5 h-3.5" />
                            <span>{waktu.jam}</span>
                          </p>
                        </td>
                        <td className="px-4 py-3 text-sm font-bold text-[#111827]">
                          {t.nama}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#4B5563]">
                          <p className="font-semibold">{t.instansi || '-'}</p>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {waLink ? (
                            <a
                              href={waLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg text-xs font-semibold transition-colors border border-green-200"
                              title="Hubungi via WhatsApp"
                            >
                              <MessageCircle className="w-4 h-4 text-green-600" />
                              <span>{t.nomorHp}</span>
                            </a>
                          ) : (
                            <span className="text-[#6B7280] text-xs">{t.nomorHp || '-'}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#374151]">
                          <p className="font-semibold text-[#111827]">{t.keperluan}</p>
                          {t.deskripsi && <p className="text-xs text-[#6B7280] mt-1 line-clamp-2">{t.deskripsi}</p>}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`px-2.5 py-1 rounded-full border text-xs font-semibold uppercase ${statusClassMap[statusVal] || statusClassMap.menunggu}`}>
                            {statusVal}
                          </span>
                          {t.adminNote && <p className="text-xs text-[#6B7280] mt-1 line-clamp-1">{t.adminNote}</p>}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#374151]">
                          {t.buktiName ? (
                            <button
                              onClick={() =>
                                setPreviewData({
                                  isOpen: true,
                                  fileData: t.buktiData || '',
                                  fileType: t.buktiType || '',
                                  fileName: t.buktiName
                                })
                              }
                              className="text-[#2D3E6E] underline text-xs font-semibold hover:text-[#1E2B4D] truncate block max-w-[100px]"
                              title={t.buktiName}
                            >
                              {t.buktiName}
                            </button>
                          ) : (
                            <span className="text-xs text-[#9CA3AF]">-</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => setViewingItem(t)}
                              className="p-2 bg-[#2D3E6E] hover:bg-[#1E2B4D] text-white rounded-lg transition-colors"
                              title="Lihat Detail"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setEditingItem(t);
                                setEditStatus(t.status || 'menunggu');
                                setEditNote(t.adminNote || '');
                              }}
                              className="p-2 bg-[#FBC02D] hover:bg-[#E5A910] text-[#2D3E6E] rounded-lg transition-colors"
                              title="Edit Status"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(t.id)}
                              className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                              title="Hapus"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {viewingItem && (
        <div className="fixed inset-0 bg-black/40 z-[60] flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-t-xl sm:rounded-xl shadow-xl w-full max-w-2xl max-h-[95vh] overflow-y-auto">
            <div className="p-5 border-b border-[#E2E8F0] flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-[#2D3E6E]">Detail Buku Tamu</h3>
              <button
                onClick={() => setViewingItem(null)}
                className="bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#374151] px-3 py-1.5 rounded-lg text-sm font-semibold"
              >
                Tutup
              </button>
            </div>

            <div className="p-5 space-y-3 text-sm text-[#374151]">
              <p><strong>Nama Lengkap:</strong> {viewingItem.nama}</p>
              <p><strong>Instansi:</strong> {viewingItem.instansi || '-'}</p>
              <p><strong>Alamat:</strong> {viewingItem.alamat || '-'}</p>
              <p>
                <strong>Nomor HP / WhatsApp:</strong>{' '}
                {viewingItem.nomorHp ? (
                  <a
                    href={`https://wa.me/${formatWhatsAppNumber(viewingItem.nomorHp)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-green-700 font-semibold underline inline-flex items-center gap-1 ml-1"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {viewingItem.nomorHp} (Kirim WhatsApp)
                  </a>
                ) : (
                  '-'
                )}
              </p>
              <p><strong>Keperluan:</strong> {viewingItem.keperluan}</p>
              <p><strong>Deskripsi Lengkap:</strong> {viewingItem.deskripsi || '-'}</p>
              <p><strong>Status:</strong> <span className="uppercase font-bold">{viewingItem.status || 'menunggu'}</span></p>
              <p><strong>Catatan Admin:</strong> {viewingItem.adminNote || '-'}</p>
              <p>
                <strong>Lampiran File:</strong>{' '}
                {viewingItem.buktiName ? (
                  <button
                    onClick={() => {
                      setPreviewData({
                        isOpen: true,
                        fileData: viewingItem.buktiData || '',
                        fileType: viewingItem.buktiType || '',
                        fileName: viewingItem.buktiName
                      });
                    }}
                    className="text-[#2D3E6E] underline font-semibold ml-1"
                  >
                    {viewingItem.buktiName} (Klik untuk Preview)
                  </button>
                ) : (
                  '-'
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {editingItem && (
        <div className="fixed inset-0 bg-black/40 z-[60] flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-t-xl sm:rounded-xl shadow-xl w-full max-w-xl max-h-[95vh] overflow-y-auto">
            <div className="p-5 border-b border-[#E2E8F0]">
              <h3 className="text-xl font-bold text-[#2D3E6E]">Edit Status Tamu</h3>
              <p className="text-sm text-[#4B5563] mt-1">Ubah status dan catatan untuk kunjungan {editingItem.nama}.</p>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#374151] mb-2">Status</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full border border-[#CBD5E1] rounded-lg px-3 py-2.5 text-sm"
                >
                  <option value="menunggu">Menunggu</option>
                  <option value="diterima">Diterima</option>
                  <option value="ditolak">Ditolak</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#374151] mb-2">Catatan Admin</label>
                <textarea
                  rows={3}
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  placeholder="Catatan tambahan..."
                  className="w-full border border-[#CBD5E1] rounded-lg px-3 py-2.5 text-sm"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-[#2D3E6E] hover:bg-[#1E2B4D] text-white py-2.5 rounded-lg text-sm font-semibold"
                >
                  Simpan
                </button>
                <button
                  onClick={() => setEditingItem(null)}
                  className="flex-1 bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#374151] py-2.5 rounded-lg text-sm font-semibold"
                >
                  Batal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <PopupBerhasil
        isOpen={showDeleteSuccess}
        message={pesanBerhasil}
        onClose={() => setShowDeleteSuccess(false)}
        type={popupType}
      />

      <PopupBerhasil
        isOpen={showUpdateSuccess}
        message={pesanBerhasil}
        onClose={() => setShowUpdateSuccess(false)}
        type={popupType}
      />

      <PopupKonfirmasi
        isOpen={showDeleteForm}
        title="Konfirmasi Hapus"
        message="Apakah Anda yakin ingin menghapus data buku tamu ini? Tindakan ini tidak dapat dibatalkan."
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setShowDeleteForm(false);
          setDeleteTarget(null);
        }}
        confirmText="Ya, Hapus"
        cancelText="Batal"
        isDangerous={true}
      />

      <BuktiPreviewModal
        isOpen={!!previewData?.isOpen}
        fileData={previewData?.fileData || ''}
        fileType={previewData?.fileType || ''}
        fileName={previewData?.fileName || ''}
        onClose={() => setPreviewData(null)}
      />
    </div>
  );
};

export default ManajemenBukuTamu;
