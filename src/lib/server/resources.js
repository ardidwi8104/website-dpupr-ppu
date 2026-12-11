import { getSupabaseAdmin } from '@/lib/supabase/server';
import { getDefaultKegiatanPages } from '@/data/defaultKegiatanPages';
import {
  guestPayloadToRow,
  layananPayloadToRow,
  mapGuestRow,
  mapLayananRow,
  mapNewsRow,
  mapPageRow,
  mapPengaduanRow,
  newsPayloadToRow,
  pagePayloadToRow,
  pengaduanPayloadToRow
} from './mappers';

const nowId = () => Date.now();

export const RESOURCES = {
  news: 'news',
  pages: 'pages',
  guestBook: 'guest-book',
  layanan: 'layanan-publik',
  pengaduan: 'pengaduan'
};

export const PUBLIC_READ_RESOURCES = new Set([RESOURCES.news, RESOURCES.pages]);

// ---------------------------------------------------------------------
// Berita
// ---------------------------------------------------------------------
export const listNews = async () => {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('news')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data || []).map(mapNewsRow);
};

export const createNews = async (payload) => {
  const supabase = getSupabaseAdmin();
  const row = newsPayloadToRow(payload);

  if (!row.title) {
    const error = new Error('Judul berita wajib diisi');
    error.status = 400;
    throw error;
  }

  row.legacy_id = payload.id ? Number(payload.id) : nowId();

  const { data, error } = await supabase.from('news').insert(row).select('*').single();
  if (error) throw error;
  return mapNewsRow(data);
};

export const updateNews = async (legacyId, payload) => {
  const supabase = getSupabaseAdmin();
  const row = newsPayloadToRow(payload);

  const { data, error } = await supabase
    .from('news')
    .update(row)
    .eq('legacy_id', Number(legacyId))
    .select('*')
    .maybeSingle();

  if (error) throw error;
  return data ? mapNewsRow(data) : null;
};

export const deleteNews = async (legacyId) => {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from('news').delete().eq('legacy_id', Number(legacyId));
  if (error) throw error;
};

// ---------------------------------------------------------------------
// Halaman dinamis
// ---------------------------------------------------------------------
const seedDefaultPages = async (supabase) => {
  const defaults = getDefaultKegiatanPages();
  const rows = defaults.map((page, index) => ({
    legacy_id: page.id,
    name: page.name,
    slug: page.slug,
    category: page.category || 'kegiatan',
    description: page.description || '',
    title: page.title || page.name,
    content_blocks: page.contentBlocks || [],
    is_published: page.isPublished !== false,
    sort_order: index
  }));

  const { error } = await supabase
    .from('site_pages')
    .upsert(rows, { onConflict: 'slug', ignoreDuplicates: true });

  if (error) throw error;
};

export const listPages = async () => {
  const supabase = getSupabaseAdmin();
  const { count, error: countError } = await supabase
    .from('site_pages')
    .select('*', { count: 'exact', head: true });

  if (countError) throw countError;

  if (!count) {
    await seedDefaultPages(supabase);
  }

  const { data, error } = await supabase
    .from('site_pages')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data || []).map(mapPageRow);
};

export const createPage = async (payload) => {
  const supabase = getSupabaseAdmin();
  const row = pagePayloadToRow(payload);

  if (!row.name || !row.slug) {
    const error = new Error('Nama dan slug halaman wajib diisi');
    error.status = 400;
    throw error;
  }

  row.legacy_id = payload.id ? Number(payload.id) : nowId();
  row.title = row.title || row.name;
  row.sort_order = payload.sortOrder ?? nowId();

  const { data, error } = await supabase.from('site_pages').insert(row).select('*').single();
  if (error) throw error;
  return mapPageRow(data);
};

export const updatePage = async (legacyId, payload) => {
  const supabase = getSupabaseAdmin();
  const row = pagePayloadToRow(payload);

  if (row.slug && !row.name) {
    const { data: existing } = await supabase
      .from('site_pages')
      .select('name')
      .eq('legacy_id', Number(legacyId))
      .maybeSingle();
    row.name = existing?.name || row.slug;
  }

  const { data, error } = await supabase
    .from('site_pages')
    .update(row)
    .eq('legacy_id', Number(legacyId))
    .select('*')
    .maybeSingle();

  if (error) throw error;
  return data ? mapPageRow(data) : null;
};

export const deletePage = async (legacyId) => {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from('site_pages').delete().eq('legacy_id', Number(legacyId));
  if (error) throw error;
};

// ---------------------------------------------------------------------
// Buku tamu
// ---------------------------------------------------------------------
export const listGuestBook = async () => {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('guest_book')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data || []).map(mapGuestRow);
};

export const createGuestEntry = async (payload) => {
  const supabase = getSupabaseAdmin();
  const row = guestPayloadToRow({
    ...payload,
    status: payload.status || 'menunggu'
  });

  if (!row.nama || !String(row.nama).trim()) {
    const error = new Error('Nama pengunjung wajib diisi');
    error.status = 400;
    throw error;
  }

  row.legacy_id = payload.id ? Number(payload.id) : nowId();

  const { data, error } = await supabase.from('guest_book').insert(row).select('*').single();
  if (error) throw error;
  return mapGuestRow(data);
};

