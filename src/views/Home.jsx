import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Newspaper, ClipboardList, Search as SearchIcon, BookOpen, MapPin, Users, FileText, Calendar } from 'lucide-react';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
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

const HERO_VIDEO = '/DINAS%20PEKERJAAN%20UMUM%20DAN%20PENATAAN%20RUANG%20%E2%80%93%20KABUPATEN%20PENAJAM%20PASER%20UTARA.mp4';

const layananCards = [
  {
    title: 'Tata Cara Layanan',
    desc: 'Panduan pengajuan layanan publik DPUPR.',
    href: '/layanan-publik/tata-cara',
    icon: BookOpen,
  },
  {
    title: 'Form Layanan Publik',
    desc: 'Sampaikan permohonan layanan secara online.',
    href: '/layanan-publik/form',
    icon: ClipboardList,
  },
  {
    title: 'Tracking Layanan',
    desc: 'Pantau status permohonan layanan Anda.',
    href: '/layanan-publik/tracking',
    icon: SearchIcon,
  },
];

const bagianDinas = [
  {
    title: 'Tugas Pokok dan Fungsi',
    desc: 'Tugas pokok, fungsi, dan struktur organisasi Dinas PUPR PPU.',
    href: '/profil/tupoksi',
    icon: FileText,
  },
  {
    title: 'Bidang & UPT',
    desc: 'Informasi bidang kerja dan Unit Pelaksana Teknis.',
    href: '/kegiatan/bagian-umum-sunram',
    icon: Users,
  },
  {
    title: 'Layanan Publik',
    desc: 'Panduan, formulir, dan pelacakan layanan publik.',
    href: '/layanan-publik/tata-cara',
    icon: MapPin,
  },
];

