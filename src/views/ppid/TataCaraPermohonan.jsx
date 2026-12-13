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
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Tentang permohonan informasi</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
          Setiap warga negara berhak memperoleh informasi publik sesuai ketentuan peraturan
          perundang-undangan. Berikut alur pengajuan permohonan informasi publik pada layanan PPID
          DPUPR.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Alur pengajuan</h2>
        <ol className="mt-5 space-y-6">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#f8fafc] text-sm font-semibold tabular-nums text-[#2d3e6e]">
                {index + 1}
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#2d3e6e]">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#4b5563]">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Standar waktu pelayanan</h2>
        <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200 text-sm leading-relaxed text-[#4b5563]">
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
        <section className="border border-slate-200 bg-[#f8fafc] p-5">
          <h2 className="text-base font-semibold text-[#2d3e6e]">Hak pemohon</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4b5563]">
            <li>Mendapatkan informasi sesuai ketentuan.</li>
            <li>Menerima tanggapan atas permohonan.</li>
            <li>Mengajukan keberatan dan sengketa informasi sesuai prosedur.</li>
          </ul>
        </section>

        <section className="border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-[#2d3e6e]">Informasi dikecualikan</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4b5563]">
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
