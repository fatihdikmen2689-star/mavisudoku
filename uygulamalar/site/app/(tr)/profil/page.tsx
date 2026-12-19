import { yerelMeta } from '../../../sunucu/meta.ts';
import type { Metadata } from 'next';
import { Profil } from '../../../bilesenler/Profil.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { TasimaBilgisi } from '../../../bilesenler/TasimaBilgisi.tsx';

export const generateMetadata = () => yerelMeta({ title: 'Profil', robots: { index: false, follow: false } }, '/profil');

export default async function ProfilSayfasi({ searchParams }: { searchParams: Promise<{ google?: string; tasindi?: string; puan?: string; eski?: string }> }) {
  const { google, tasindi, puan, eski } = await searchParams;
  const oyun = Math.max(0, Math.floor(Number(tasindi) || 0));
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Profil', '/profil']]} baslik="Profil." />
      {oyun > 0 && eski && <TasimaBilgisi oyun={oyun} puan={Math.max(0, Math.floor(Number(puan) || 0))} eski={String(eski).slice(0, 20)} />}
      <Profil hataKodu={google} />
    </main>
  );
}
