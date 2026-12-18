import type { Metadata } from 'next';
import { Profil } from '../../../bilesenler/Profil.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';

export const metadata: Metadata = { title: 'Profil', robots: { index: false, follow: false } };

export default async function ProfilSayfasi({ searchParams }: { searchParams: Promise<{ google?: string }> }) {
  const { google } = await searchParams;
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Profil', '/profil']]} baslik="Profil." />
      <Profil hataKodu={google} />
    </main>
  );
}