const Home = () => {
  const [newsData, setNewsData] = useState([]);

  useEffect(() => {
    let active = true;
    listNews()
      .then((rows) => {
        if (active) setNewsData(Array.isArray(rows) ? rows : []);
      })
      .catch(() => {
        if (active) setNewsData([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleNews = newsData.slice(0, 3);
  const leadNews = visibleNews[0];
  const otherNews = visibleNews.slice(1);

  return (
    <>
      <div className="sticky top-0 z-50">
        <Header />
        <Navbar />
      </div>

      <main className="animate-fadeInUp">
        {/* Hero: video di atas, konten di bawahnya */}
        <section className="relative overflow-hidden bg-[#1e2b4d]">
          <div className="relative z-10 w-full">
            <video
              className="w-full h-auto sm:h-[70vh] sm:object-cover pointer-events-none select-none"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            >
              <source src={HERO_VIDEO} type="video/mp4" />
            </video>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-[#1e2b4d] via-[#1e2b4d]/40 to-transparent pointer-events-none" />

          <div className="relative z-20 w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16 text-white">
            <div className="rule-road w-full opacity-80" aria-hidden="true" />
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="meta text-[#fbc02d]">Pemerintah Kabupaten Penajam Paser Utara</p>
                <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Dinas Pekerjaan Umum dan Penataan Ruang
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
                  Melayani pembangunan infrastruktur, penataan ruang, dan layanan publik
                  untuk masyarakat Penajam Paser Utara.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/layanan-publik/form" className="btn btn-gold">
                    Ajukan layanan
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <Link href="/profil/tupoksi" className="btn btn-on-dark">
                    Profil dinas
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="hair rounded-md bg-white/5 p-6 backdrop-blur-sm border border-white/10">
                <p className="meta text-[#fbc02d]">Layanan cepat</p>
                <ul className="mt-4 space-y-3">
                  {layananCards.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group flex items-start gap-3 rounded-md px-2 py-2 transition-colors hover:bg-white/5"
                        >
                          <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-[#fbc02d]/10 text-[#2d3e6e]">
                            <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-lg font-medium text-white">{item.title}</span>
                            <span className="mt-0.5 block text-lg leading-relaxed text-white/60">{item.desc}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Bagian-bagian DPUPR PPU */}
        <section className="bg-white">
          <div className="w-full px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
              <div>
                <p className="meta">Tentang kami</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#2d3e6e] sm:text-3xl">
                  Bagian-bagian DPUPR PPU
                </h2>
                <p className="mt-2 max-w-2xl text-lg leading-relaxed text-[#4b5563]">
                  Struktur organisasi, tugas fungsi, bidang kerja, dan layanan yang kami sediakan.
                </p>
              </div>
              <Link
                href="/profil/tupoksi"
                className="inline-flex min-h-10 items-center gap-2 text-lg font-medium text-[#2d3e6e] transition-colors hover:text-[#fbc02d]"
              >
                Lihat semua
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {bagianDinas.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.href} className="hair bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-colors">
                    <div className="h-12 w-12 rounded-lg bg-[#fbc02d]/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-[#fbc02d]" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#2d3e6e]">{item.title}</h3>
                    <p className="mt-2 text-lg leading-relaxed text-[#4b5563]">{item.desc}</p>
                    <Link
                      href={item.href}
                      className="mt-5 inline-flex items-center gap-1 text-lg font-medium text-[#fbc02d] hover:text-[#2d3e6e]"
                    >
                      Selengkapnya
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Layanan / Pengaduan CTA */}
        <section className="bg-[#1e2b4d] border-t border-white/10">
          <div className="w-full px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <p className="meta text-[#fbc02d]">Layanan dan pengaduan</p>
                <h2 className="mt-3 max-w-2xl text-[24px] font-medium leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                  Butuh layanan atau ingin menyampaikan pengaduan?
                </h2>
                <p className="mt-3 max-w-xl text-lg leading-relaxed text-white/70">
                  Mulai dari panduan pengisian, pelacakan status, hingga kanal pengaduan resmi.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link href="/layanan-publik/tracking" className="btn btn-gold">
                  Tracking layanan
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link href="/ppid/kanal-pengaduan" className="btn btn-on-dark">
                  Kanal pengaduan
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Berita */}
        <section className="bg-white">
          <div className="w-full px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="meta">Kabar terbaru</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#2d3e6e] sm:text-3xl">
                  Berita dinas
                </h2>
                <p className="mt-2 max-w-2xl text-lg leading-relaxed text-[#4b5563]">
                  Informasi kegiatan, program, dan layanan DPUPR Kabupaten Penajam Paser Utara.
                </p>
              </div>
              <Link
                href="/berita"
                className="inline-flex min-h-10 items-center gap-2 text-lg font-medium text-[#2d3e6e] transition-colors hover:text-[#fbc02d]"
              >
                Lihat semua berita
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            {visibleNews.length === 0 ? (
              <div className="hair mt-8 bg-[#f8fafc] px-6 py-16 text-center">
                <Newspaper className="mx-auto h-10 w-10 text-[#6b7280]" strokeWidth={1.25} aria-hidden="true" />
                <p className="mt-4 text-lg font-medium text-[#2d3e6e]">Belum ada berita yang dipublikasikan.</p>
                <p className="mt-1 text-lg text-[#4b5563]">Berita akan tampil di sini setelah diterbitkan.</p>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                {leadNews && (
                  <Link href={`/berita/${leadNews.id}`} className="group hair flex flex-col overflow-hidden bg-white">
                    <div className="aspect-[16/9] overflow-hidden bg-[#f8fafc]">
                      {leadNews.image ? (
                        <img src={leadNews.image} alt={leadNews.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]" />
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="meta flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                          {leadNews.date}
                        </span>
                        {leadNews.location ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                              {leadNews.location}
                            </span>
                          </>
                        ) : null}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold leading-snug text-[#2d3e6e] group-hover:text-[#fbc02d] transition-colors">
                        {leadNews.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-lg leading-relaxed text-[#4b5563]">{excerptOf(leadNews)}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-lg font-medium text-[#2d3e6e] transition-colors group-hover:text-[#fbc02d]">
                        Baca selengkapnya
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                )}

                <div className="flex flex-col gap-6">
                  {otherNews.map((news) => (
                    <Link key={news.id} href={`/berita/${news.id}`} className="group hair flex gap-4 overflow-hidden bg-white p-4">
                      <div className="h-28 w-36 flex-shrink-0 overflow-hidden bg-[#f8fafc]">
                        {news.image ? <img src={news.image} alt={news.title} className="h-full w-full object-cover" /> : null}
                      </div>
                      <div className="min-w-0 flex-1">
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
                        <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-[#2d3e6e] transition-colors group-hover:text-[#fbc02d]">
                          {news.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-lg leading-relaxed text-[#4b5563]">{excerptOf(news)}</p>
                      </div>
                    </Link>
                  ))}
                  {otherNews.length === 0 && leadNews && (
                    <div className="hair flex flex-1 items-center justify-center bg-[#f8fafc] p-6 text-center">
                      <p className="text-lg text-[#4b5563]">Berita lainnya akan tampil di sini.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;
