const schedule = [
  { day: 'Senin – Kamis', time: '08.00 – 16.00' },
  { day: 'Jumat', time: '08.00 – 15.00' },
  { day: 'Sabtu, Minggu, dan hari libur nasional', time: 'Tutup' },
];

const notes = [
  'Layanan PPID tersedia pada jam kerja yang telah ditentukan.',
  'Untuk pelayanan di luar jam kerja, hubungi email atau portal PPID online.',
  'Bawa dokumen identitas yang diperlukan saat mengunjungi layanan PPID.',
];

const JamLayanan = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Jadwal pelayanan PPID</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
          Layanan informasi publik dibuka pada hari kerja di kantor DPUPR Kabupaten Penajam Paser
          Utara.
        </p>
      </section>

      <dl className="divide-y divide-slate-200 border-y border-slate-200">
        {schedule.map((item) => (
          <div key={item.day} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
            <dt className="text-sm font-medium text-[#2d3e6e]">{item.day}</dt>
            <dd className="text-sm font-semibold tabular-nums text-[#4b5563]">{item.time}</dd>
          </div>
        ))}
      </dl>

      <aside className="border-l-2 border-[#fbc02d] bg-[#f8fafc] px-5 py-4">
        <h2 className="text-sm font-semibold text-[#2d3e6e]">Catatan layanan</h2>
        <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#4b5563]">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </aside>
    </div>
  );
};

export default JamLayanan;
