const functions = [
  'Penyusunan kebijakan teknis dan perencanaan program pembangunan infrastruktur daerah.',
  'Pelaksanaan pembangunan, peningkatan, dan pemeliharaan sarana prasarana pekerjaan umum.',
  'Pengelolaan layanan tata ruang dan pengendalian pemanfaatan ruang wilayah.',
  'Pelaksanaan pembinaan teknis serta koordinasi lintas perangkat daerah dan pemangku kepentingan.',
  'Penyelenggaraan pelayanan publik yang efektif, terbuka, dan berorientasi pada kebutuhan masyarakat.',
];

const Tupoksi = () => {
  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Tugas pokok</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
          DPUPR PPU melaksanakan urusan pemerintahan daerah di bidang pekerjaan umum dan penataan
          ruang, yang meliputi perencanaan, pelaksanaan, pembinaan, pengawasan, serta pelayanan
          teknis kepada masyarakat.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Fungsi utama</h2>
        <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
          {functions.map((item, index) => (
            <li key={item} className="flex items-start gap-4 py-4">
              <span className="w-7 flex-shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-[#fbc02d]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-sm leading-relaxed text-[#4b5563]">{item}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="text-sm leading-relaxed text-[#4b5563]">
        Melalui tugas pokok dan fungsi tersebut, DPUPR PPU berkomitmen mendukung pembangunan daerah
        yang berkelanjutan serta meningkatkan kualitas pelayanan infrastruktur bagi seluruh warga.
      </p>
    </div>
  );
};

export default Tupoksi;
