import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { OdaEkrani } from '../../../bilesenler/OdaEkrani.tsx';

export const metadata: Metadata = { title: 'Sudoku odası', robots: { index: false, follow: false } };

export default async function Oda({ params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  if (!/^[A-Z0-9]{5}$/.test(kod)) notFound();
  return (
    <main className="kap-genis oyun-sayfa">
      <nav aria-label="Konum" className="ekmek"><a href="/arkadas">Arkadaşınla oyna</a><span aria-hidden="true">/</span><span>Oda {kod}</span></nav>
      <OdaEkrani kod={kod} />
    </main>
  );
}
