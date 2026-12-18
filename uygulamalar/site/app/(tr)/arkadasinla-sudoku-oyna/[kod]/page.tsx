import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { OdaEkrani } from '../../../../bilesenler/OdaEkrani.tsx';
import { odaDurumu } from '../../../../sunucu/oda.ts';
import { SEVIYE } from '../../../../lib/seviye.ts';

export async function generateMetadata({ params }: { params: Promise<{ kod: string }> }): Promise<Metadata> {
  const kod = (await params).kod.toUpperCase();
  const d = /^[A-Z0-9]{5}$/.test(kod) ? await odaDurumu(kod, null).catch(() => null) : null;
  const kurucu = d?.uyeler.find((u) => u.sahip)?.rumuz;
  const title = kurucu ? `${kurucu} seni sudokuya çağırıyor · Oda ${kod}` : `Sudoku odası ${kod}`;
  const description = d ? `${SEVIYE[d.seviye].ad} seviye, ${d.kapasite} kişilik oda. Aynı bulmaca, aynı anda: ilk bitiren kazanır. Üyelik gerekmez.` : 'Arkadaşlarınla aynı sudokuyu aynı anda çöz.';
  return { title, description, robots: { index: false, follow: false }, openGraph: { title, description }, twitter: { card: 'summary_large_image', title, description } };
}

export default async function Oda({ params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  if (!/^[A-Z0-9]{5}$/.test(kod)) notFound();
  return (
    <main className="kap-genis oyun-sayfa">
      <nav aria-label="Konum" className="ekmek"><a href="/arkadasinla-sudoku-oyna">Arkadaşınla oyna</a><span aria-hidden="true">/</span><span>Oda {kod}</span></nav>
      <OdaEkrani kod={kod} />
    </main>
  );
}
