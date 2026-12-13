const commitments = [
  'Memberikan informasi publik sesuai dengan peraturan yang berlaku (UU No. 14 Tahun 2008).',
  'Menyediakan informasi publik yang akurat, benar, dan tidak menyesatkan.',
  'Memberikan layanan informasi dengan memanfaatkan teknologi informasi yang mudah diakses masyarakat.',
  'Tidak melakukan pungutan yang tidak sah dalam memberikan layanan informasi publik.',
];

const MaklumatPelayanan = () => {
  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Maklumat pelayanan informasi publik</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
          Mewujudkan tata kelola pemerintahan yang transparan dan akuntabel, Dinas Pekerjaan Umum
          dan Penataan Ruang Kabupaten Penajam Paser Utara berupaya memberikan pelayanan informasi
          dengan sebaik-baiknya dan berkomitmen untuk:
        </p>
      </section>

      <ol className="divide-y divide-slate-200 border-y border-slate-200">
        {commitments.map((item, index) => (
          <li key={item} className="flex items-start gap-4 py-4">
            <span className="w-7 flex-shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-[#fbc02d]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="text-sm leading-relaxed text-[#4b5563]">{item}</p>
          </li>
        ))}
      </ol>

      <div className="flex justify-end">
        <div className="text-sm leading-relaxed text-[#4b5563]">
          <p>Penajam, 23 Juli 2025</p>
          <p>Plt. Kepala Dinas</p>
          <p className="mt-16 font-semibold text-[#2d3e6e] underline">
            Muhajir, S.E., S.Kom., M.E., M.Ling.
          </p>
          <p>NIP. 198301052009041001</p>
        </div>
      </div>
    </div>
  );
};

export default MaklumatPelayanan;
