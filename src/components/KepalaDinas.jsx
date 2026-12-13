const education = [
  'SDN 043 Pejala',
  'SMPN 2 Grimukti',
  'SMU I Waru',
  'S1 Manajemen',
  'S1 Sistem Informasi',
  'S2 Magister Ekonomi',
  'S2 Magister Lingkungan',
];

const career = [
  'Kasubbag Perencanaan dan Penyusunan Anggaran Perimbangan dan Transfer pada BPKAD 2016 – 2014',
  'Kasubbid Perencanaan dan Penyusunan Anggaran Perimbangan dan Transfer pada Badan Keuangan 2016 – 2018',
  'Kepala Bidang Anggaran pada Badan Keuangan 2018 – 2019',
  'Sekretaris dan Plt. Badan Keuangan dan Aset Daerah 2020 – 2023',
  'Kepala Badan Keuangan dan Aset Daerah 2023 – sekarang',
  'Plt. Kepala Dinas Pekerjaan Umum dan Penataan Ruang 2025 – sekarang',
];

const awards = [
  'Satyawacana Karya Satya 2022',
  'JMSI Award 2024 sebagai Tokoh Inovator Pengelolaan Transparansi Anggaran Daerah',
];

const hobbies = ['Badminton', 'Pickle ball', 'Jogging'];

const ListSection = ({ title, items }) => (
  <section className="border-t border-slate-200 pt-5">
    <h3 className="text-base font-semibold text-[#2d3e6e]">{title}</h3>
    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4b5563]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>
);

const KepalaDinas = () => {
  return (
    <section className="bg-slate-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-[#fbc02d]">Profil pejabat</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#2d3e6e] sm:text-3xl">
          Plt. Kepala Dinas
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-12">
          <div className="border border-slate-200 bg-white p-6">
            <img
              src="/kepala dinas.jpeg"
              alt="Plt. Kepala Dinas DPUPR PPU"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="mt-5">
              <p className="text-base font-semibold leading-snug text-[#2d3e6e]">
                Muhajir, S.E., S.Kom., M.E., M.Ling.
              </p>
              <dl className="mt-4 space-y-2 text-sm text-[#4b5563]">
                <div className="flex justify-between gap-3 border-t border-slate-200 pt-2">
                  <dt className="text-[#6b7280]">Lahir</dt>
                  <dd className="text-right">Balikpapan, 5 Januari 1983</dd>
                </div>
                <div className="flex justify-between gap-3 border-t border-slate-200 pt-2">
                  <dt className="text-[#6b7280]">NIP</dt>
                  <dd className="text-right tabular-nums">19830105 200904 1 001</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="space-y-6">
            <ListSection title="Pendidikan" items={education} />
            <ListSection title="Karir" items={career} />
            <ListSection title="Penghargaan" items={awards} />

            <section className="border-t border-slate-200 pt-5">
              <h3 className="text-base font-semibold text-[#2d3e6e]">Hobi</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">{hobbies.join(' · ')}</p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KepalaDinas;
