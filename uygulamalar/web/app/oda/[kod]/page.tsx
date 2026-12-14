import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UstMenu } from '../../../bilesenler/UstMenu.tsx';
import { OyunEkrani } from '../../../bilesenler/OyunEkrani.tsx';
import { OdaSalonu } from '../../../bilesenler/OdaSalonu.tsx';
import { mevcutOyuncu } from '../../../sunucu/istek.ts';
import { veritabani } from '../../../sunucu/db.ts';
import { odaDurumu, kodGecerli } from '../../../sunucu/oda.ts';
import { OyunHatasi } from '../../../sunucu/oyun.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Sudoku odası', description: 'Arkadaşlarınla aynı sudokuyu aynı anda çöz. En yüksek puanı alan kazanır.', robots: { index: false } };

export default async function OdaSayfasi({ params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  if (!kodGecerli(kod)) notFound();
  const oyuncu = await mevcutOyuncu();
  let d;
  try { d = await odaDurumu(await veritabani(), oyuncu, kod); }
  catch (e) { if (e instanceof OyunHatasi && e.durum === 404) notFound(); throw e; }
  const ben = d.oyuncular.find((o) => o.ben);
  // Oyun başladı, odadayım ve henüz bitirmedim: oyun ekranı
  if (d.durum === 'basladi' && d.bulmacaId && ben && !ben.bitti && !ben.ayrildi && !d.bitti) {
    return (
      <>
        <UstMenu oyuncu={oyuncu} aktif="arkadas" />
        <OyunEkrani seviye={d.seviye} bulmacaId={d.bulmacaId} ozet={{ cozulen: 0, enIyi: null }} uye={oyuncu?.tip === 'uye'} oda={{ kod: d.kod, kapasite: d.oyuncular.length }} />
      </>
    );
  }
  return (
    <>
      <UstMenu oyuncu={oyuncu} aktif="arkadas" />
      <main className="sayfa"><OdaSalonu ilk={d} /></main>
    </>
  );
}
