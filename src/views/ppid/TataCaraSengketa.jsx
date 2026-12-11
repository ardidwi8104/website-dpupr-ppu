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
        <h2 className="text-lg font-semibold text-ink">Tata cara sengketa informasi</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Sengketa informasi dapat diajukan apabila pemohon tidak puas atas hasil keberatan yang
          diproses PPID.
        </p>
      </section>

      <ol className="divide-y divide-line border-y border-line">
        {steps.map((step, index) => (
          <li key={step} className="flex items-start gap-4 py-4">
            <span className="w-7 flex-shrink-0 pt-0.5 text-sm font-semibold tabular-nums c-accent">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="text-sm leading-relaxed text-ink-soft">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default TataCaraSengketa;
