export const json = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store' }
  });

export const badRequest = (message, details) =>
  json({ error: message || 'Permintaan tidak valid', details }, 400);

export const unauthorized = (message = 'Sesi admin tidak valid') =>
  json({ error: message }, 401);

export const forbidden = (message = 'Anda tidak memiliki akses') =>
  json({ error: message }, 403);

export const notFound = (message = 'Data tidak ditemukan') =>
  json({ error: message }, 404);

export const serverError = (error) => {
  console.error('API error:', error);
  return json({ error: 'Terjadi kesalahan pada server' }, 500);
};

export const unavailable = (message = 'Backend Supabase belum dikonfigurasi') =>
  json({ error: message }, 503);
