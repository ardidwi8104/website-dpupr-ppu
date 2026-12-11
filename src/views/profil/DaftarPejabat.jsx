const DaftarPejabat = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-ink">Daftar pejabat DPUPR PPU</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Halaman ini memuat informasi struktur pejabat pada lingkungan DPUPR PPU sebagai bentuk
          keterbukaan informasi publik dan kemudahan koordinasi layanan kepada masyarakat.
        </p>
      </section>

      <aside className="border-l-2 border-gold bg-paper px-5 py-4">
        <p className="text-sm leading-relaxed text-ink-soft">
          Data pejabat dapat diperbarui secara berkala sesuai ketentuan organisasi dan keputusan
          kepegawaian yang berlaku. Untuk kebutuhan informasi resmi terkait nama jabatan atau
          penanggung jawab bidang, masyarakat dapat menghubungi sekretariat DPUPR PPU melalui kanal
          layanan yang tersedia.
        </p>
      </aside>

      <p className="text-sm leading-relaxed text-ink-muted">
        Catatan: daftar rinci pejabat dapat ditampilkan berdasarkan pembaruan internal organisasi.
      </p>
    </div>
  );
};

export default DaftarPejabat;
