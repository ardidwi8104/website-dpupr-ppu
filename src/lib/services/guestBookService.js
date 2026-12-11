import { apiRequest, backendEnabled, readLocal, writeLocal } from './apiClient';

const CACHE_KEY = 'bukuTamu';

/**
 * Kirim buku tamu dari halaman publik.
 * Data lokal hanya dipakai untuk daftar "kunjungan terakhir" di perangkat pengunjung.
 */
export const submitGuestEntry = async (payload) => {
  const entry = {
    ...payload,
    id: payload.id || Date.now(),
    status: payload.status || 'menunggu',
    adminNote: payload.adminNote || ''
  };

  if (!backendEnabled) {
    const current = readLocal(CACHE_KEY, []);
    writeLocal(CACHE_KEY, [...current, entry]);
    return entry;
  }

  try {
    const saved = await apiRequest('/api/data/guest-book', { method: 'POST', body: entry });
    const current = readLocal(CACHE_KEY, []);
    writeLocal(CACHE_KEY, [...current, saved]);
    return saved;
  } catch (error) {
    console.error('Gagal menyimpan buku tamu:', error);
    // Fallback ke localStorage
    const current = readLocal(CACHE_KEY, []);
    writeLocal(CACHE_KEY, [...current, entry]);
    return entry;
  }
};

export const listGuestEntries = async () => {
  if (!backendEnabled) {
    return readLocal(CACHE_KEY, []);
  }

  try {
    const rows = await apiRequest('/api/data/guest-book');
    writeLocal(CACHE_KEY, rows);
    return rows;
  } catch (error) {
    console.error('Gagal memuat buku tamu dari server:', error);
    return readLocal(CACHE_KEY, []);
  }
};

export const updateGuestEntry = async (id, payload) => {
  if (!backendEnabled) {
    const current = readLocal(CACHE_KEY, []);
    const next = current.map((entry) =>
      String(entry.id) === String(id) ? { ...entry, ...payload } : entry
    );
    writeLocal(CACHE_KEY, next);
    return next.find((entry) => String(entry.id) === String(id));
  }

  try {
    const saved = await apiRequest(`/api/data/guest-book/${id}`, {
      method: 'PATCH',
      body: payload
    });
    const current = readLocal(CACHE_KEY, []);
    writeLocal(
      CACHE_KEY,
      current.map((entry) => (String(entry.id) === String(id) ? { ...entry, ...saved } : entry))
    );
    return saved;
  } catch (error) {
    console.error('Gagal memperbarui buku tamu:', error);
    // Fallback: try to read current state and return without server update
    const current = readLocal(CACHE_KEY, []);
    return current.find((entry) => String(entry.id) === String(id));
  }
};

export const deleteGuestEntry = async (id) => {
  if (!backendEnabled) {
    const current = readLocal(CACHE_KEY, []);
    writeLocal(CACHE_KEY, current.filter((entry) => String(entry.id) !== String(id)));
    return;
  }

  try {
    await apiRequest(`/api/data/guest-book/${id}`, { method: 'DELETE' });
    const current = readLocal(CACHE_KEY, []);
    writeLocal(CACHE_KEY, current.filter((entry) => String(entry.id) !== String(id)));
  } catch (error) {
    console.error('Gagal menghapus buku tamu:', error);
    // Fallback: filter locally even if server delete failed
    const current = readLocal(CACHE_KEY, []);
    writeLocal(CACHE_KEY, current.filter((entry) => String(entry.id) !== String(id)));
  }
};
