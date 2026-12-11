'use client';

import { useEffect } from 'react';
import { listNews } from '@/lib/services/newsService';
import { listPages } from '@/lib/services/pagesService';

/**
 * ContentInitializer
 * Menghangatkan cache lokal (localStorage) dari backend Supabase saat aplikasi
 * pertama kali dibuka. Cache dipakai sebagai fallback bila koneksi terputus.
 */
const ContentInitializer = () => {
  useEffect(() => {
    let active = true;

    const hydrate = async () => {
      try {
        const [pages, news] = await Promise.all([listPages(), listNews()]);
        if (!active) return;
        // Nilai sudah ditulis ke localStorage oleh service masing-masing.
        void pages;
        void news;
      } catch (error) {
        console.error('Gagal menyiapkan cache konten:', error);
      }
    };

    hydrate();

    return () => {
      active = false;
    };
  }, []);

  return null;
};

export default ContentInitializer;
