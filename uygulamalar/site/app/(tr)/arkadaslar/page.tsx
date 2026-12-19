import { yerelMeta } from '../../../sunucu/meta.ts';
import { cevirmen } from '../../../sunucu/dil.ts';
import type { Metadata } from 'next';
import { Arkadaslar } from '../../../bilesenler/Arkadaslar.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';

export const generateMetadata = () => yerelMeta({ title: 'Arkadaşların', robots: { index: false, follow: false } }, '/arkadaslar');

export default async function ArkadaslarSayfasi() {
  const ç = await cevirmen();
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Profil', '/profil'], [ç('Arkadaşlar'), '/arkadaslar']]} baslik={ç('Arkadaşların.')} />
      <div style={{ maxWidth: 620 }}><Arkadaslar /></div>
    </main>
  );
}
