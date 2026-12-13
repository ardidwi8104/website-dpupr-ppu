'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { listPages } from '@/lib/services/pagesService';

// Import PPID JSX Components
import VisiMisiPPID from '@/views/ppid/VisiMisiPPID';
import MaklumatPelayanan from '@/views/ppid/MaklumatPelayanan';
import SOPPelayanan from '@/views/ppid/SOPPelayanan';
import FormulirPermohonan from '@/views/ppid/FormulirPermohonan';
import TataCaraPermohonan from '@/views/ppid/TataCaraPermohonan';
import TataCaraKeberatan from '@/views/ppid/TataCaraKeberatan';
import TataCaraSengketa from '@/views/ppid/TataCaraSengketa';
import JamLayanan from '@/views/ppid/JamLayanan';
import SKPPID from '@/views/ppid/SKPPID';
import KanalPengaduan from '@/views/ppid/KanalPengaduan';

// Import Profil DPUPR JSX Components
import VisiMisiPUPR from '@/views/profil/VisiMisiPUPR';
import LandasanHukum from '@/views/profil/LandasanHukum';
import Tupoksi from '@/views/profil/Tupoksi';
import DaftarPejabat from '@/views/profil/DaftarPejabat';
import RiwayatKepalaDinas from '@/views/profil/RiwayatKepalaDinas';

const validPPIDSlugs = [
  'visi-misi-ppid',
  'maklumat-pelayanan',
  'sop-pelayanan',
  'formulir-permohonan',
  'tata-cara-permohonan',
  'tata-cara-keberatan',
  'tata-cara-sengketa',
  'jam-layanan',
  'sk-ppid',
  'kanal-pengaduan',
];

const validProfilSlugs = [
  'visi-misi-pupr',
  'landasan-hukum',
  'tupoksi',
  'daftar-pejabat',
  'riwayat-kepala-dinas',
];

const ppidTitles = {
  'visi-misi-ppid': 'Visi dan Misi PPID',
  'maklumat-pelayanan': 'Maklumat Pelayanan Informasi Publik',
  'sop-pelayanan': 'SOP Pelayanan Publik',
  'formulir-permohonan': 'Formulir Permohonan Informasi Publik',
  'tata-cara-permohonan': 'Tata Cara Permohonan Informasi Publik',
  'tata-cara-keberatan': 'Tata Cara Pengajuan Keberatan Informasi Publik',
  'tata-cara-sengketa': 'Tata Cara Pengajuan Sengketa Informasi Publik',
  'jam-layanan': 'Jam Layanan Informasi Publik',
  'sk-ppid': 'SK PPID',
  'kanal-pengaduan': 'Kanal Pengaduan Masyarakat',
};

const profilTitles = {
  'visi-misi-pupr': 'Visi dan Misi PUPR',
  'landasan-hukum': 'Landasan Hukum',
  'tupoksi': 'Tupoksi',
  'daftar-pejabat': 'Daftar Pejabat di DPUPR PPU',
  'riwayat-kepala-dinas': 'Riwayat Kepala Dinas',
};

const categoryLabels = {
  ppid: 'PPID',
  profil: 'Profil',
  kegiatan: 'Bidang & UPT',
};

const EmptyContent = () => (
  <div className="hair mt-8 bg-white px-6 py-12 text-center">
    <p className="text-sm font-medium text-[#2D3E6E]">
      Konten sedang dalam proses pengembangan.
    </p>
  </div>
);

