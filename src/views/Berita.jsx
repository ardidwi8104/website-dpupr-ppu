'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Search, Calendar, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { listNews } from '@/lib/services/newsService';

const menuInformasi = [
  { label: 'Daftar Informasi Publik', href: '/ppid/visi-misi-ppid' },
  { label: 'Formulir Pengajuan Keberatan', href: '/ppid/tata-cara-keberatan' },
  { label: 'Formulir Permohonan Informasi', href: '/ppid/formulir-permohonan' },
  { label: 'Kanal Pengaduan Resmi', href: '/ppid/kanal-pengaduan' },
];

const renderTextWithBoldLocation = (text = '', isFirstParagraph) => {
  if (isFirstParagraph) {
    const locationMatch = text.match(/^([A-Z\s]+)\.\s/);
    if (locationMatch) {
      const location = locationMatch[1];
      const restOfText = text.substring(locationMatch[0].length);
      return (
        <>
          <strong className="font-semibold text-[#2d3e6e]">{location}.</strong> {restOfText}
        </>
      );
    }
  }
  return text;
};

const excerptOf = (news) => {
  const text = news?.excerpt || news?.content || '';
  return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
};

const Berita = () => {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState('');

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

  const currentNews = newsData.find((news) => String(news.id) === String(id));
  const otherNews = newsData.filter((news) => String(news.id) !== String(currentNews?.id)).slice(0, 5);
  const searchResults = searchQuery.trim()
    ? newsData.filter((news) => {
        const query = searchQuery.toLowerCase();
        return (
          news.title?.toLowerCase().includes(query) ||
          excerptOf(news).toLowerCase().includes(query)
        );
      })
    : [];

    if (loading) {
    return (
      <>
        <div className="sticky top-0 z-50">
          <Header />
          <Navbar />
        </div>
        <main className="bg-white animate-fadeInUp flex min-h-[60vh] items-center justify-center px-4 py-16">
          <p className="text-lg font-medium text-[#2d3e6e]">Memuat berita…</p>
        </main>
        <Footer />
      </>
    );
  }

  if (!currentNews) {
    return (
      <>
        <div className="sticky top-0 z-50">
          <Header />
          <Navbar />
        </div>
        <main className="bg-white animate-fadeInUp flex min-h-[60vh] items-center justify-center px-4 py-16">
          <div className="max-w-md text-center">
            <p className="meta">Berita</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#2d3e6e]">
              Berita tidak ditemukan
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-[#4b5563]">
              Berita yang Anda cari mungkin sudah dihapus atau alamatnya berubah.
            </p>
            <Link href="/" className="btn btn-primary mt-8">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Kembali ke beranda
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="sticky top-0 z-50">
        <Header />
        <Navbar />
      </div>

      <main className="bg-white animate-fadeInUp">
        <div className="hair-b">
          <div className="w-full px-4 py-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <li>
                  <Link href="/" className="meta transition-colors hover:text-[#2d3e6e]">
                    Beranda
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <span className="meta" aria-hidden="true">
                    /
                  </span>
                  <Link href="/berita" className="meta transition-colors hover:text-[#2d3e6e]">
                    Berita
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <span className="meta" aria-hidden="true">
                    /
                  </span>
                  <span className="meta meta-strong">Artikel</span>
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <div className="w-full px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px]">
            <article className="sheet">
              {currentNews.image && (
                <div className="aspect-[16/9] overflow-hidden bg-[#f8fafc]">
                  <img
                    src={currentNews.image}
                    alt={currentNews.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8 lg:p-10">
                <p className="meta flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    {currentNews.date}
                  </span>
                  {currentNews.location ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        {currentNews.location}
                      </span>
                    </>
                  ) : null}
                </p>

                <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#2d3e6e] sm:text-4xl">
                  {currentNews.title}
                </h1>

                {currentNews.excerpt && (
                  <p className="mt-4 border-l-2 border-[#fbc02d] pl-4 text-lg leading-relaxed text-[#4b5563]">
                    {excerptOf(currentNews)}
                  </p>
                )}

                <div className="rich-text-editor mt-8 max-w-none">
                  {currentNews.contentBlocks && currentNews.contentBlocks.length > 0 ? (
                    <div className="space-y-6">
                      {currentNews.contentBlocks.map((block, index) => (
                        <div key={block.id || index}>
                          {block.type === 'text' ? (
                            <div dangerouslySetInnerHTML={{ __html: block.content }} />
                          ) : (
                            block.content &&
                            block.content.trim() !== '' && (
                              <figure className="my-6">
                                <img
                                  src={block.content}
                                  alt={block.caption || `${currentNews.title} - gambar ${index + 1}`}
                                  className="w-full object-cover"
                                />
                                {block.caption && (
                                  <figcaption className="meta mt-2 text-center">
                                    {block.caption}
                                  </figcaption>
                                )}
                              </figure>
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      {(currentNews.content || '').split('\n\n').map((paragraph, index) => (
                        <p key={index}>
                          {renderTextWithBoldLocation(paragraph, index === 0)}
                        </p>
                      ))}

                      {currentNews.images && currentNews.images.length > 0 && (
                        <div className="mt-8 space-y-6">
                          {currentNews.images.map((image, index) => (
                            <img
                              key={index}
                              src={image}
                              alt={`${currentNews.title} - gambar ${index + 1}`}
                              className="w-full object-cover"
                            />
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div className="hair-t mt-10 pt-6">
                  <Link
                    href="/berita"
                    className="inline-flex min-h-9 items-center gap-2 text-lg font-medium text-[#2d3e6e] transition-colors hover:text-[#fbc02d]"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    Semua berita
                  </Link>
                </div>
              </div>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="sheet p-5">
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
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Kata kunci"
                    className="field pl-9"
                  />
                </div>

                {searchQuery.trim() && (
                  <ul className="divide-hair hair-t mt-4">
                    {searchResults.length > 0 ? (
                      searchResults.slice(0, 5).map((news) => (
                        <li key={news.id}>
                          <Link
                            href={`/berita/${news.id}`}
                            className="block min-h-10 py-3 transition-colors hover:text-[#2d3e6e]"
                          >
                            <span className="line-clamp-2 text-lg font-medium text-[#2d3e6e]">
                              {news.title}
                            </span>
                            <span className="meta mt-1 block">
                              {news.date}
                              {news.location ? ` · ${news.location}` : ''}
                            </span>
                          </Link>
                        </li>
                      ))
                    ) : (
                      <li className="py-3 text-lg text-[#6b7280]">Tidak ada berita yang cocok.</li>
                    )}
                  </ul>
                )}
              </div>

              <div className="sheet p-5">
                <h2 className="text-lg font-semibold text-[#2d3e6e]">Berita lainnya</h2>
                <div className="mt-4 space-y-4">
                  {otherNews.map((news) => (
                    <Link
                      key={news.id}
                      href={`/berita/${news.id}`}
                      className="group flex gap-3"
                    >
                      <div className="h-16 w-20 flex-shrink-0 overflow-hidden bg-[#f8fafc]">
                        {news.image ? (
                          <img src={news.image} alt="" className="h-full w-full object-cover" />
                        ) : null}
                      </div>
                      <div className="min-w-0">
                        <h3 className="line-clamp-2 text-lg font-medium leading-snug text-[#2d3e6e] transition-colors group-hover:text-[#fbc02d]">
                          {news.title}
                        </h3>
                        <p className="meta mt-1">
                          {news.date}
                          {news.location ? ` · ${news.location}` : ''}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="sheet p-5">
                <h2 className="text-lg font-semibold text-[#2d3e6e]">Menu informasi</h2>
                <ul className="divide-hair mt-2">
                  {menuInformasi.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex min-h-10 items-center justify-between gap-3 py-3 text-lg text-[#4b5563] transition-colors hover:text-[#2d3e6e]"
                      >
                        {item.label}
                        <ArrowRight className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Berita;
