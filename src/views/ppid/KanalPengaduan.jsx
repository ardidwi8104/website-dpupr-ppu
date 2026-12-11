import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const channels = [
  {
    title: 'Portal pengaduan online',
    body: 'Sampaikan pengaduan melalui formulir daring yang tersedia di situs pemerintah daerah.',
  },
  {
    title: 'Email resmi',
    body: 'Kirim uraian pengaduan beserta bukti pendukung ke puprpenajamkab@gmail.com.',
  },
  {
    title: 'Telepon atau WhatsApp petugas',
    body: 'Hubungi petugas layanan pada jam kerja untuk pengaduan yang membutuhkan tanggapan cepat.',
  },
  {
    title: 'Datang langsung ke kantor',
    body: 'Layanan pengaduan tersedia di meja informasi kantor DPUPR PPU pada hari kerja.',
  },
];

const KanalPengaduan = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-ink">Kanal pengaduan resmi</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Masyarakat dapat menyampaikan pengaduan layanan publik melalui kanal berikut.
        </p>
      </section>

      <ul className="divide-y divide-line border-y border-line">
        {channels.map((channel) => (
          <li key={channel.title} className="py-4">
            <h3 className="text-sm font-semibold text-ink">{channel.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{channel.body}</p>
          </li>
        ))}
      </ul>

      <Link
        href="/layanan-publik/tracking-pengaduan"
        className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-paper"
      >
        Lacak status pengaduan
        <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </Link>
    </div>
  );
};

export default KanalPengaduan;
