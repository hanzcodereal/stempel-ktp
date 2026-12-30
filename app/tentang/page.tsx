import type { Metadata } from 'next';
import { AboutSection } from '@/components/AboutSection';
import { PageShell } from '@/components/PageShell';

export const metadata: Metadata = {
  title: 'Tentang',
  description:
    'Apa itu Stempel KTP, untuk apa dibuat, dan bagaimana watermark KTP diproses secara lokal di browser.',
};

export default function TentangPage() {
  return (
    <PageShell>
      <AboutSection />
    </PageShell>
  );
}
