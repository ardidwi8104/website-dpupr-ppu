# Website DPUPR PPU

Website resmi Dinas Pekerjaan Umum dan Penataan Ruang Kabupaten Penajam Paser Utara.

Dibangun dengan **Next.js 16.5 (App Router)**, React 19.3, Tailwind CSS 3, dan Lucide React.
Proyek dijalankan secara lokal; tidak ada konfigurasi deployment (Vercel) di repositori ini.

## Menjalankan proyek

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Mode data

- **Tanpa konfigurasi (default lokal):** seluruh data konten, berita, buku tamu, dan
  pengajuan layanan disimpan di `localStorage` perangkat, sehingga situs langsung jalan.
- **Dengan Supabase (opsional):** salin `.env.example` menjadi `.env.local` lalu isi
  `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, dan
  `SUPABASE_SERVICE_ROLE_KEY`. API route di `src/app/api` akan aktif dan data disinkronkan
  ke Supabase. Tanpa env tersebut, aplikasi tetap memakai penyimpanan lokal.

## Struktur

- `src/app` — route App Router (halaman publik, admin, dan API).
- `src/views` — komponen halaman publik.
- `src/admin` — halaman, komponen, dan konteks autentikasi admin.
- `src/components` — komponen bersama (header, footer, navigasi, dsb.).
- `src/lib` — klien API, service data, dan helper server (Supabase).
- `public` — aset statis (logo, foto, video).
- `supabase/schema.sql` — skema tabel bila memakai Supabase.

> Catatan: `src/views` sengaja tidak dinamai `pages` agar tidak dianggap sebagai
> direktori Pages Router oleh Next.js.

## Desain

- Warna brand diambil dari logo PUPR: navy `#304070` dan emas `#F0D050`.
- Tipografi: Plus Jakarta Sans (`next/font/google`).
- Token warna dan font didefinisikan di `tailwind.config.js`; tersedia juga mode gelap
  melalui kelas `.theme-dark`.

Desain mengikuti panduan [unslop](https://github.com/heydamir/unslop) oleh
Damir Sokolovsky (CC BY 4.0).

## Akses admin

Panel admin tersedia di `/admin-website-pupr-ppu`. Untuk pengembangan lokal tanpa
Supabase, gunakan `ADMIN_EMAIL` dan `ADMIN_PASSWORD` dari `.env.example`.
