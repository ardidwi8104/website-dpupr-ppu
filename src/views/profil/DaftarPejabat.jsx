const DaftarPejabat = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Daftar pejabat DPUPR PPU</h2>
        <p className="mt-2 text-lg leading-relaxed text-[#4b5563]">
          Halaman ini memuat informasi struktur pejabat pada lingkungan DPUPR PPU sebagai bentuk
          keterbukaan informasi publik dan kemudahan koordinasi layanan kepada masyarakat.
        </p>
      </section>

      <aside className="border-l-2 border-[#fbc02d] bg-[#f8fafc] px-5 py-4">
        <p className="text-lg leading-relaxed text-[#4b5563]">
          Data pejabat dapat diperbarui secara berkala sesuai ketentuan organisasi dan keputusan
          kepegawaian yang berlaku. Untuk kebutuhan informasi resmi terkait nama jabatan atau
          penanggung jawab bidang, masyarakat dapat menghubungi sekretariat DPUPR PPU melalui kanal
          layanan yang tersedia.
        </p>
      </aside>

      <p className="text-lg leading-relaxed text-[#6b7280]">
        Catatan: daftar rinci pejabat dapat ditampilkan berdasarkan pembaruan internal organisasi.
      </p>
    </div>
  );
};

export default DaftarPejabat;
