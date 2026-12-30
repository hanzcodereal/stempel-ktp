import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const caprasimo = localFont({
  src: './fonts/Caprasimo-Regular.ttf',
  variable: '--font-caprasimo',
  weight: '400',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#A8643A',
  width: 'device-width',
  initialScale: 1,
};

const SITE_DESCRIPTION =
  'Stempel KTP memberi watermark diagonal pada foto KTP secara lokal di browser. Tambahkan keperluan, penerima, dan tanggal tanpa mengirim foto ke server.';

export const metadata: Metadata = {
  title: {
    default: 'Stempel KTP — Watermark KTP Lokal di Browser',
    template: '%s · Stempel KTP',
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: 'Stempel KTP — Watermark KTP Lokal di Browser',
    description: SITE_DESCRIPTION,
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stempel KTP — Watermark KTP Lokal di Browser',
    description: SITE_DESCRIPTION,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Stempel KTP',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${caprasimo.variable}`}
    >
      <body
        className="font-sans antialiased bg-[#F6EFE6] text-[#2B1D14] min-h-screen"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
