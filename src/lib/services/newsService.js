import { apiRequest, backendEnabled, readLocal, writeLocal } from './apiClient';

const CACHE_KEY = 'newsData';

const upsertCache = (saved) => {
  const current = readLocal(CACHE_KEY, []);
  const exists = current.some((item) => String(item.id) === String(saved.id));
  const next = exists
    ? current.map((item) => (String(item.id) === String(saved.id) ? { ...item, ...saved } : item))
    : [saved, ...current];
  writeLocal(CACHE_KEY, next);
};

/**
 * Fetch news from API with fallback to localStorage.
 * Always returns data - never throws, ensuring UI stability.
 */
export const listNews = async () => {
  if (!backendEnabled) {
    return readLocal(CACHE_KEY, []);
  }

  try {
    const rows = await apiRequest('/api/data/news');
    writeLocal(CACHE_KEY, rows);
    return rows;
  } catch (error) {
    console.warn('Gagal memuat berita dari server, memakai cache lokal:', error?.message || error);
    // Fallback ke localStorage yang sudah ada
    const cached = readLocal(CACHE_KEY, []);
    return cached;
  }
};

export const createNews = async (payload) => {
  const item = { ...payload, id: payload.id || Date.now() };

  if (!backendEnabled) {
    const current = readLocal(CACHE_KEY, []);
    writeLocal(CACHE_KEY, [item, ...current]);
    return item;
  }

  const saved = await apiRequest('/api/data/news', { method: 'POST', body: item });
  upsertCache(saved);
  return saved;
};

export const updateNews = async (id, payload) => {
  const item = { ...payload, id };

  if (!backendEnabled) {
    const current = readLocal(CACHE_KEY, []);
    const next = current.map((news) => (String(news.id) === String(id) ? item : news));
    writeLocal(CACHE_KEY, next);
    return item;
  }

  const saved = await apiRequest(`/api/data/news/${id}`, { method: 'PATCH', body: item });
  upsertCache(saved);
  return saved;
};

export const deleteNews = async (id) => {
  if (!backendEnabled) {
    const current = readLocal(CACHE_KEY, []);
    writeLocal(CACHE_KEY, current.filter((news) => String(news.id) !== String(id)));
    return;
  }

  await apiRequest(`/api/data/news/${id}`, { method: 'DELETE' });
  const current = readLocal(CACHE_KEY, []);
  writeLocal(CACHE_KEY, current.filter((news) => String(news.id) !== String(id)));
};
