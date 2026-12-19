import { gunAnahtari } from '../../../lib/tarih.ts';
import { DIL } from '../../../lib/dil/ayar.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen, dilAl } from '../../../sunucu/dil.ts';
import { icerik as dilIcerigi } from '../../../lib/dil/icerik.ts';
import { arayuz } from '../../../lib/dil/arayuz.ts';
import { yol as dilYolu } from '../../../lib/dil/yollar.ts';
import { Metin, BolumGoster, hedefYolu } from '../../../bilesenler/DilMetin.tsx';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { GunlukKart } from '../../../bilesenler/GunlukKart.tsx';
import { SeviyeOyun } from '../../../bilesenler/SeviyeOyun.tsx';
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

export async function OynaSayfasi({ seviye }: { seviye: SeviyeId }) {
  const ç = await cevirmen();
  const dil = await dilAl();
  const b = seviyeninGunlukBulmacasi(seviye, gunAnahtari(new Date(), DIL[dil].tz));
  const bilgi = SEVIYE[seviye];
  const icerik = SEVIYE_ICERIK[seviye];
  const reklamli = !bilgi.cocuk;
  // Yabancı dilde oyunun altındaki anlatım o dilin içerik paketinden (o ülkenin aramasına göre yazılmış)
  const c = dil === 'tr' ? null : dilIcerigi(dil)!;
  const ad = dil === 'tr' ? bilgi.ad : arayuz(dil).seviye[seviye].ad;
  return (
    <main className="kap-genis oyun-sayfa">
      <SeviyeSekmesi aktif={seviye} />
      <SeviyeOyun key={b.kimlik} ilk={b} yanKart={<GunlukKart />} />

      {reklamli && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} />}

      {c ? (
        <section style={{ marginTop: 72, maxWidth: 760 }} className="makale">
          <h1 className="h1" style={{ color: 'var(--metin)' }}><Ç>{c.seviye[seviye].h1}</Ç></h1>
          <p className="giris-metni" style={{ marginTop: 14 }}><Ç>{c.seviye[seviye].aciklama}</Ç></p>
          <h2>{c.seviyeOrtak.nasil(ad)}</h2>
          {c.seviye[seviye].paragraflar.map((x) => <p key={x}><Metin m={x} dil={dil} /></p>)}
          <h2>{c.seviyeOrtak.rehberler(ad)}</h2>
          <div className="izgara-3" style={{ marginTop: 14 }}>
            {c.seviye[seviye].baglantilar.map(([bas, hedef, alt]) => (
              <Link key={hedef} href={hedefYolu(dil, hedef)} className="kart-bag"><b><Ç>{bas}</Ç></b><span><Ç>{alt}</Ç></span></Link>
            ))}
          </div>
          {c.seviye[seviye].ek?.map((x, i) => <BolumGoster key={i} b={x} dil={dil} />)}
          <p style={{ marginTop: 28 }}><Link href="/sudoku-seviyeleri" className="bag">{ç('Tüm seviyeleri karşılaştır')}</Link> · <Link href="/puanlama" className="bag">{ç('Puanlama nasıl hesaplanır?')}</Link> · <Link href="/gunluk-sudoku-oyna" className="bag"><Ç>{c.seviyeOrtak.gunluk}</Ç></Link></p>
        </section>
      ) : (
      <section style={{ marginTop: 72, maxWidth: 760 }} className="makale">
          <h1 className="h1" style={{ color: 'var(--metin)' }}><Ç>{icerik.h1}</Ç></h1>
          <p className="giris-metni" style={{ marginTop: 14 }}><Ç>{SEVIYE_SEO[seviye].aciklama}</Ç></p>
          <h2><Ç>{bilgi.ad}</Ç> <Ç>sudoku nasıl çözülür?</Ç></h2>
          {icerik.paragraflar.map((x) => <p key={x}><Ç>{x}</Ç></p>)}
          <h2><Ç>{bilgi.ad}</Ç> <Ç>sudoku için rehberler</Ç></h2>
          <div className="izgara-3" style={{ marginTop: 14 }}>
            {icerik.baglantilar.map(([ad, yol]) => (
              <Link key={yol} href={yol} className="kart-bag"><b><Ç>{ad}</Ç></b><span>{yol.startsWith('/yazdirilabilir-sudoku') ? ç('Cevap anahtarlı, A4') : yol.startsWith('/sudoku-taktikleri') ? ç('Adım adım anlatım') : ç('Aç')}</span></Link>
            ))}
          </div>
          {icerik.ek?.map((b) => (
            <div key={b.baslik}>
              <h2><Ç>{b.baslik}</Ç></h2>
              {b.paragraflar?.map((x) => <p key={x}><Ç>{x}</Ç></p>)}
              {b.liste && (b.numarali
                ? <ol>{b.liste.map((x) => <li key={x}><Ç>{x}</Ç></li>)}</ol>
                : <ul>{b.liste.map((x) => <li key={x}><Ç>{x}</Ç></li>)}</ul>)}
            </div>
          ))}
          <p style={{ marginTop: 28 }}><Link href="/sudoku-seviyeleri" className="bag"><Ç>Tüm seviyeleri karşılaştır</Ç></Link>{icerik.ek && <> · <Link href="/puanlama" className="bag"><Ç>Puanlama nasıl hesaplanır?</Ç></Link> · <Link href="/gunluk-sudoku-oyna" className="bag"><Ç>Günün sudokusu</Ç></Link></>}</p>
        </section>
      )}

      {reklamli && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 64 }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', dilYolu(dil, { tur: 'ana' })], [ç('Seviyeler'), dilYolu(dil, { tur: 'ek', id: 'seviyeler' })], [ad, dilYolu(dil, { tur: 'seviye', seviye })]])) }} />
    </main>
  );
}
