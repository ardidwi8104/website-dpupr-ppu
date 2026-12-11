const SESSION_KEY = 'adminSession';

export const backendEnabled = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);

export const readLocal = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (error) {
    console.error(`Gagal membaca cache ${key}:`, error);
    return fallback;
  }
};

export const writeLocal = (key, value) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Gagal menyimpan cache ${key}:`, error);
  }
};

export const getAdminSession = () => readLocal(SESSION_KEY, null);

export const setAdminSession = (session) => {
  if (typeof window === 'undefined') return;
  if (!session) {
    localStorage.removeItem(SESSION_KEY);
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const clearAdminSession = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SESSION_KEY);
};

let refreshInFlight = null;

const refreshSession = async () => {
  const session = getAdminSession();
  if (!session?.refresh_token) return null;

  if (!refreshInFlight) {
    refreshInFlight = fetch('/api/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: session.refresh_token })
    })
      .then(async (response) => {
        if (!response.ok) {
          clearAdminSession();
          return null;
        }
        const payload = await response.json();
        setAdminSession(payload.session);
        return payload.session;
      })
      .catch(() => null)
      .finally(() => {
        refreshInFlight = null;
      });
  }

  return refreshInFlight;
};

const doFetch = (path, { method = 'GET', body, headers = {} } = {}) => {
  const session = getAdminSession();
  const requestHeaders = { ...headers };

  if (body !== undefined) {
    requestHeaders['Content-Type'] = 'application/json';
  }

  if (session?.access_token) {
    requestHeaders.Authorization = `Bearer ${session.access_token}`;
  }

  return fetch(path, {
    method,
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store'
  });
};

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.payload = payload;
  }
}

export const apiRequest = async (path, options = {}) => {
  let response;

  try {
    response = await doFetch(path, options);
  } catch (error) {
    throw new ApiError('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.', 0, error);
  }

  if (response.status === 401 && !options.skipRefresh) {
    const refreshed = await refreshSession();
    if (refreshed) {
      response = await doFetch(path, options);
    }
  }

  const text = await response.text();
  let payload = null;

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { error: text };
    }
  }

  if (!response.ok) {
    const errorMessage = payload?.error || 'Permintaan gagal';
    throw new ApiError(errorMessage, response.status, payload);
  }

  return payload;
};

/**
 * Wrapper for apiRequest that ensures fallback to localStorage on any error.
 * This prevents unhandled API errors from propagating to UI components.
 */
export const safeApiRequest = async (path, options = {}) => {
  try {
    return await apiRequest(path, options);
  } catch (error) {
    // Always fallback to localStorage on error - never propagate ApiError to UI
    console.error(`API request gagal untuk ${path}:`, error);
    return null;
  }
};
