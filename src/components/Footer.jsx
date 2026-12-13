import Link from 'next/link';
import { Clock3, Facebook, Instagram, Mail, MapPin, Youtube } from 'lucide-react';

const quickLinks = [
  { label: 'Profil dinas', href: '/profil/visi-misi-pupr' },
  { label: 'PPID', href: '/ppid/visi-misi-ppid' },
  { label: 'Layanan publik', href: '/layanan-publik/tata-cara' },
  { label: 'Berita', href: '/berita' },
  { label: 'Buku tamu', href: '/buku-tamu' },
];

const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
];

const Footer = () => {
  return (
    <footer className="bg-[#1e2b4d] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="rule-road w-full opacity-80" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <div className="inline-flex bg-white p-2.5">
              <img
                src="/logo/logo PUPR.png"
                alt="Logo DPUPR PPU"
                className="h-10 w-auto object-contain"
              />
            </div>
            <h2 className="mt-5 text-lg font-medium leading-snug">
              Dinas Pekerjaan Umum dan Penataan Ruang
            </h2>
            <p className="mt-1 text-sm text-white/65">Kabupaten Penajam Paser Utara</p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">
              Membangun infrastruktur dan menata ruang wilayah yang andal, merata, dan berkelanjutan
              untuk masyarakat Penajam Paser Utara.
            </p>
          </div>

          <div>
            <h3 className="meta text-white/45">Tautan</h3>
            <ul className="mt-4 space-y-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-8 items-center text-sm text-white/70 transition-colors hover:text-[#fbc02d]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="meta text-white/45">Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#fbc02d]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Jl. Provinsi KM 09, Kel. Nipah-nipah, Kec. Penajam, Kab. PPU</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#fbc02d]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <a
                  href="mailto:puprpenajamkab@gmail.com"
                  className="inline-flex min-h-6 items-center transition-colors hover:text-[#fbc02d]"
                >
                  puprpenajamkab@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock3
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#fbc02d]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  Senin–Kamis 08.00–16.00
                  <br />
                  Jumat 08.00–15.00
                </span>
              </li>
            </ul>

            <div className="mt-6 flex gap-2">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-white/15 text-white/70 transition-colors hover:border-[#fbc02d] hover:text-[#fbc02d]"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Dinas Pekerjaan Umum dan Penataan Ruang Kabupaten Penajam Paser Utara</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
