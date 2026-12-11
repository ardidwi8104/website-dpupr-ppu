import {
  apiRequest,
  backendEnabled,
  readLocal,
  writeLocal
} from './apiClient';
import { getPengaduanCategories } from '@/data/manajemenPengaduanUtils';

const BASE_KEYS = ['newsData', 'kontenPages', 'bukuTamu', 'layananPublikRequests'];

const getAllLocalKeys = () => {
  const pengaduanKeys = getPengaduanCategories().map((category) => category.storageKey);
  return [...new Set([...BASE_KEYS, ...pengaduanKeys])];
};

export const getBackupData = async () => {
  if (backendEnabled) {
    try {
      return await apiRequest('/api/backup');
    } catch (error) {
      console.error('Gagal mengambil backup dari server:', error);
      // Fallback: return empty/partial data - local keys will still be available
      return null;
    }
  }

  const data = {};

  getAllLocalKeys().forEach((key) => {
    const value = readLocal(key, null);
    if (value !== null) {
      data[key] = value;
    }
  });

  // Gabungkan semua kategori pengaduan agar kompatibel dengan format backup lama.
  const pengaduanRows = getPengaduanCategories().flatMap((category) =>
    readLocal(category.storageKey, []).map((row) => ({ ...row, category: category.value }))
  );

  if (pengaduanRows.length > 0) {
    data.pengaduanReports = pengaduanRows;
  }

  return {
    version: '2.0',
    source: 'local',
    timestamp: new Date().toISOString(),
    data
  };
};

export const restoreBackupData = async (backup) => {
  if (!backup?.data) {
    throw new Error('Struktur backup tidak valid');
  }

  if (backendEnabled) {
    try {
      return await apiRequest('/api/backup', { method: 'POST', body: backup });
    } catch (error) {
      console.error('Gagal mengembalikan backup ke server:', error);
      // Fallback: apply backup locally
      Object.entries(backup.data).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          writeLocal(key, value);
        } else {
          writeLocal(key, value);
        }
      });
      return { success: true, fallback: true };
    }
  }

  Object.entries(backup.data).forEach(([key, value]) => {
    if (key === 'pengaduanReports' && Array.isArray(value)) {
      const grouped = {};
      value.forEach((row) => {
        const category = row.category;
        if (!category) return;
        if (!grouped[category]) grouped[category] = [];
        grouped[category].push(row);
      });

      getPengaduanCategories().forEach((category) => {
        if (grouped[category.value]) {
          writeLocal(category.storageKey, grouped[category.value]);
        }
      });
      return;
    }

    writeLocal(key, value);
  });

  return { success: true };
};

export const deleteBackupData = async (keys) => {
  if (backendEnabled) {
    try {
      return await apiRequest('/api/backup', { method: 'DELETE', body: { keys } });
    } catch (error) {
      console.error('Gagal menghapus backup di server:', error);
      // Fallback: remove keys locally
      keys.forEach((key) => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem(key);
        }
      });
      return { success: true, fallback: true };
    }
  }

  keys.forEach((key) => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key);
    }
  });

  return { success: true };
};

export const getLocalStorageSnapshot = (keys) => {
  const snapshot = {};
  keys.forEach((key) => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem(key) : null;
    if (raw) snapshot[key] = raw;
  });
  return snapshot;
};
