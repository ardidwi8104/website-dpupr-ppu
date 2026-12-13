const reasons = [
  'Penolakan berdasarkan alasan pengecualian informasi publik.',
  'Tidak disediakannya informasi berkala.',
  'Tidak ditanggapinya permohonan informasi publik.',
  'Permintaan informasi publik ditanggapi tidak sebagaimana yang diminta.',
  'Tidak dikabulkannya permintaan informasi publik.',
  'Pengenaan biaya yang tidak wajar.',
  'Penyampaian informasi publik yang melebihi waktu yang diatur dalam peraturan Komisi Informasi Nomor 1 Tahun 2021.',
];

const steps = [
  {
    title: 'Pemohon menyampaikan permohonan informasi',
    body: 'Pemohon menyampaikan permohonan kepada PPID melalui portal PPID, e-mail, surat, atau datang langsung ke meja layanan. Pemohon mengisi formulir dan menyerahkan identitas diri atau badan kepada petugas informasi.',
  },
  {
    title: 'Petugas memproses permohonan',
    body: 'Petugas memproses informasi sesuai formulir permintaan yang telah ditandatangani oleh pemohon.',
  },
  {
    title: 'PPID memberikan jawaban',
    body: 'PPID memberikan jawaban untuk memenuhi permohonan informasi atau tidak memenuhi disertai alasan, dalam waktu 10 hari kerja dan dapat diperpanjang 7 hari kerja.',
  },
  {
    title: 'Penyelesaian sengketa',
    body: 'Jika pemohon keberatan atas jawaban PPID, penyelesaian sengketa informasi diajukan kepada Komisi Informasi.',
  },
];

const TataCaraKeberatan = () => {
  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-lg font-semibold text-[#2D3E6E]">Alasan pengajuan keberatan</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
          Pemohon informasi publik dapat mengajukan keberatan apabila menemui keadaan berikut.
        </p>

        <ol className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
          {reasons.map((reason, index) => (
            <li key={reason} className="flex items-start gap-4 py-4">
              <span className="w-7 flex-shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-[#fbc02d]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-sm leading-relaxed text-[#4b5563]">{reason}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[#2D3E6E]">Proses pengajuan keberatan</h2>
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

      <aside className="border-l-2 border-[#fbc02d] bg-[#f8fafc] px-5 py-4">
        <h2 className="text-sm font-semibold text-[#2d3e6e]">Informasi penting</h2>
        <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#4b5563]">
          <li>
            Keberatan dapat diajukan jika pemohon merasa tidak puas dengan jawaban atau layanan yang
            diberikan oleh PPID.
          </li>
          <li>Pengajuan keberatan harus disertai alasan yang jelas dan bukti pendukung.</li>
          <li>
            Proses penyelesaian keberatan dilakukan secara adil dan transparan sesuai peraturan yang
            berlaku.
          </li>
        </ul>
      </aside>
    </div>
  );
};

export default TataCaraKeberatan;
