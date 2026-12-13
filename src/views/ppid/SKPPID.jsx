const points = [
  'Menetapkan struktur organisasi PPID.',
  'Menetapkan tugas dan tanggung jawab petugas layanan.',
  'Menjadi acuan pelaksanaan keterbukaan informasi publik.',
];

const SKPPID = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Informasi umum</h2>
        <p className="mt-2 text-lg leading-relaxed text-[#4b5563]">
          Dokumen SK PPID menjadi dasar hukum pembentukan dan pelaksanaan layanan informasi publik
          di lingkungan DPUPR Kabupaten Penajam Paser Utara.
        </p>
      </section>

      <ul className="divide-y divide-slate-200 border-y border-slate-200">
        {points.map((point) => (
          <li key={point} className="py-3 text-lg leading-relaxed text-[#4b5563]">
            {point}
          </li>
        ))}
      </ul>

      <p className="text-lg leading-relaxed text-[#4b5563]">
        Salinan dokumen dapat diminta melalui petugas layanan informasi publik.
      </p>
    </div>
  );
};

export default SKPPID;
