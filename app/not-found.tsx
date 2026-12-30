import Link from 'next/link';
import { PageShell } from '@/components/PageShell';

export default function NotFound() {
  return (
    <PageShell>
      <section className="min-h-[55vh] flex flex-col items-start justify-center gap-6">
        <p className="font-display text-7xl sm:text-8xl leading-none text-[#A8643A] tabular-nums">404</p>
        <div className="space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl text-[#2B1D14]">Halaman tidak ditemukan</h1>
          <p className="max-w-lg text-base leading-relaxed text-[#5C4A3D]">
            Alamat yang Anda buka tidak tersedia atau sudah dipindahkan. Kembali ke aplikasi untuk membuat watermark KTP.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#A8643A] hover:bg-[#8A4F2A] text-white text-sm font-semibold transition-colors"
          >
            Kembali ke beranda
          </Link>
          <Link
            href="/developer"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border border-[#D2BCA1] bg-[#FBF6EF] hover:bg-[#F1E3D3] text-[#2B1D14] text-sm font-semibold transition-colors"
          >
            Hubungi developer
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
