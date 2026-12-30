import type { Metadata } from 'next';
import Image from 'next/image';
import { Coffee, Mail, Send } from 'lucide-react';
import { PageShell } from '@/components/PageShell';

export const metadata: Metadata = {
  title: 'Developer',
  description: 'Profil developer Stempel KTP, Hanz Dev Official, serta kontak dan cara mendukung pengembangan.',
};

const CONTACTS = [
  {
    label: 'Telegram',
    value: 't.me/hanzdevoffc',
    href: 'https://t.me/hanzdevoffc',
    icon: Send,
  },
  {
    label: 'Email',
    value: 'hanzzcodee@gmail.com',
    href: 'mailto:hanzzcodee@gmail.com',
    icon: Mail,
  },
];

export default function DeveloperPage() {
  return (
    <PageShell>
      <div className="space-y-10 sm:space-y-12">
        <section className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
          <Image
            src="/images/developer.jpg"
            alt="Foto profil Hanz Dev Official"
            width={736}
            height={736}
            className="w-32 h-32 sm:w-44 sm:h-44 rounded-3xl object-cover border border-[#E6D8C6] shrink-0"
            priority
          />
          <div className="space-y-3 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A8643A]">Developer</p>
            <h1 className="font-display text-4xl sm:text-5xl leading-[1.05] text-[#2B1D14] break-words">
              Hanz Dev Official
            </h1>
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#5C4A3D]">
              Pembuat Stempel KTP. Kirim masukan, laporkan kendala, atau ajak diskusi lewat kanal di bawah.
            </p>
          </div>
        </section>

        <section aria-label="Kontak" className="grid gap-3 sm:grid-cols-2">
          {CONTACTS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-[#E6D8C6] bg-[#FBF6EF] hover:bg-[#F1E3D3] p-4 transition-colors min-w-0"
              >
                <span className="w-11 h-11 rounded-xl bg-[#A8643A] text-white flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden={true} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-[#8C7B6B]">{item.label}</span>
                  <span className="block truncate text-sm font-semibold text-[#2B1D14]">{item.value}</span>
                </span>
              </a>
            );
          })}
        </section>

        <section aria-label="Dukungan" className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E6D8C6] bg-[#FBF6EF] p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-[#2B1D14]">Scan QR untuk dukung</h2>
            <Image
              src="/images/qr-dukung.jpg"
              alt="QR code dukungan untuk Hanz Dev Official di Saweria"
              width={1563}
              height={1556}
              className="w-full max-w-xs mx-auto h-auto rounded-2xl border border-[#E6D8C6] bg-white"
            />
            <p className="text-xs leading-relaxed text-[#8C7B6B] text-center">
              Buka kamera atau aplikasi pemindai QR, lalu arahkan ke kode di atas.
            </p>
          </div>

          <div className="rounded-3xl border border-[#E6D8C6] bg-[#FBF6EF] p-5 sm:p-6 space-y-4 flex flex-col">
            <h2 className="font-display text-xl sm:text-2xl text-[#2B1D14]">Dukung pengembangan</h2>
            <p className="text-sm leading-relaxed text-[#5C4A3D]">
              Stempel KTP gratis untuk dipakai. Jika terbantu, dukungan kecil lewat Saweria membantu developer terus merawat aplikasi ini.
            </p>
            <a
              href="https://saweria.co/hanzreally"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#A8643A] hover:bg-[#8A4F2A] text-white text-sm font-semibold transition-colors"
            >
              <Coffee className="w-4 h-4" aria-hidden={true} />
              Traktir kopi di Saweria
            </a>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
