import { Plus_Jakarta_Sans } from 'next/font/google';
import '../index.css';
import AppShell from '@/components/AppShell';
import Providers from '@/components/Providers';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  title: {
    default: 'DPUPR PPU — Dinas Pekerjaan Umum dan Penataan Ruang',
    template: '%s | DPUPR PPU',
  },
  description:
    'Website resmi Dinas Pekerjaan Umum dan Penataan Ruang Kabupaten Penajam Paser Utara. Informasi layanan publik, PPID, berita, dan profil dinas.',
  icons: {
    icon: '/logo/logo PU.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" id="top" data-scroll-behavior="smooth" className={plusJakarta.variable}>
      <body suppressHydrationWarning>
        <AppShell>
          <Providers>{children}</Providers>
        </AppShell>
      </body>
    </html>
  );
}