const DynamicPage = function DynamicPage() {
  const { slug } = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const category = pathname.split('/')[1];

  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    listPages()
      .then((rows) => {
        if (active) setPages(Array.isArray(rows) ? rows : []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
  }, []);

  const pageData = useMemo(() => {
    if (category === 'ppid') {
      if (validPPIDSlugs.includes(slug)) {
        return {
          slug,
          category,
          isPublished: true,
          name: ppidTitles[slug] || slug,
          title: ppidTitles[slug] || slug,
          description: 'PPID Dinas PUPR Kabupaten Penajam Paser Utara',
        };
      }
      return null;
    }
    if (category === 'profil') {
      if (validProfilSlugs.includes(slug)) {
        return {
          slug,
          category,
          isPublished: true,
          name: profilTitles[slug] || slug,
          title: profilTitles[slug] || slug,
          description: 'Profil Dinas PUPR Kabupaten Penajam Paser Utara',
        };
      }
      return null;
    }
    return pages.find((page) => page.slug === slug && page.category === category);
  }, [pages, slug, category]);

  useEffect(() => {
    if (loading) return;
    if (!pageData || !pageData.isPublished) {
      router.replace('/');
    }
  }, [pageData, loading, router]);

    if (loading) {
    return (
      <>
        <div className="sticky top-0 z-50">
          <Header />
          <Navbar />
        </div>
        <main className="bg-white animate-fadeInUp flex min-h-[60vh] items-center justify-center px-4 py-16">
          <p className="text-sm font-medium text-[#2d3e6e]">Memuat halaman…</p>
        </main>
        <Footer />
      </>
    );
  }

  if (!pageData || !pageData.isPublished) {
    return (
      <>
        <div className="sticky top-0 z-50">
          <Header />
          <Navbar />
        </div>
        <main className="bg-white animate-fadeInUp flex min-h-[60vh] items-center justify-center px-4 py-16">
          <div className="max-w-md text-center">
            <p className="meta">Halaman</p>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#2d3e6e]">
              Halaman tidak tersedia
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
              Halaman yang Anda cari belum dipublikasikan.
            </p>
            <Link
              href="/"
              className="btn btn-primary mt-6"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Kembali ke beranda
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const renderContentBlocks = function renderContentBlocks() {
    if (category === 'ppid') {
      switch (slug) {
        case 'visi-misi-ppid':
          return <VisiMisiPPID />;
        case 'maklumat-pelayanan':
          return <MaklumatPelayanan />;
        case 'sop-pelayanan':
          return <SOPPelayanan />;
        case 'formulir-permohonan':
          return <FormulirPermohonan />;
        case 'tata-cara-permohonan':
          return <TataCaraPermohonan />;
        case 'tata-cara-keberatan':
          return <TataCaraKeberatan />;
        case 'tata-cara-sengketa':
          return <TataCaraSengketa />;
        case 'jam-layanan':
          return <JamLayanan />;
        case 'sk-ppid':
          return <SKPPID />;
        case 'kanal-pengaduan':
          return <KanalPengaduan />;
        default:
          return <EmptyContent />;
      }
    }

    if (category === 'profil') {
      switch (slug) {
        case 'visi-misi-pupr':
          return <VisiMisiPUPR />;
        case 'landasan-hukum':
          return <LandasanHukum />;
        case 'tupoksi':
          return <Tupoksi />;
        case 'daftar-pejabat':
          return <DaftarPejabat />;
        case 'riwayat-kepala-dinas':
          return <RiwayatKepalaDinas />;
        default:
          return <EmptyContent />;
      }
    }

    if (pageData.contentBlocks && pageData.contentBlocks.length > 0) {
      return pageData.contentBlocks.map((block, index) => {
        if (block.type === 'text') {
          return (
            <div
              key={block.id || index}
              className="rich-text-editor mb-6"
              dangerouslySetInnerHTML={{ __html: block.content }}
            />
          );
        }
        if (block.type === 'image') {
          if (!block.content || block.content.trim() === '') {
            return null;
          }
          return (
            <figure key={block.id || index} className="mb-8">
              <img
                src={block.content}
                alt={block.caption || `Konten ${index + 1}`}
                className="h-auto max-h-[600px] w-full rounded-lg object-cover"
              />
              {block.caption && (
                <figcaption className="meta mt-3 text-center">
                  {block.caption}
                </figcaption>
              )}
            </figure>
          );
        }
        return null;
      });
    }

    return <EmptyContent />;
  };

  return (
    <>
      <div className="sticky top-0 z-50">
        <Header />
        <Navbar />
      </div>

      <main className="bg-white animate-fadeInUp">
        <PageHeader
          section={categoryLabels[category] || 'Informasi'}
          title={pageData.title || pageData.name}
          description={pageData.description}
          breadcrumb={[
            { label: categoryLabels[category] || 'Informasi' },
          ]}
        />

        <section className="py-12 sm:py-16">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div>{renderContentBlocks()}</div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default DynamicPage;
