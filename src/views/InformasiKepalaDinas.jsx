import Navbar from '../components/Navbar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import KepalaDinas from '../components/KepalaDinas';

function InformasiKepalaDinas() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <div className="sticky top-0 z-50">
        <Header />
        <Navbar />
      </div>

      <main className="flex-grow animate-fadeInUp">
        <div className="border-b border-slate-200 bg-[#2d3e6e]">
          <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <p className="flex items-center gap-3 text-sm font-medium text-[#fbc02d]">
              <span className="h-px w-8 bg-[#fbc02d]" aria-hidden="true" />
              Profil
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Informasi Kepala Dinas
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
              Dinas Pekerjaan Umum dan Penataan Ruang Kabupaten Penajam Paser Utara
            </p>
          </div>
        </div>

        <KepalaDinas />
      </main>

      <Footer />
    </div>
  );
}

export default InformasiKepalaDinas;
