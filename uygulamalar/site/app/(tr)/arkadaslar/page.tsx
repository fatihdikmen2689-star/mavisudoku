import type { Metadata } from 'next';
import { Arkadaslar } from '../../../bilesenler/Arkadaslar.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';

export const metadata: Metadata = { title: 'Arkadaşların', robots: { index: false, follow: false } };

export default function ArkadaslarSayfasi() {
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Profil', '/profil'], ['Arkadaşlar', '/arkadaslar']]} baslik="Arkadaşların." />
      <div style={{ maxWidth: 620 }}><Arkadaslar /></div>
    </main>
  );
}
