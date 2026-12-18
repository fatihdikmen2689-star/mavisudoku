import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IzlemeEkrani } from '../../../../../bilesenler/IzlemeEkrani.tsx';

export async function generateMetadata({ params }: { params: Promise<{ kod: string }> }): Promise<Metadata> {
  const kod = (await params).kod.toUpperCase();
  return { title: `Maçı izle · Oda ${kod}`, robots: { index: false, follow: false } };
}

export default async function Izle({ params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  if (!/^[A-Z0-9]{5}$/.test(kod)) notFound();
  return (
    <main className="kap-genis oyun-sayfa">
      <nav aria-label="Konum" className="ekmek"><a href="/arkadasinla-sudoku-oyna">Arkadaşınla oyna</a><span aria-hidden="true">/</span><span>Oda {kod} · İzle</span></nav>
      <IzlemeEkrani kod={kod} />
    </main>
  );
}
