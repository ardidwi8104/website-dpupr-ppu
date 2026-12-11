import { getDefaultKegiatanPages, mergeKegiatanDefaults } from '@/data/defaultKegiatanPages';
import { apiRequest, backendEnabled, readLocal, writeLocal } from './apiClient';

const CACHE_KEY = 'kontenPages';

const getLocalPages = () => {
  const local = readLocal(CACHE_KEY, null);
  if (Array.isArray(local) && local.length > 0) {
    return mergeKegiatanDefaults(local);
  }
  const defaults = getDefaultKegiatanPages();
  writeLocal(CACHE_KEY, defaults);
  return defaults;
};

const persistLocal = (pages) => writeLocal(CACHE_KEY, pages);

/**
 * Fetch pages from API with fallback to localStorage.
 * Always returns data - never throws, ensuring UI stability.
 */
export const listPages = async () => {
  if (!backendEnabled) {
    return getLocalPages();
  }

  try {
    const rows = await apiRequest('/api/data/pages');
    persistLocal(rows);
    return rows;
  } catch (error) {
    console.warn('Gagal memuat halaman dari server, memakai cache lokal:', error?.message || error);
    // Fallback ke localStorage yang sudah ada atau defaults
    return getLocalPages();
  }
};

export const createPage = async (payload) => {
  const item = { ...payload, id: payload.id || Date.now() };

  if (!backendEnabled) {
    const current = getLocalPages();
    persistLocal([...current, item]);
    return item;
  }

  const saved = await apiRequest('/api/data/pages', { method: 'POST', body: item });
  const current = readLocal(CACHE_KEY, []);
  persistLocal([...current, saved]);
  return saved;
};

export const updatePage = async (id, payload) => {
  if (!backendEnabled) {
    const current = getLocalPages();
    const next = current.map((page) =>
      String(page.id) === String(id) ? { ...page, ...payload } : page
    );
    persistLocal(next);
    return next.find((page) => String(page.id) === String(id));
  }

  const saved = await apiRequest(`/api/data/pages/${id}`, { method: 'PATCH', body: payload });
  const current = readLocal(CACHE_KEY, []);
  persistLocal(
    current.map((page) => (String(page.id) === String(id) ? { ...page, ...saved } : page))
  );
  return saved;
};

export const deletePage = async (id) => {
  if (!backendEnabled) {
    const current = getLocalPages();
    persistLocal(current.filter((page) => String(page.id) !== String(id)));
    return;
  }

  await apiRequest(`/api/data/pages/${id}`, { method: 'DELETE' });
  const current = readLocal(CACHE_KEY, []);
  persistLocal(current.filter((page) => String(page.id) !== String(id)));
};

export const togglePagePublish = async (id, isPublished) => {
  return updatePage(id, { isPublished });
};
