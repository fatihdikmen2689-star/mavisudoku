import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Oyun } from '../../../../bilesenler/Oyun.tsx';
import { Reklam } from '../../../../bilesenler/Reklam.tsx';
import { SeviyeSekmesi } from '../../../../bilesenler/SeviyeSekmesi.tsx';
import { numaraliBulmaca } from '../../../../sunucu/bulmaca.ts';
import { SEVIYE, noSeviyesi, oynaYolu } from '../../../../lib/seviye.ts';

const noOku = (id: string) => (/^\d{1,7}$/.test(id) ? Number(id) : NaN);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const no = noOku((await params).id);
  if (!Number.isFinite(no)) return {};
  const ad = SEVIYE[noSeviyesi(no)].ad;
  return {
    title: `${ad} sudoku #${no}`,
    description: `${ad} seviye sudoku bulmacası #${no}. Ücretsiz online oyna; not modu ve açıklamalı ipucu ile.`,
    // Her numara ayrı bir sayfa: arama motorlarında seviye sayfası öne çıksın
    robots: { index: false, follow: true },
    alternates: { canonical: oynaYolu(noSeviyesi(no)) },
  };
}

export default async function BulmacaSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const no = noOku((await params).id);
  if (!Number.isFinite(no)) notFound();
  const b = numaraliBulmaca(no);
  if (!b) notFound();
  const cocuk = SEVIYE[b.seviye].cocuk;
  return (
    <main className="kap-genis oyun-sayfa">
      <SeviyeSekmesi aktif={b.seviye} />
      <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={b.baslik} seviye={b.seviye} bulmaca={b.bulmaca} cozum={b.cozum} />
      {!cocuk && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} />}
      <section style={{ marginTop: 64, maxWidth: 760 }}>
        <h1 className="h3">{SEVIYE[b.seviye].ad} sudoku · {b.baslik}</h1>
        <p className="orta-metin" style={{ marginTop: 10, fontSize: 17 }}>Bu bulmacanın bağlantısını paylaşırsan arkadaşın da aynı bulmacayı çözer. {b.seviye === 'ekstrem' ? 'Tek bir çözümü vardır; bilinen teknikler bir noktada yetmez, aday zincirleri kurman gerekir.' : 'Tek bir çözümü vardır ve tahmin gerektirmez.'}</p>
        <p style={{ marginTop: 18 }}><Link href={oynaYolu(b.seviye)} className="bag">{SEVIYE[b.seviye].ad} sudoku sayfası</Link></p>
      </section>
    </main>
  );
}
