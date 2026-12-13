import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import AdminHeader from '../components/AdminHeader';
import PopupKonfirmasi from '../components/PopupKonfirmasi';
import PopupBerhasil from '../components/PopupBerhasil';
import { Download, Upload, Trash2, Copy, Save } from 'lucide-react';
import {
  getBackupData,
  restoreBackupData,
  deleteBackupData,
  getLocalStorageSnapshot
} from '@/lib/services/backupService';

const ManajemenEksporDanBackup = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [backupData, setBackupData] = useState(null);
  const [restoreProgress, setRestoreProgress] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showBackupSuccess, setShowBackupSuccess] = useState(false);
  const [showDeleteBackup, setShowDeleteBackup] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/admin-website-pupr-ppu');
    }
  }, [user, router]);

  useEffect(() => {
    if (!user) return undefined;

    let isActive = true;
    getBackupData().then((data) => {
      if (isActive) setBackupData(data);
    });

    return () => {
      isActive = false;
    };
  }, [user]);

  if (!user) return null;

  const allBaseKeys = ['newsData', 'kontenPages', 'bukuTamu', 'layananPublikRequests'];
  const pengaduanKeys = [
    'formBagianUmumSunramKeuanganReports',
    'formUptLabAlatBeratReports',
    'formBinaKonstruksiReports',
    'formCiptaKaryaReports',
    'formTataRuangReports',
    'formPsdaReports',
    'formBinaMargaReports'
  ];

  const getAllKeys = () => [...new Set([...allBaseKeys, ...pengaduanKeys])];

  const handleExport = () => {
    const keys = getAllKeys();
    const data = {};

    keys.forEach((key) => {
      const snapshot = getLocalStorageSnapshot([key]);
      if (snapshot[key]) {
        data[key] = snapshot[key];
      }
    });

    const backupPayload = {
      version: '2.0',
      timestamp: new Date().toISOString(),
      data
    };

    const json = JSON.stringify(backupPayload, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-dpupr-ppu-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setSuccessMessage(`Ekspor ${Object.keys(data).length} kategori data berhasil!`);
    setShowBackupSuccess(true);
  };

  const handleCopyToClipboard = async () => {
    const keys = getAllKeys();
    const data = {};

    for (const key of keys) {
      const snapshot = await getLocalStorageSnapshot([key]);
      if (snapshot[key]) {
        data[key] = snapshot[key];
      }
    }

    const backupPayload = {
      version: '2.0',
      timestamp: new Date().toISOString(),
      data
    };

    const json = JSON.stringify(backupPayload, null, 2);
    await navigator.clipboard.writeText(json);
    setSuccessMessage('Data backup telah disalin ke clipboard!');
    setShowBackupSuccess(true);
  };

  const handleRestore = async () => {
    if (!backupData) return;

    try {
      const keys = Object.keys(backupData.data);
      await restoreBackupData({ version: backupData.version, data: backupData.data });

      setRestoreProgress(`${keys.length} item berhasil di-restore`);
      setSuccessMessage(`Restore ${keys.length} item berhasil!`);
      setShowBackupSuccess(true);

      // Reload data after restore
      let isActive = true;
      getBackupData().then((newData) => {
        if (isActive) setBackupData(newData);
      });

      setTimeout(() => {
        if (isActive) {
          setRestoreProgress('');
          setSuccessMessage('Restore data berhasil! Silakan muat ulang halaman.');
        }
      }, 1000);
    } catch (error) {
      alert('Gagal restore backup: ' + error.message);
    }
  };

  const handleClearAll = () => {
    setShowDeleteBackup(true);
  };

  const confirmDelete = async () => {
    try {
      const keys = getAllKeys();
      await deleteBackupData(keys);

      setSuccessMessage(`${keys.length} item backup berhasil dihapus!`);
      setShowBackupSuccess(true);

      // Reload data after delete
      let isActive = true;
      getBackupData().then((newData) => {
        if (isActive) setBackupData(newData);
      });
    } catch (error) {
      alert('Gagal menghapus backup: ' + error.message);
    }
    setShowDeleteBackup(false);
  };

  const isAnySelectedBackup = () => backupData?.data && Object.keys(backupData.data).length > 0;
  const selectedCount = isAnySelectedBackup() ? Object.keys(backupData.data).length : 0;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar isMobileOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />

      <div className="flex-1 min-w-0">
        <AdminHeader
          title="Manajemen Ekspor & Backup"
          subtitle="Kelola backup dan ekspor data website DPUPR PPU"
          onMenuClick={() => setIsMobileMenuOpen(true)}
        />

        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Export Section */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-[#111827] mb-4">Ekspor Data</h3>

                <div className="flex items-center gap-3 mb-4 p-3 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0]">
                  <Download className="w-5 h-5 text-[#1E2B4D]" />
                  <span className="font-medium text-[#374151]">Download backup lengkap dari server</span>
                </div>

                <p className="text-sm text-[#4B5563] mb-4">
                  Mengunduh backup berisi data berita, halaman konten, buku tamu, dan data pengaduan.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleExport}
                    disabled={!isAnySelectedBackup()}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-[#FBC02D] text-[#2D3E6E] rounded-lg hover:bg-[#E5A910] disabled:bg-[#9CA3AF] transition-colors"
                  >
                    <Download className="w-5 h-5" /> Download Backup
                  </button>
                  <button
                    onClick={handleCopyToClipboard}
                    disabled={!isAnySelectedBackup()}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-[#2D3E6E] text-white rounded-lg hover:bg-[#1E2B4D] disabled:bg-[#9CA3AF] transition-colors"
                  >
                    <Copy className="w-5 h-5" /> Salin ke Clipboard
                  </button>
                </div>
              </div>
            </div>

            {/* Restore Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-[#111827] mb-4">Restore Backup</h3>

              {backupData && (
                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0] mb-4">
                  <p className="text-sm text-[#374151] mb-2">
                    <strong>File dipilih:</strong> {Object.keys(backupData.data).length} item
                  </p>
                  <p className="text-xs text-[#4B5563] mb-3">
                    Tanggal backup: {new Date(backupData.timestamp).toLocaleString('id-ID')}
                  </p>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">
                    Upload File Backup
                  </label>
                  <input
                    type="file"
                    accept=".json"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (e) => {
                        try {
                          const content = e.target.result;
                          const backupDataParse = JSON.parse(content);
                          if (!backupDataParse.version || !backupDataParse.data) {
                            alert('Format backup tidak valid!');
                            return;
                          }
                          setBackupData(backupDataParse);
                          setRestoreProgress('');
                        } catch (error) {
                          alert('Gagal membaca file backup: ' + error.message);
                        }
                      };
                      reader.readAsText(file);
                    }}
                    className="block w-full text-sm text-[#6B7280] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#F8FAFC] file:text-[#2D3E6E] hover:file:bg-[#F1F5F9]"
                  />
                </div>

                {backupData && (
                  <div>
                    <button
                      onClick={handleRestore}
                      disabled={!backupData}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#2D3E6E] text-white rounded-lg hover:bg-[#1E2B4D] transition-colors text-sm"
                    >
                      <Upload className="w-4 h-4" /> Restore Data
                    </button>
                  </div>
                )}

                {restoreProgress && (
                  <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                    <p className="text-sm text-[#1E2B4D]">{restoreProgress}</p>
                  </div>
                )}

                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0] text-xs text-[#4B5563]">
                  <p className="font-semibold mb-1">Tips</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Download backup untuk menyimpan file ke perangkat lokal</li>
                    <li>Gunakan file .json untuk restore data ke server</li>
                    <li>Hapus backup lama setelah restore berhasil</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Delete Backup Section */}
            <div className="lg:col-span-1 bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-[#111827] mb-4">Hapus Backup</h3>
              <p className="text-sm text-[#4B5563] mb-4">
                Menghapus data backup dari server Supabase.
              </p>
              <button
                onClick={handleClearAll}
                disabled={!isAnySelectedBackup()}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-[#9CA3AF] transition-colors text-sm"
              >
                <Trash2 className="w-5 h-5" /> Hapus Semua Backup
              </button>

              {showDeleteBackup && (
                <PopupKonfirmasi
                  isOpen={showDeleteBackup}
                  title="Konfirmasi Hapus Backup"
                  message={`Anda akan menghapus ${selectedCount} item backup dari server. Tindakan ini tidak dapat dibatalkan!`}
                  onConfirm={confirmDelete}
                  onCancel={() => setShowDeleteBackup(false)}
                  confirmText="Ya, Hapus"
                  cancelText="Batal"
                  isDangerous={true}
                />
              )}
            </div>
          </div>
        </div>
      </div>

<<<<<<< HEAD
      <PopupBerhasil
        isOpen={showBackupSuccess}
        message={successMessage}
        type="success"
        onClose={() => setShowBackupSuccess(false)}
      />
=======
      {showBackupSuccess && (
        <PopupBerhasil
          onClose={() => setShowBackupSuccess(false)}
        />
      )}
>>>>>>> fe9dc40279f31ce17ab516ef48a2b8c984cd4bf0
    </div>
  );
};

export default ManajemenEksporDanBackup;
