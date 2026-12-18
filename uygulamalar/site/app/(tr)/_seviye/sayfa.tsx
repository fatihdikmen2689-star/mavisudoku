import Link from 'next/link';
import type { Metadata } from 'next';
import { GunlukKart } from '../../../bilesenler/GunlukKart.tsx';
import { Oyun } from '../../../bilesenler/Oyun.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { SeviyeSekmesi } from '../../../bilesenler/SeviyeSekmesi.tsx';
import { seviyeninGunlukBulmacasi } from '../../../sunucu/bulmaca.ts';
import { SEVIYE, oynaYolu, type SeviyeId } from '../../../lib/seviye.ts';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';
import { SEVIYE_SEO, SEVIYE_ICERIK, ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';

/**
 * Seviye oyun sayfası (/kolay-sudoku-oyna, /4x4-sudoku-oyna …). Her seviyenin kendi klasörü var;
 * kök düzeyde dinamik bir parça olmasın diye (diğer diller /es, /en … kökte dinamik [dil] kullanır).
 */
export const seviyeMetaVerisi = (seviye: SeviyeId): Metadata =>
  ({ title: SEVIYE_SEO[seviye].baslik, description: SEVIYE_SEO[seviye].aciklama, alternates: { canonical: oynaYolu(seviye), languages: dilAlternatifleri({ tur: 'seviye', seviye }) } });

export function OynaSayfasi({ seviye }: { seviye: SeviyeId }) {
  const b = seviyeninGunlukBulmacasi(seviye);
  const bilgi = SEVIYE[seviye];
  const icerik = SEVIYE_ICERIK[seviye];
  const reklamli = !bilgi.cocuk;
  return (
    <main className="kap-genis oyun-sayfa">
      <SeviyeSekmesi aktif={seviye} />
      <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={b.baslik} seviye={seviye} bulmaca={b.bulmaca} cozum={b.cozum} yanKart={<GunlukKart />} />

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
