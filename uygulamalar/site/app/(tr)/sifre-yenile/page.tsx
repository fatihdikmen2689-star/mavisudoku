import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { SifreYenileFormu } from '../../../bilesenler/SifreYenileFormu.tsx';

export const generateMetadata = () => yerelMeta({ title: 'Yeni şifre', robots: { index: false, follow: false } }, '/sifre-yenile');

export default async function SifreYenile({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  return (
    <main className="kap" style={{ padding: '64px 22px 96px', maxWidth: 480 }}>
      <h1 className="dev" style={{ fontSize: 'clamp(34px, 5vw, 48px)' }}><Ç>Yeni şifre.</Ç></h1>
      <p className="alt-metin" style={{ marginTop: 10, marginBottom: 24 }}><Ç>Hesabın için yeni bir şifre belirle.</Ç></p>
      <SifreYenileFormu jeton={t ?? ''} />
    </main>
  );
}
