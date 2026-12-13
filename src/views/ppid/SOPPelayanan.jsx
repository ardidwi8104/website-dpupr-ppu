const stages = [
  {
    title: 'Penerimaan',
    body: 'Permohonan diterima dan diverifikasi kelengkapannya.',
  },
  {
    title: 'Proses',
    body: 'Permintaan diproses sesuai standar layanan informasi publik.',
  },
  {
    title: 'Penyampaian',
    body: 'Hasil layanan disampaikan kepada pemohon.',
  },
];

const SOPPelayanan = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">SOP pelayanan PPID</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
          Alur standar pelayanan informasi publik dari permohonan diterima hingga hasil layanan
          disampaikan.
        </p>
      </section>

      <ol className="divide-y divide-slate-200 border-y border-slate-200">
        {stages.map((stage, index) => (
          <li key={stage.title} className="flex items-start gap-4 py-4">
            <span className="w-7 flex-shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-[#fbc02d]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="text-sm font-semibold text-[#2d3e6e]">{stage.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4b5563]">{stage.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default SOPPelayanan;
