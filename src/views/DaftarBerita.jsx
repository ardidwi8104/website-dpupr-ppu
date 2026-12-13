'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Search, Calendar, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { listNews } from '@/lib/services/newsService';

const stripHtmlTags = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const excerptOf = (news) => {
  const excerptText = stripHtmlTags(news.excerpt || '');
  const blockText = (news.contentBlocks || [])
    .filter((block) => block.type === 'text')
    .map((block) => stripHtmlTags(block.content || ''))
    .find(Boolean);
  return excerptText || blockText || stripHtmlTags(news.content || '');
};

const ITEMS_PER_PAGE = 15;

const DaftarBerita = () => {
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    listNews()
      .then((rows) => {
        if (active) setNewsData(Array.isArray(rows) ? rows : []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const results = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return newsData;
    return newsData.filter((news) => {
      return (
        news.title?.toLowerCase().includes(keyword) ||
        excerptOf(news).toLowerCase().includes(keyword)
      );
    });
  }, [newsData, query]);

  const totalPages = Math.max(1, Math.ceil(results.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedResults = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return results.slice(start, start + ITEMS_PER_PAGE);
  }, [results, safePage]);

  return (
    <>
      <div className="sticky top-0 z-50">
        <Header />
        <Navbar />
      </div>

      <main className="bg-white animate-fadeInUp">
        <PageHeader
          section="Kabar terbaru"
          title="Berita dinas"
          description="Informasi kegiatan, program, dan layanan Dinas Pekerjaan Umum dan Penataan Ruang Kabupaten Penajam Paser Utara."
          breadcrumb={[{ label: 'Berita' }]}
        />

        <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="w-full max-w-sm">
              <label htmlFor="cari-berita" className="meta">
                Cari berita
              </label>
              <div className="relative mt-2">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  id="cari-berita"
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Kata kunci"
                  className="field pl-9"
                />
              </div>
            </div>
            <p className="meta" aria-live="polite">
              {loading ? 'Memuat…' : `${results.length} berita`}
            </p>
          </div>

          {loading ? (
            <div className="hair mt-8 bg-[#f8fafc] px-6 py-16 text-center">
              <p className="text-lg font-medium text-[#2d3e6e]">Memuat berita…</p>
            </div>
          ) : results.length > 0 ? (
            <>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {paginatedResults.map((news) => (
                  <li
                    key={news.id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                  >
                    <Link
                      href={`/berita/${news.id}`}
                      className="group flex h-full flex-col"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#f8fafc]">
                        {news.image ? (
                          <img
                            src={news.image}
                            alt={news.title}
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="meta flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                            {news.date}
                          </span>
                          {news.location ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                                {news.location}
                              </span>
                            </>
                          ) : null}
                        </p>
                        <h2 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-[#2d3e6e]">
                          {news.title}
                        </h2>
                        <p className="mt-2 line-clamp-3 text-lg leading-relaxed text-[#4b5563]">
                          {excerptOf(news)}
                        </p>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-lg font-medium text-[#2d3e6e] transition-colors group-hover:text-[#fbc02d]">
                          Baca
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              {totalPages > 1 && (
                <nav
                  aria-label="Navigasi halaman berita"
                  className="mt-10 flex flex-wrap items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={safePage === 1}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-lg font-medium text-[#2d3e6e] transition-colors hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    Prev
                  </button>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        aria-current={page === safePage ? 'page' : undefined}
                        className={`min-w-[2.75rem] rounded-lg px-3.5 py-2 text-lg font-medium transition-colors ${page === safePage
                          ? 'bg-[#2d3e6e] text-white'
                          : 'border border-slate-200 bg-white text-[#2d3e6e] hover:bg-[#f8fafc]'
                          }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={safePage === totalPages}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-lg font-medium text-[#2d3e6e] transition-colors hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="hair mt-8 bg-[#f8fafc] px-6 py-16 text-center">
              <p className="text-lg font-medium text-[#2d3e6e]">
                {query.trim()
                  ? 'Tidak ada berita yang cocok dengan pencarian.'
                  : 'Belum ada berita yang dipublikasikan.'}
              </p>
              <p className="mt-1 text-lg text-[#4b5563]">
                Berita akan tampil di sini setelah diterbitkan melalui panel admin.
              </p>
            </div>
          )}

          <div className="hair-t mt-10 pt-6">
            <Link
              href="/"
              className="inline-flex min-h-9 items-center gap-2 text-lg font-medium text-[#2d3e6e] transition-colors hover:text-[#fbc02d]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Kembali ke beranda
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default DaftarBerita;
