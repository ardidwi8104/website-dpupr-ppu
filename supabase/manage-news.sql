-- =============================================================================
-- SQL untuk pengelolaan data berita di Supabase (tabel: public.news)
-- Jalankan di Supabase SQL Editor.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. LIHAT SEMUA BERITA (urutan terbaru dulu)
-- -----------------------------------------------------------------------------
SELECT
  id,
  legacy_id,
  title,
  location,
  date_label AS tanggal,
  excerpt,
  content,
  image,
  content_blocks,
  images,
  created_at,
  updated_at
FROM public.news
ORDER BY created_at DESC;

-- -----------------------------------------------------------------------------
-- 2. LIHAT BERITA BERDASARKAN ID
-- -----------------------------------------------------------------------------
-- Ganti <id> dengan UUID atau legacy_id berita yang diinginkan.
SELECT *
FROM public.news
WHERE id = '<id>' OR legacy_id = <legacy_id>;

-- -----------------------------------------------------------------------------
-- 3. TAMBAH BERITA BARU
-- -----------------------------------------------------------------------------
-- Contoh insert data berita baru.
INSERT INTO public.news (
  legacy_id,
  image,
  date_label,
  title,
  location,
  excerpt,
  content,
  content_blocks,
  images,
  created_at,
  updated_at
) VALUES (
  1001,
  'https://contoh.com/thumbnail.jpg',
  'Senin, 01 Januari 2026',
  'Judul Berita Contoh',
  'Penajam',
  'Ringkasan singkat berita ini.',
  'Konten lengkap berita dalam bentuk teks.',
  '[]'::jsonb,
  '[]'::jsonb,
  now(),
  now()
)
RETURNING *;

-- -----------------------------------------------------------------------------
-- 4. UPDATE BERITA
-- -----------------------------------------------------------------------------
-- Ganti <id> dengan id berita yang ingin diubah.
UPDATE public.news
SET
  title = 'Judul Berita Diperbarui',
  location = 'Sepaku',
  excerpt = 'Ringkasan yang diperbarui.',
  content = 'Konten lengkap yang diperbarui.',
  content_blocks = '[]'::jsonb,
  images = '[]'::jsonb,
  updated_at = now()
WHERE id = '<id>';

-- -----------------------------------------------------------------------------
-- 5. HAPUS BERITA
-- -----------------------------------------------------------------------------
-- Ganti <id> dengan id berita yang ingin dihapus.
DELETE FROM public.news
WHERE id = '<id>';

-- -----------------------------------------------------------------------------
-- 6. HAPUS SEMUA BERITA (hati-hati, tidak dapat dibatalkan)
-- -----------------------------------------------------------------------------
-- DELETE FROM public.news;

-- -----------------------------------------------------------------------------
-- 7. LIHAT JUMLAH BERITA PER LOKASI
-- -----------------------------------------------------------------------------
SELECT
  location,
  COUNT(*) AS jumlah_berita
FROM public.news
GROUP BY location
ORDER BY jumlah_berita DESC;

-- -----------------------------------------------------------------------------
-- 8. CARI BERITA BERDASARKAN KATA KUNCI (judul atau isi)
-- -----------------------------------------------------------------------------
-- Ganti 'kata kunci' dengan kata yang dicari.
SELECT
  id,
  title,
  location,
  date_label AS tanggal,
  excerpt
FROM public.news
WHERE title ILIKE '%kata kunci%'
   OR content ILIKE '%kata kunci%'
   OR excerpt ILIKE '%kata kunci%'
ORDER BY created_at DESC;
