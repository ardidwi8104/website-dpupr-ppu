const laws = [
  'Undang-Undang tentang Pemerintahan Daerah sebagai dasar pembagian kewenangan urusan daerah.',
  'Undang-Undang tentang Jalan, Sumber Daya Air, Jasa Konstruksi, dan Penataan Ruang sesuai bidang teknis.',
  'Peraturan Pemerintah dan Peraturan Menteri terkait standar teknis pembangunan serta pemeliharaan infrastruktur.',
  'Peraturan Daerah dan Peraturan Bupati Kabupaten Penajam Paser Utara mengenai kelembagaan dan tugas perangkat daerah.',
];

const LandasanHukum = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Landasan hukum</h2>
        <p className="mt-2 text-lg leading-relaxed text-[#4b5563]">
          Pelaksanaan tugas dan layanan DPUPR PPU berpedoman pada peraturan perundang-undangan yang
          mengatur urusan pekerjaan umum, penataan ruang, pemerintahan daerah, dan pelayanan publik.
        </p>
      </section>

      <ul className="divide-y divide-slate-200 border-y border-slate-200">
        {laws.map((law) => (
          <li key={law} className="py-3 text-lg leading-relaxed text-[#4b5563]">
            {law}
          </li>
        ))}
      </ul>

      <p className="text-lg leading-relaxed text-[#4b5563]">
        Dengan berpedoman pada regulasi tersebut, DPUPR PPU berupaya memastikan setiap program dan
        layanan dilaksanakan secara tertib, tepat sasaran, serta dapat dipertanggungjawabkan kepada
        masyarakat.
      </p>
    </div>
  );
};

export default LandasanHukum;