export const updateGuestEntry = async (legacyId, payload) => {
  const supabase = getSupabaseAdmin();
  const row = guestPayloadToRow(payload);

  const { data, error } = await supabase
    .from('guest_book')
    .update(row)
    .eq('legacy_id', Number(legacyId))
    .select('*')
    .maybeSingle();

  if (error) throw error;
  return data ? mapGuestRow(data) : null;
};

export const deleteGuestEntry = async (legacyId) => {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from('guest_book').delete().eq('legacy_id', Number(legacyId));
  if (error) throw error;
};

// ---------------------------------------------------------------------
// Layanan publik
// ---------------------------------------------------------------------
export const listLayananRequests = async () => {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('layanan_requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data || []).map(mapLayananRow);
};

export const createLayananRequestRow = async (payload) => {
  const supabase = getSupabaseAdmin();
  const row = layananPayloadToRow({
    ...payload,
    status: payload.status || 'proses'
  });

  row.legacy_id = payload.id ? Number(payload.id) : nowId();
  row.history = Array.isArray(payload.history) ? payload.history : [];

  const { data, error } = await supabase
    .from('layanan_requests')
    .insert(row)
    .select('*')
    .single();

  if (error) throw error;
  return mapLayananRow(data);
};

export const updateLayananRequestRow = async (legacyId, payload, actor = 'Admin') => {
  const supabase = getSupabaseAdmin();

  const { data: existing, error: findError } = await supabase
    .from('layanan_requests')
    .select('*')
    .eq('legacy_id', Number(legacyId))
    .maybeSingle();

  if (findError) throw findError;
  if (!existing) return null;

  const { historyAction, ...rest } = payload;
  const row = layananPayloadToRow(rest);
  const previousHistory = Array.isArray(existing.history) ? existing.history : [];

  row.history = [
    ...previousHistory,
    {
      timestamp: new Date().toISOString(),
      actor,
      action: historyAction || 'Data permohonan diperbarui'
    }
  ];
  row.handled_by = actor;

  const { data, error } = await supabase
    .from('layanan_requests')
    .update(row)
    .eq('legacy_id', Number(legacyId))
    .select('*')
    .maybeSingle();

  if (error) throw error;
  return data ? mapLayananRow(data) : null;
};

export const deleteLayananRequestRow = async (legacyId) => {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from('layanan_requests')
    .delete()
    .eq('legacy_id', Number(legacyId));
  if (error) throw error;
};

// ---------------------------------------------------------------------
// Pengaduan
// ---------------------------------------------------------------------
const TICKET_PREFIX = {
  'bagian-umum-sunram-keuangan': 'UMUM',
  'upt-lab-alat-berat': 'LAB',
  'bina-konstruksi': 'BK',
  'cipta-karya': 'CK',
  'tata-ruang': 'TR',
  psda: 'PSDA',
  'bina-marga': 'BM'
};

const nextTicketCode = async (supabase, category) => {
  const prefix = TICKET_PREFIX[category] || 'ADU';
  const { data, error } = await supabase
    .from('pengaduan_reports')
    .select('ticket_code')
    .eq('category', category)
    .not('ticket_code', 'is', null);

  if (error) throw error;

  const maxNumber = (data || []).reduce((max, row) => {
    const match = String(row.ticket_code || '').match(/-(\d+)$/);
    if (!match) return max;
    return Math.max(max, Number(match[1]));
  }, 0);

  return `${prefix}-${String(maxNumber + 1).padStart(3, '0')}`;
};

export const listPengaduan = async (category) => {
  const supabase = getSupabaseAdmin();
  let query = supabase
    .from('pengaduan_reports')
    .select('*')
    .order('created_at', { ascending: false });

  if (category) {
    query = query.eq('category', category);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data || []).map(mapPengaduanRow);
};

export const trackPengaduan = async (code) => {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('pengaduan_reports')
    .select('*')
    .ilike('ticket_code', code)
    .maybeSingle();

  if (error) throw error;
  return data ? mapPengaduanRow(data) : null;
};

export const createPengaduanRow = async (payload) => {
  const supabase = getSupabaseAdmin();
  const category = payload.category;

  if (!category) {
    const error = new Error('Kategori pengaduan wajib diisi');
    error.status = 400;
    throw error;
  }

  const row = pengaduanPayloadToRow({
    ...payload,
    ticketCode: payload.ticketCode || (await nextTicketCode(supabase, category))
  });

  row.legacy_id = payload.id ? Number(payload.id) : nowId();
  row.category = category;

  const { data, error } = await supabase
    .from('pengaduan_reports')
    .insert(row)
    .select('*')
    .single();

  if (error) throw error;
  return mapPengaduanRow(data);
};

export const updatePengaduanRow = async (legacyId, payload, actor = 'Admin') => {
  const supabase = getSupabaseAdmin();

  const { data: existing, error: findError } = await supabase
    .from('pengaduan_reports')
    .select('*')
    .eq('legacy_id', Number(legacyId))
    .maybeSingle();

  if (findError) throw findError;
  if (!existing) return null;

  const { historyAction, ...rest } = payload;
  const row = pengaduanPayloadToRow(rest);
  const previousHistory = Array.isArray(existing.history) ? existing.history : [];

  row.history = [
    ...previousHistory,
    {
      timestamp: new Date().toISOString(),
      actor,
      action: historyAction || 'Data pengaduan diperbarui'
    }
  ];

  const { data, error } = await supabase
    .from('pengaduan_reports')
    .update(row)
    .eq('legacy_id', Number(legacyId))
    .select('*')
    .maybeSingle();

  if (error) throw error;
  return data ? mapPengaduanRow(data) : null;
};

export const deletePengaduanRow = async (legacyId) => {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from('pengaduan_reports')
    .delete()
    .eq('legacy_id', Number(legacyId));
  if (error) throw error;
};

// ---------------------------------------------------------------------
// Statistik & backup
// ---------------------------------------------------------------------
export const getStats = async () => {
  const supabase = getSupabaseAdmin();
  const countOf = async (table) => {
    const { count, error } = await supabase
      .from(table)
      .select('*', { count: 'exact', head: true });
    if (error) throw error;
    return count || 0;
  };

  const [news, pages, guestBook, layanan, pengaduan] = await Promise.all([
    countOf('news'),
    countOf('site_pages'),
    countOf('guest_book'),
    countOf('layanan_requests'),
    countOf('pengaduan_reports')
  ]);

  return { news, pages, guestBook, layanan, pengaduan };
};

export const exportBackup = async () => {
  const [news, pages, guestBook, layanan, pengaduan] = await Promise.all([
    listNews(),
    listPages(),
    listGuestBook(),
    listLayananRequests(),
    listPengaduan()
  ]);

  return {
    version: '2.0',
    source: 'supabase',
    timestamp: new Date().toISOString(),
    data: {
      newsData: news,
      kontenPages: pages,
      bukuTamu: guestBook,
      layananPublikRequests: layanan,
      pengaduanReports: pengaduan
    }
  };
};

const BACKUP_KEY_TO_TABLE = {
  newsData: 'news',
  kontenPages: 'site_pages',
  bukuTamu: 'guest_book',
  layananPublikRequests: 'layanan_requests',
  pengaduanReports: 'pengaduan_reports'
};

export const clearCollections = async (keys = []) => {
  const supabase = getSupabaseAdmin();
  const tables = [...new Set(keys.map((key) => BACKUP_KEY_TO_TABLE[key]).filter(Boolean))];

  for (const table of tables) {
    const { error } = await supabase.from(table).delete().not('id', 'is', null);
    if (error) throw error;
  }

  return tables;
};

export const importBackup = async (backup) => {
  const supabase = getSupabaseAdmin();
  const data = backup?.data || {};
  const summary = {};

  if (Array.isArray(data.newsData)) {
    const rows = data.newsData.map((item) => ({
      ...newsPayloadToRow(item),
      legacy_id: item.id ? Number(item.id) : nowId()
    }));
    if (rows.length > 0) {
      const { error } = await supabase
        .from('news')
        .upsert(rows, { onConflict: 'legacy_id' });
      if (error) throw error;
    }
    summary.news = rows.length;
  }

  if (Array.isArray(data.kontenPages)) {
    const rows = data.kontenPages.map((item, index) => ({
      ...pagePayloadToRow(item),
      legacy_id: item.id ? Number(item.id) : nowId(),
      title: item.title || item.name || '',
      sort_order: index
    }));
    if (rows.length > 0) {
      const { error } = await supabase
        .from('site_pages')
        .upsert(rows, { onConflict: 'slug' });
      if (error) throw error;
    }
    summary.pages = rows.length;
  }

  if (Array.isArray(data.bukuTamu)) {
    const rows = data.bukuTamu.map((item) => ({
      ...guestPayloadToRow(item),
      legacy_id: item.id ? Number(item.id) : nowId()
    }));
    if (rows.length > 0) {
      const { error } = await supabase
        .from('guest_book')
        .upsert(rows, { onConflict: 'legacy_id' });
      if (error) throw error;
    }
    summary.guestBook = rows.length;
  }

  if (Array.isArray(data.layananPublikRequests)) {
    const rows = data.layananPublikRequests.map((item) => ({
      ...layananPayloadToRow(item),
      legacy_id: item.id ? Number(item.id) : nowId()
    }));
    if (rows.length > 0) {
      const { error } = await supabase
        .from('layanan_requests')
        .upsert(rows, { onConflict: 'legacy_id' });
      if (error) throw error;
    }
    summary.layanan = rows.length;
  }

  if (Array.isArray(data.pengaduanReports)) {
    const rows = data.pengaduanReports.map((item) => ({
      category: item.category || 'bina-marga',
      ...pengaduanPayloadToRow(item),
      legacy_id: item.id ? Number(item.id) : nowId()
    }));
    if (rows.length > 0) {
      const { error } = await supabase
        .from('pengaduan_reports')
        .upsert(rows, { onConflict: 'legacy_id' });
      if (error) throw error;
    }
    summary.pengaduan = rows.length;
  }

  return summary;
};
