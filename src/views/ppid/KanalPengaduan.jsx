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
        <h2 className="text-lg font-semibold text-[#2d3e6e]">Kanal pengaduan resmi</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
          Masyarakat dapat menyampaikan pengaduan layanan publik melalui kanal berikut.
        </p>
      </section>

      <ul className="divide-y divide-slate-200 border-y border-slate-200">
        {channels.map((channel) => (
          <li key={channel.title} className="py-4">
            <h3 className="text-sm font-semibold text-[#2d3e6e]">{channel.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#4b5563]">{channel.body}</p>
          </li>
        ))}
      </ul>

      <Link
        href="/layanan-publik/tracking-pengaduan"
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#2d3e6e] transition-colors hover:border-[#2d3e6e]/30 hover:bg-[#f8fafc]"
      >
        Lacak status pengaduan
        <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </Link>
    </div>
  );
};

export default KanalPengaduan;
