import { cevirmen } from '../../../../../sunucu/dil.ts';
import { Bag as Link } from '../../../../../bilesenler/Dil.tsx';
import { Ç } from '../../../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IzlemeEkrani } from '../../../../../bilesenler/IzlemeEkrani.tsx';

export async function generateMetadata({ params }: { params: Promise<{ kod: string }> }): Promise<Metadata> {
  const kod = (await params).kod.toUpperCase();
  const ç = await cevirmen();
  return { title: ç('Maçı izle · Oda {0}', kod), robots: { index: false, follow: false } };
}

export default async function Izle({ params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  if (!/^[A-Z0-9]{5}$/.test(kod)) notFound();
  const ç = await cevirmen();
  return (
    <main className="kap-genis oyun-sayfa">
      <nav aria-label={ç('Konum')} className="ekmek"><Link href="/arkadasinla-sudoku-oyna"><Ç>Arkadaşınla oyna</Ç></Link><span aria-hidden="true">/</span><span><Ç>Oda</Ç> {kod} <Ç>· İzle</Ç></span></nav>
      <IzlemeEkrani kod={kod} />
    </main>
  );
}
