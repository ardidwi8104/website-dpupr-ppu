-- =====================================================================
-- DPUPR PPU — Skema database Supabase
-- Jalankan file ini di Supabase SQL Editor (atau `supabase db push`).
--
-- Catatan keamanan:
--   * Semua tabel memakai RLS tanpa policy publik. Akses hanya lewat
--     API route Next.js yang memakai service role key di server.
--   * Service role key TIDAK boleh dipakai di browser.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Fungsi trigger updated_at
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- Tabel: Berita
-- ---------------------------------------------------------------------
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  legacy_id bigint unique,
  image text not null default '',
  date_label text not null default '',
  title text not null,
  location text not null default '',
  excerpt text not null default '',
  content text not null default '',
  content_blocks jsonb not null default '[]'::jsonb,
  images jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists news_created_at_idx on public.news (created_at desc);

-- ---------------------------------------------------------------------
-- Tabel: Halaman dinamis (kegiatan, profil, PPID, dsb.)
-- ---------------------------------------------------------------------
create table if not exists public.site_pages (
  id uuid primary key default gen_random_uuid(),
  legacy_id bigint unique,
  name text not null,
  slug text not null unique,
  category text not null default 'kegiatan',
  description text not null default '',
  title text not null default '',
  content_blocks jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists site_pages_category_idx on public.site_pages (category);

-- ---------------------------------------------------------------------
-- Tabel: Buku tamu digital
-- ---------------------------------------------------------------------
create table if not exists public.guest_book (
  id uuid primary key default gen_random_uuid(),
  legacy_id bigint unique,
  nama text not null,
  instansi text not null default '',
  alamat text not null default '',
  nomor_hp text not null default '',
  keperluan text not null default '',
  deskripsi text not null default '',
  bukti_name text not null default '',
  bukti_type text not null default '',
  bukti_data text not null default '',
  status text not null default 'menunggu'
    check (status in ('menunggu', 'diterima', 'ditolak')),
  admin_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists guest_book_created_at_idx on public.guest_book (created_at desc);

-- ---------------------------------------------------------------------
-- Tabel: Permohonan layanan publik
-- ---------------------------------------------------------------------
create table if not exists public.layanan_requests (
  id uuid primary key default gen_random_uuid(),
  legacy_id bigint unique,
  status text not null default 'proses'
    check (status in ('proses', 'diterima', 'ditolak')),
  nama text not null default '',
  instansi text not null default '',
  alamat text not null default '',
  nomor_hp text not null default '',
  whatsapp_link text not null default '',
  keperluan text not null default '',
  deskripsi_tambahan text not null default '',
  bukti_file_name text not null default '',
  bukti_file_type text not null default '',
  bukti_file_data text not null default '',
  source_form text not null default 'form-layanan-publik',
  ai_detected_category text not null default '',
  assigned_category text not null default '',
  assigned_form_link text not null default '',
  ai_recommendation_text text not null default '',
  admin_note text not null default '',
  ai_summary text not null default '',
  handled_by text not null default 'AI',
  history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists layanan_requests_created_at_idx on public.layanan_requests (created_at desc);

-- ---------------------------------------------------------------------
-- Tabel: Pengaduan masyarakat (payload fleksibel)
-- ---------------------------------------------------------------------
create table if not exists public.pengaduan_reports (
  id uuid primary key default gen_random_uuid(),
  legacy_id bigint,
  category text not null,
  ticket_code text,
  status text not null default 'proses'
    check (status in ('proses', 'diterima', 'ditolak')),
  admin_note text not null default '',
  payload jsonb not null default '{}'::jsonb,
  history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pengaduan_reports_ticket_unique unique (category, ticket_code)
);

create index if not exists pengaduan_reports_category_idx
  on public.pengaduan_reports (category, created_at desc);
create index if not exists pengaduan_reports_ticket_idx
  on public.pengaduan_reports (ticket_code);

-- ---------------------------------------------------------------------
-- Tabel: Pengaturan situs (statistik, dsb.)
-- ---------------------------------------------------------------------
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Trigger updated_at pada setiap tabel
-- ---------------------------------------------------------------------
drop trigger if exists news_set_updated_at on public.news;
create trigger news_set_updated_at before update on public.news
  for each row execute function public.set_updated_at();

drop trigger if exists site_pages_set_updated_at on public.site_pages;
create trigger site_pages_set_updated_at before update on public.site_pages
  for each row execute function public.set_updated_at();

drop trigger if exists guest_book_set_updated_at on public.guest_book;
create trigger guest_book_set_updated_at before update on public.guest_book
  for each row execute function public.set_updated_at();

drop trigger if exists layanan_requests_set_updated_at on public.layanan_requests;
create trigger layanan_requests_set_updated_at before update on public.layanan_requests
  for each row execute function public.set_updated_at();

drop trigger if exists pengaduan_reports_set_updated_at on public.pengaduan_reports;
create trigger pengaduan_reports_set_updated_at before update on public.pengaduan_reports
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- RLS: kunci semua akses langsung. API route server memakai service role.
-- ---------------------------------------------------------------------
alter table public.news enable row level security;
alter table public.site_pages enable row level security;
alter table public.guest_book enable row level security;
alter table public.layanan_requests enable row level security;
alter table public.pengaduan_reports enable row level security;
alter table public.site_settings enable row level security;

-- ---------------------------------------------------------------------
-- Grants: service_role dipakai server-side oleh API route (bypass RLS,
-- tapi tetap butuh privilege tabel). Jangan grant ke anon/authenticated.
-- ---------------------------------------------------------------------
grant usage on schema public to service_role;
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
grant all privileges on all routines in schema public to service_role;

alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
alter default privileges in schema public grant all on routines to service_role;

-- ---------------------------------------------------------------------
-- Storage (opsional, untuk lampiran berbasis file)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('documents', 'documents', false)
on conflict (id) do nothing;
