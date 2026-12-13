const guidance = [
  'Isi identitas pemohon dengan lengkap.',
  'Jelaskan informasi yang diminta secara spesifik.',
  'Lampirkan dokumen pendukung jika diperlukan.',
  'Simpan bukti pengajuan untuk proses tracking.',
];

const FormulirPermohonan = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Petunjuk pengisian</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
          Isi formulir permohonan informasi secara lengkap dan benar untuk mempercepat proses
          layanan.
        </p>
      </section>

      <ol className="divide-y divide-slate-200 border-y border-slate-200">
        {guidance.map((item, index) => (
          <li key={item} className="flex items-start gap-4 py-4">
            <span className="w-7 flex-shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-[#fbc02d]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="text-sm leading-relaxed text-[#4b5563]">{item}</p>
          </li>
        ))}
      </ol>

      <p className="text-sm leading-relaxed text-[#4b5563]">
        Formulir dapat diminta langsung di meja layanan PPID atau melalui petugas informasi publik.
      </p>
    </div>
  );
};

export default FormulirPermohonan;
