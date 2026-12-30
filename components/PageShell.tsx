import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[#E6D8C6] bg-[#FBF6EF]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-[#A8643A]">
            <Image src="/icon.svg" alt="" width={32} height={32} className="w-8 h-8 rounded-lg" />
            <span className="font-display text-[17px] leading-none text-[#2B1D14]">Stempel KTP</span>
          </Link>
          <nav aria-label="Halaman lain" className="flex items-center gap-1 text-sm font-medium">
            <Link href="/tentang" className="px-3 py-2 rounded-lg text-[#5C4A3D] hover:bg-[#F1E3D3] hover:text-[#2B1D14] transition-colors">
              Tentang
            </Link>
            <Link href="/developer" className="px-3 py-2 rounded-lg text-[#5C4A3D] hover:bg-[#F1E3D3] hover:text-[#2B1D14] transition-colors">
              Developer
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-14">{children}</main>

      <footer className="border-t border-[#E6D8C6] py-6 px-5 text-center text-xs leading-relaxed text-[#8C7B6B]">
        Stempel KTP dibuat oleh Hanz Dev Official. Foto diproses 100% di browser.
      </footer>
    </div>
  );
}
