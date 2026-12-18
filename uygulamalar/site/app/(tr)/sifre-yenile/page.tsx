import type { Metadata } from 'next';
import { SifreYenileFormu } from '../../../bilesenler/SifreYenileFormu.tsx';

export const metadata: Metadata = { title: 'Yeni şifre', robots: { index: false, follow: false } };

export default async function SifreYenile({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  return (
    <main className="kap" style={{ padding: '64px 22px 96px', maxWidth: 480 }}>
      <h1 className="dev" style={{ fontSize: 'clamp(34px, 5vw, 48px)' }}>Yeni şifre.</h1>
      <p className="alt-metin" style={{ marginTop: 10, marginBottom: 24 }}>Hesabın için yeni bir şifre belirle.</p>
      <SifreYenileFormu jeton={t ?? ''} />
    </main>
  );
}
