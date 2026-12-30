import Link from 'next/link';
import { Camera, EyeOff, Stamp, Wand2 } from 'lucide-react';

const STEPS = [
  'Pilih foto KTP dari perangkat Anda.',
  'Isi keperluan, nama penerima, dan tanggal yang ingin ditampilkan.',
  'Atur warna, transparansi, ukuran, jarak, dan sudut watermark.',
  'Unduh hasilnya. Foto asli Anda tidak pernah meninggalkan perangkat.',
];

const CARDS = [
  {
    icon: Stamp,
    title: 'Apa gunanya?',
    body: 'Foto KTP sering diminta untuk berkas pendaftaran, lamaran, atau administrasi. Watermark bertuliskan keperluan dan penerima membuat foto itu sulit dipakai ulang untuk hal lain.',
  },
  {
    icon: EyeOff,
    title: 'Mengapa lokal?',
    body: 'Semua proses berjalan di browser. Tidak ada foto yang diunggah ke server, sehingga data identitas Anda tidak disimpan di pihak mana pun.',
  },
  {
    icon: Wand2,
    title: 'Tujuan dibuat',
    body: 'Stempel KTP dibuat agar watermark KTP bisa dibuat cepat, gratis, dan tanpa perlu memasang aplikasi pengolah gambar.',
  },
  {
    icon: Camera,
    title: 'Hal yang perlu diingat',
    body: 'Gunakan hanya untuk KTP milik Anda sendiri. Watermark membantu membatasi penggunaan, tetapi tidak menggantikan kebijakan keamanan dari pihak yang meminta fotokopi.',
  },
];

export function AboutSection() {
  return (
    <div className="space-y-12">
      <section className="space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A8643A]">Tentang aplikasi</p>
        <h1 className="font-display text-4xl sm:text-5xl leading-[1.05] text-[#2B1D14] text-balance">
          Watermark KTP yang privat, cepat, dan gratis.
        </h1>
        <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#5C4A3D]">
          Stempel KTP menambahkan watermark diagonal berisi keperluan, penerima, dan tanggal pada foto KTP. Semua pemrosesan terjadi di perangkat Anda.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#A8643A] hover:bg-[#8A4F2A] text-white text-sm font-semibold transition-colors"
          >
            Buka aplikasi
          </Link>
          <Link
            href="/developer"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border border-[#D2BCA1] bg-[#FBF6EF] hover:bg-[#F1E3D3] text-[#2B1D14] text-sm font-semibold transition-colors"
          >
            Tentang developer
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className="rounded-2xl border border-[#E6D8C6] bg-[#FBF6EF] p-6 space-y-3">
              <span className="w-10 h-10 rounded-xl bg-[#F1E3D3] text-[#A8643A] flex items-center justify-center">
                <Icon className="w-5 h-5" aria-hidden={true} />
              </span>
              <h2 className="font-display text-xl text-[#2B1D14]">{card.title}</h2>
              <p className="text-sm leading-relaxed text-[#5C4A3D]">{card.body}</p>
            </article>
          );
        })}
      </section>

      <section className="rounded-3xl border border-[#E6D8C6] bg-[#FBF6EF] p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-2xl text-[#2B1D14]">Cara pakai</h2>
        <ol className="space-y-4">
          {STEPS.map((step, index) => (
            <li key={step} className="flex gap-4">
              <span className="w-8 h-8 shrink-0 rounded-full bg-[#A8643A] text-white text-sm font-semibold flex items-center justify-center tabular-nums">
                {index + 1}
              </span>
              <p className="pt-1 text-sm sm:text-base leading-relaxed text-[#2B1D14]">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
