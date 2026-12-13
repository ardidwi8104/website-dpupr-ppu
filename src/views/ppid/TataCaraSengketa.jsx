const steps = [
  'Ajukan keberatan terlebih dahulu kepada atasan PPID.',
  'Jika belum selesai, ajukan sengketa ke Komisi Informasi.',
  'Ikuti proses mediasi atau ajudikasi sesuai ketentuan.',
  'Laksanakan putusan yang telah berkekuatan hukum.',
];

const TataCaraSengketa = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Tata cara sengketa informasi</h2>
        <p className="mt-2 text-lg leading-relaxed text-[#4b5563]">
          Sengketa informasi dapat diajukan apabila pemohon tidak puas atas hasil keberatan yang
          diproses PPID.
        </p>
      </section>

      <ol className="divide-y divide-slate-200 border-y border-slate-200">
        {steps.map((step, index) => (
          <li key={step} className="flex items-start gap-4 py-4">
            <span className="w-7 flex-shrink-0 pt-0.5 text-lg font-semibold tabular-nums text-[#fbc02d]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="text-lg leading-relaxed text-[#4b5563]">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default TataCaraSengketa;
