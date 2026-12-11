const points = [
  'Menetapkan struktur organisasi PPID.',
  'Menetapkan tugas dan tanggung jawab petugas layanan.',
  'Menjadi acuan pelaksanaan keterbukaan informasi publik.',
];

const SKPPID = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-ink">Informasi umum</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Dokumen SK PPID menjadi dasar hukum pembentukan dan pelaksanaan layanan informasi publik
          di lingkungan DPUPR Kabupaten Penajam Paser Utara.
        </p>
      </section>

      <ul className="divide-y divide-line border-y border-line">
        {points.map((point) => (
          <li key={point} className="py-3 text-sm leading-relaxed text-ink-soft">
            {point}
          </li>
        ))}
      </ul>

      <p className="text-sm leading-relaxed text-ink-soft">
        Salinan dokumen dapat diminta melalui petugas layanan informasi publik.
      </p>
    </div>
  );
};

export default SKPPID;
