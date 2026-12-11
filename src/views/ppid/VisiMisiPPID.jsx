const missions = [
  'Menghimpun informasi publik dari seluruh Bidang dan UPT PU di lingkungan Dinas PUPR Kabupaten Penajam Paser Utara.',
  'Menata dan menyimpan informasi publik dari seluruh Bidang dan UPT PU di lingkungan Dinas PUPR Kabupaten Penajam Paser Utara.',
  'Melaksanakan konsultasi informasi publik kategori dikecualikan dari informasi yang terbuka untuk publik.',
  'Menyelesaikan sengketa informasi.',
];

const VisiMisiPPID = () => {
  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-lg font-semibold text-ink">Visi</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Terwujudnya penyelenggaraan pemerintahan yang baik, transparan, efektif dan efisien,
          akuntabel serta meningkatkan pengelolaan dan pelayanan informasi dan dokumentasi di
          Pemerintah Kabupaten untuk menghasilkan layanan informasi dan dokumentasi yang berkualitas.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-ink">Misi</h2>
        <ol className="mt-4 divide-y divide-line border-y border-line">
          {missions.map((mission, index) => (
            <li key={mission} className="flex items-start gap-4 py-4">
              <span className="w-7 flex-shrink-0 pt-0.5 text-sm font-semibold tabular-nums c-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-sm leading-relaxed text-ink-soft">{mission}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

export default VisiMisiPPID;
