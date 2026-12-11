import {
  apiRequest,
  backendEnabled,
  clearAdminSession,
  getAdminSession,
  setAdminSession
} from './apiClient';

export const isBackendEnabled = () => backendEnabled;

export const login = async (email, password) => {
  try {
    const payload = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password },
      skipRefresh: true
    });

    if (payload?.session) {
      setAdminSession(payload.session);
    }

    return payload;
  } catch (error) {
    console.warn('Gagal login ke server:', error?.message || error);
    clearAdminSession();
    return { error: 'Gagal login, periksa kredensial Anda', success: false };
  }
};

export const logout = () => {
  clearAdminSession();
};

/**
 * Validasi sesi ke server. Mengembalikan user jika valid, atau null.
 * Pada mode lokal (Supabase belum dikonfigurasi) tidak ada validasi server.
 */
export const validateSession = async () => {
  if (!backendEnabled) return null;

  const session = getAdminSession();
  if (!session?.access_token && !session?.refresh_token) return null;

  try {
    return await apiRequest('/api/auth/me');
  } catch (error) {
    if (error.status === 401) {
      // Sesi lama/expired (mis. setelah ganti proyek Supabase) — bersihkan tanpa overlay error.
      clearAdminSession();
      return null;
    }
    console.warn('Gagal memvalidasi session:', error?.message || error);
    return null;
  }
};
