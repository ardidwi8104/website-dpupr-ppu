const steps = [
  {
    title: 'Isi formulir permohonan',
    body: 'Pemohon mengisi data identitas dan informasi yang diminta secara lengkap.',
  },
  {
    title: 'Verifikasi dokumen',
    body: 'Petugas memeriksa kelengkapan persyaratan permohonan.',
  },
  {
    title: 'Proses permohonan',
    body: 'PPID memproses permohonan sesuai standar waktu layanan.',
  },
  {
    title: 'Penyampaian informasi',
    body: 'Informasi diberikan kepada pemohon sesuai hasil verifikasi dan klasifikasi informasi.',
  },
];

const TataCaraPermohonan = () => {
  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-lg font-semibold text-ink">Tentang permohonan informasi</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Setiap warga negara berhak memperoleh informasi publik sesuai ketentuan peraturan
          perundang-undangan. Berikut alur pengajuan permohonan informasi publik pada layanan PPID
          DPUPR.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-ink">Alur pengajuan</h2>
        <ol className="mt-5 space-y-6">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-line bg-paper text-sm font-semibold tabular-nums text-ink">
                {index + 1}
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-ink">Standar waktu pelayanan</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line text-sm leading-relaxed text-ink-soft">
          <li className="py-3">
            Permohonan diproses maksimal 10 hari kerja sejak dinyatakan lengkap.
          </li>
          <li className="py-3">
            Dapat diperpanjang maksimal 7 hari kerja dengan pemberitahuan tertulis.
          </li>
          <li className="py-3">
            Pemohon dapat mengajukan keberatan apabila tidak puas terhadap layanan.
          </li>
        </ul>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="border border-line bg-paper p-5">
          <h2 className="text-base font-semibold text-ink">Hak pemohon</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
            <li>Mendapatkan informasi sesuai ketentuan.</li>
            <li>Menerima tanggapan atas permohonan.</li>
            <li>Mengajukan keberatan dan sengketa informasi sesuai prosedur.</li>
          </ul>
        </section>

        <section className="border border-line bg-white p-5">
          <h2 className="text-base font-semibold text-ink">Informasi dikecualikan</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
            <li>Informasi yang mengganggu penegakan hukum.</li>
            <li>Informasi yang membahayakan keamanan negara.</li>
            <li>Informasi yang dilindungi ketentuan kerahasiaan lainnya.</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default TataCaraPermohonan;
