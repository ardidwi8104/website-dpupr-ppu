const toLegacyId = (row) => {
  if (row.legacy_id !== null && row.legacy_id !== undefined) {
    return Number(row.legacy_id);
  }
  return row.id;
};

const asArray = (value) => (Array.isArray(value) ? value : []);

// ---------------------------------------------------------------------
// Berita
// ---------------------------------------------------------------------
export const mapNewsRow = (row) => ({
  id: toLegacyId(row),
  image: row.image || '',
  date: row.date_label || '',
  title: row.title || '',
  location: row.location || '',
  excerpt: row.excerpt || '',
  content: row.content || '',
  contentBlocks: asArray(row.content_blocks),
  images: asArray(row.images),
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

export const newsPayloadToRow = (payload = {}) => {
  const row = {};

  if ('image' in payload) row.image = payload.image || '';
  if ('date' in payload) row.date_label = payload.date || '';
  if ('title' in payload) row.title = payload.title || '';
  if ('location' in payload) row.location = payload.location || '';
  if ('excerpt' in payload) row.excerpt = payload.excerpt || '';
  if ('content' in payload) row.content = payload.content || '';
  if ('contentBlocks' in payload) row.content_blocks = asArray(payload.contentBlocks);
  if ('images' in payload) row.images = asArray(payload.images);

  return row;
};

// ---------------------------------------------------------------------
// Halaman dinamis
// ---------------------------------------------------------------------
export const mapPageRow = (row) => ({
  id: toLegacyId(row),
  name: row.name || '',
  slug: row.slug || '',
  category: row.category || 'kegiatan',
  description: row.description || '',
  title: row.title || '',
  contentBlocks: asArray(row.content_blocks),
  isPublished: Boolean(row.is_published),
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

export const pagePayloadToRow = (payload = {}) => {
  const row = {};

  if ('name' in payload) row.name = payload.name || '';
  if ('slug' in payload) row.slug = payload.slug || '';
  if ('category' in payload) row.category = payload.category || 'kegiatan';
  if ('description' in payload) row.description = payload.description || '';
  if ('title' in payload) row.title = payload.title || '';
  if ('contentBlocks' in payload) row.content_blocks = asArray(payload.contentBlocks);
  if ('isPublished' in payload) row.is_published = Boolean(payload.isPublished);

  return row;
};

// ---------------------------------------------------------------------
// Buku tamu
// ---------------------------------------------------------------------
export const mapGuestRow = (row) => ({
  id: toLegacyId(row),
  nama: row.nama || '',
  instansi: row.instansi || '',
  alamat: row.alamat || '',
  nomorHp: row.nomor_hp || '',
  keperluan: row.keperluan || '',
  deskripsi: row.deskripsi || '',
  buktiName: row.bukti_name || '',
  buktiType: row.bukti_type || '',
  buktiData: row.bukti_data || '',
  status: row.status || 'menunggu',
  adminNote: row.admin_note || '',
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

export const guestPayloadToRow = (payload = {}) => {
  const row = {};

  if ('nama' in payload) row.nama = payload.nama || '';
  if ('instansi' in payload) row.instansi = payload.instansi || '';
  if ('alamat' in payload) row.alamat = payload.alamat || '';
  if ('nomorHp' in payload) row.nomor_hp = payload.nomorHp || '';
  if ('keperluan' in payload) row.keperluan = payload.keperluan || '';
  if ('deskripsi' in payload) row.deskripsi = payload.deskripsi || '';
  if ('buktiName' in payload) row.bukti_name = payload.buktiName || '';
  if ('buktiType' in payload) row.bukti_type = payload.buktiType || '';
  if ('buktiData' in payload) row.bukti_data = payload.buktiData || '';
  if ('status' in payload) row.status = payload.status || 'menunggu';
  if ('adminNote' in payload) row.admin_note = payload.adminNote || '';

  return row;
};

// ---------------------------------------------------------------------
// Layanan publik
// ---------------------------------------------------------------------
export const mapLayananRow = (row) => ({
  id: toLegacyId(row),
  status: row.status || 'proses',
  nama: row.nama || '',
  instansi: row.instansi || '',
  alamat: row.alamat || '',
  nomorHp: row.nomor_hp || '',
  whatsappLink: row.whatsapp_link || '',
  keperluan: row.keperluan || '',
  deskripsiTambahan: row.deskripsi_tambahan || '',
  buktiFileName: row.bukti_file_name || '',
  buktiFileType: row.bukti_file_type || '',
  buktiFileData: row.bukti_file_data || '',
  sourceForm: row.source_form || 'form-layanan-publik',
  aiDetectedCategory: row.ai_detected_category || '',
  assignedCategory: row.assigned_category || '',
  assignedFormLink: row.assigned_form_link || '',
  aiRecommendationText: row.ai_recommendation_text || '',
  adminNote: row.admin_note || '',
  aiSummary: row.ai_summary || '',
  handledBy: row.handled_by || 'AI',
  history: asArray(row.history),
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

export const layananPayloadToRow = (payload = {}) => {
  const row = {};

  if ('status' in payload) row.status = payload.status || 'proses';
  if ('nama' in payload) row.nama = payload.nama || '';
  if ('instansi' in payload) row.instansi = payload.instansi || '';
  if ('alamat' in payload) row.alamat = payload.alamat || '';
  if ('nomorHp' in payload) row.nomor_hp = payload.nomorHp || '';
  if ('whatsappLink' in payload) row.whatsapp_link = payload.whatsappLink || '';
  if ('keperluan' in payload) row.keperluan = payload.keperluan || '';
  if ('deskripsiTambahan' in payload) row.deskripsi_tambahan = payload.deskripsiTambahan || '';
  if ('buktiFileName' in payload) row.bukti_file_name = payload.buktiFileName || '';
  if ('buktiFileType' in payload) row.bukti_file_type = payload.buktiFileType || '';
  if ('buktiFileData' in payload) row.bukti_file_data = payload.buktiFileData || '';
  if ('sourceForm' in payload) row.source_form = payload.sourceForm || 'form-layanan-publik';
  if ('aiDetectedCategory' in payload) row.ai_detected_category = payload.aiDetectedCategory || '';
  if ('assignedCategory' in payload) row.assigned_category = payload.assignedCategory || '';
  if ('assignedFormLink' in payload) row.assigned_form_link = payload.assignedFormLink || '';
  if ('aiRecommendationText' in payload) row.ai_recommendation_text = payload.aiRecommendationText || '';
  if ('adminNote' in payload) row.admin_note = payload.adminNote || '';
  if ('aiSummary' in payload) row.ai_summary = payload.aiSummary || '';
  if ('handledBy' in payload) row.handled_by = payload.handledBy || 'AI';
  if ('history' in payload) row.history = asArray(payload.history);

  return row;
};

// ---------------------------------------------------------------------
// Pengaduan
// ---------------------------------------------------------------------
export const mapPengaduanRow = (row) => ({
  ...(row.payload || {}),
  id: toLegacyId(row),
  category: row.category,
  ticketCode: row.ticket_code || row.payload?.ticketCode || '',
  status: row.status || 'proses',
  adminNote: row.admin_note || '',
  history: asArray(row.history),
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

export const pengaduanPayloadToRow = (payload = {}) => {
  const {
    id: _id,
    category,
    ticketCode,
    status,
    adminNote,
    history,
    historyAction: _historyAction,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...rest
  } = payload;

  const row = {
    payload: rest
  };

  if (category) row.category = category;
  if (ticketCode !== undefined) row.ticket_code = ticketCode || null;
  if (status !== undefined) row.status = status || 'proses';
  if (adminNote !== undefined) row.admin_note = adminNote || '';
  if (history !== undefined) row.history = asArray(history);

  return row;
};
