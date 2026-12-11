const missions = [
  'Meningkatkan kualitas infrastruktur dasar yang aman, layak, dan berdaya guna bagi masyarakat.',
  'Mewujudkan tata kelola layanan publik yang responsif, transparan, dan akuntabel.',
  'Memperkuat perencanaan dan pengendalian pemanfaatan ruang yang tertib dan berwawasan lingkungan.',
  'Mendorong kolaborasi dengan masyarakat serta pemangku kepentingan dalam pembangunan berkelanjutan.',
];

const VisiMisiPUPR = () => {
  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-lg font-semibold text-ink">Visi DPUPR PPU</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Terwujudnya infrastruktur pekerjaan umum dan penataan ruang yang andal, merata, dan
          berkelanjutan untuk mendukung peningkatan kualitas hidup masyarakat Kabupaten Penajam
          Paser Utara.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-ink">Misi DPUPR PPU</h2>
        <ol className="mt-4 divide-y divide-line border-y border-line">
          {missions.map((mission, index) => (
            <li key={mission} className="flex items-start gap-4 py-4">
              <span className="w-7 flex-shrink-0 pt-0.5 text-sm font-semibold tabular-nums c-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-sm leading-relaxed text-ink-soft">{mission}</p>
            </li>
          ))}
        </ol>
      </section>

      <aside className="border-l-2 border-gold bg-paper px-5 py-4">
        <h2 className="text-sm font-semibold text-ink">Komitmen pelayanan</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Seluruh visi dan misi tersebut diterjemahkan ke dalam program kerja yang terukur agar
          manfaat pembangunan dapat dirasakan secara nyata oleh masyarakat, baik di kawasan
          perkotaan maupun perdesaan.
        </p>
      </aside>
    </div>
  );
};

export default VisiMisiPUPR;
