import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Oyun } from '../../bilesenler/Oyun.tsx';
import { Reklam } from '../../bilesenler/Reklam.tsx';
import { SeviyeSekmesi } from '../../bilesenler/SeviyeSekmesi.tsx';
import { seviyeninGunlukBulmacasi } from '../../sunucu/bulmaca.ts';
import { SEVIYE, SEVIYE_SIRASI, oynaYolu, yoldanSeviye } from '../../lib/seviye.ts';
import { SEVIYE_SEO, SEVIYE_ICERIK, ldMetni, yolVerisi } from '../../lib/icerik/seo.ts';

export const revalidate = 300;
export const dynamicParams = false;
/** /kolay-sudoku-oyna, /4x4-sudoku-oyna … ; başka her adres 404 */
export const generateStaticParams = () => SEVIYE_SIRASI.map((s) => ({ oyunSayfasi: oynaYolu(s).slice(1) }));

export async function generateMetadata({ params }: { params: Promise<{ oyunSayfasi: string }> }): Promise<Metadata> {
  const seviye = yoldanSeviye((await params).oyunSayfasi);
  if (!seviye) return {};
  return { title: SEVIYE_SEO[seviye].baslik, description: SEVIYE_SEO[seviye].aciklama, alternates: { canonical: oynaYolu(seviye) } };
}

export default async function OynaSayfasi({ params }: { params: Promise<{ oyunSayfasi: string }> }) {
  const seviye = yoldanSeviye((await params).oyunSayfasi);
  if (!seviye) notFound();
  const b = seviyeninGunlukBulmacasi(seviye);
  const bilgi = SEVIYE[seviye];
  const icerik = SEVIYE_ICERIK[seviye];
  const reklamli = !bilgi.cocuk;
  return (
    <main className="kap-genis oyun-sayfa">
      <SeviyeSekmesi aktif={seviye} />
      <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={b.baslik} seviye={seviye} bulmaca={b.bulmaca} cozum={b.cozum} />

      {reklamli && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} />}

      <section style={{ marginTop: 72, maxWidth: 760 }} className="makale">
        <h1 className="h1" style={{ color: 'var(--metin)' }}>{icerik.h1}</h1>
        <p className="giris-metni" style={{ marginTop: 14 }}>{SEVIYE_SEO[seviye].aciklama}</p>
        <h2>{bilgi.ad} sudoku nasıl çözülür?</h2>
        {icerik.paragraflar.map((x) => <p key={x}>{x}</p>)}
        <h2>{bilgi.ad} sudoku için rehberler</h2>
        <div className="izgara-3" style={{ marginTop: 14 }}>
          {icerik.baglantilar.map(([ad, yol]) => (
            <Link key={yol} href={yol} className="kart-bag"><b>{ad}</b><span>{yol.startsWith('/yazdirilabilir-sudoku') ? 'Cevap anahtarlı, A4' : yol.startsWith('/sudoku-taktikleri') ? 'Adım adım anlatım' : 'Aç'}</span></Link>
          ))}
        </div>
        {icerik.ek?.map((b) => (
          <div key={b.baslik}>
            <h2>{b.baslik}</h2>
            {b.paragraflar?.map((x) => <p key={x}>{x}</p>)}
            {b.liste && (b.numarali
              ? <ol>{b.liste.map((x) => <li key={x}>{x}</li>)}</ol>
              : <ul>{b.liste.map((x) => <li key={x}>{x}</li>)}</ul>)}
          </div>
        ))}
        <p style={{ marginTop: 28 }}><Link href="/sudoku-seviyeleri" className="bag">Tüm seviyeleri karşılaştır</Link>{icerik.ek && <> · <Link href="/puanlama" className="bag">Puanlama nasıl hesaplanır?</Link> · <Link href="/gunluk-sudoku-oyna" className="bag">Günün sudokusu</Link></>}</p>
      </section>

      {reklamli && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 64 }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Seviyeler', '/sudoku-seviyeleri'], [bilgi.ad, oynaYolu(seviye)]])) }} />
    </main>
  );
}
