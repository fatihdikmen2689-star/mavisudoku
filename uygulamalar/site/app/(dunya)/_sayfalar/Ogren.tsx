import Link from 'next/link';
import type { Metadata } from 'next';
import { TAKTIKLER, REHBERLER } from '../../../lib/icerik/taktikler.ts';
import { arayuz } from '../../../lib/dil/arayuz.ts';
import { ldMetni, makaleVerisi } from '../../../lib/icerik/seo.ts';
import { dilKaynaklari, ilkYayin, sonDegisiklik } from '../../../lib/icerik/tarih.ts';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { Reklam, ReklamBolumu } from '../../../bilesenler/Reklam.tsx';
import { BolumGoster } from '../../../bilesenler/DilMetin.tsx';
import { y, type SayfaProps } from './ortak.ts';
import { Bag } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import { SINIFLAR } from '../../../lib/icerik/siniflar.ts';
import { sinifAdi } from '../../../bilesenler/SinifSayfasi.tsx';
import { DIL, type YabanciDil } from '../../../lib/dil/ayar.ts';
import type { Icerik } from '../../../lib/dil/icerik.ts';

const TEKNIK_IDLERI = TAKTIKLER.map((t) => t.slug);
const REHBER_IDLERI = REHBERLER.map((t) => t.slug).filter((s) => s !== 'cocuklar-icin-sudoku');
/** Bu dilde çevrilmiş teknikler ve rehberler, Türkçe sırasıyla */
const teknikler = (c: Icerik) => TEKNIK_IDLERI.filter((id) => c.yazilar[id]);
const rehberler = (c: Icerik) => REHBER_IDLERI.filter((id) => c.yazilar[id]);

export function Ogren({ dil, c }: SayfaProps) {
  const o = c.ogren;
  const sv = arayuz(dil).seviye;
  return (
    <main>
      <div className="kap">
        <SayfaBasi dil={dil} yol={[['MaviSudoku', y(dil, { tur: 'ana' })], [o.kisaAd, y(dil, { tur: 'ogren' })]]} baslik={o.h1} aciklama={o.ozet} />
      </div>
      <section className="kap ogren-bolum" aria-labelledby="adimlar">
        <h2 id="adimlar" className="ogren-baslik">{o.teknikler}</h2>
        <ol className="ogren-teknik">
          {teknikler(c).map((id, i) => {
            const t = c.yazilar[id];
            return (
              <li key={id}>
                <Link href={y(dil, { tur: 'yazi', id })} className="ogren-kart">
                  <span className="ogren-no">0{i + 1}</span>
                  <span className={`ogren-rozet ogren-${t.seviye}`}>{sv[t.seviye].ad}</span>
                  <b>{t.kisaAd}</b>
                  <span className="ogren-ozet">{t.ozet}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
      <section className="kap ogren-bolum" aria-labelledby="rehber">
        <h2 id="rehber" className="ogren-baslik">{o.rehberBaslik}</h2>
        <div className="ogren-rehber">
          {rehberler(c).map((id) => (
            <Link key={id} href={y(dil, { tur: 'yazi', id })} className="ogren-rehber-bag">
              <b>{c.yazilar[id].kisaAd}</b>
              <span>{c.yazilar[id].ozet}</span>
            </Link>
          ))}
          <Link href={y(dil, { tur: 'cocuk' })} className="ogren-rehber-bag">
            <b>{c.cocuk.yazi.kisaAd}</b>
            <span>{c.cocuk.yazi.ozet}</span>
          </Link>
          <Link href={y(dil, { tur: 'kurallar' })} className="ogren-rehber-bag">
            <b>{o.kurallarKart.b}</b>
            <span>{o.kurallarKart.m}</span>
          </Link>
        </div>
      </section>
      <section className="kap ogren-bolum">
        <div className="ogren-dene">
          <div>
            <h2>{o.deneBaslik}</h2>
            <p>{o.deneMetin}</p>
          </div>
          <Link href={y(dil, { tur: 'seviye', seviye: 'kolay' })} className="dugme dugme-beyaz">{o.deneDugme}</Link>
        </div>
      </section>
      <ReklamBolumu dil={dil} />
    </main>
  );
}

export function yaziMetaVerisi(c: Icerik, id: string): Pick<Metadata, 'title' | 'description'> {
  const t = c.yazilar[id];
  return { title: t.seoBaslik ?? t.baslik, description: t.ozet };
}

export function Yazi({ dil, c, id }: SayfaProps & { id: string }) {
  const t = c.yazilar[id];
  const ad = arayuz(dil).seviye[t.seviye].ad;
  const rehber = !TEKNIK_IDLERI.includes(id);
  const dizi = rehber ? rehberler(c) : teknikler(c);
  const sonraki = dizi[dizi.indexOf(id) + 1];
  const adres = y(dil, { tur: 'yazi', id });
  const kaynak = dilKaynaklari(dil, 'yazi');
  const ld = makaleVerisi({ baslik: t.baslik, ozet: t.ozet, dil: DIL[dil].hreflang, adres, gorsel: `/api/paylasim/${dil}`, yayin: ilkYayin(...kaynak), guncelleme: sonDegisiklik(...kaynak) });
  const ortaReklam = Math.min(1, t.bolumler.length - 1);
  const yo = c.yaziOrtak;
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi dil={dil} yol={[['MaviSudoku', y(dil, { tur: 'ana' })], [c.ogren.kisaAd, y(dil, { tur: 'ogren' })], [t.kisaAd, adres]]} ust={rehber ? yo.rehber : yo.teknik(ad)} baslik={t.baslik} />
      <article className="makale">
        <p className="giris-metni">{t.giris}</p>
        {t.bolumler.map((b, i) => (
          <BolumGoster key={i} b={b} dil={dil} ek={i === ortaReklam ? <Reklam yer="icerik" bicim="yatay" dis={{ margin: '36px 0' }} dil={dil} /> : undefined} />
        ))}
      </article>
      <div className="kart" style={{ marginTop: 40, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', padding: 28 }}>
        <div>
          <b style={{ display: 'block', fontSize: 21, letterSpacing: '-.02em' }}>{yo.simdiDene}</b>
          <span className="kucuk">{yo.simdiMetin(ad)}</span>
        </div>
        <Link className="dugme" href={y(dil, { tur: 'seviye', seviye: t.seviye })}>{yo.oyna(ad)}</Link>
      </div>
      {sonraki && (
        <p style={{ marginTop: 28, fontSize: 17 }}>
          <span className="kucuk" style={{ display: 'block', marginBottom: 4 }}>{rehber ? yo.siradakiYazi : yo.siradakiTeknik}</span>
          <Link href={y(dil, { tur: 'yazi', id: sonraki })} className="bag" style={{ fontSize: 21, fontWeight: 600, whiteSpace: 'normal' }}>{c.yazilar[sonraki].baslik}</Link>
        </p>
      )}
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 56 }} dil={dil} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
    </main>
  );
}

/** Çocuklar için sudoku: rehber yazı + oynama kartları, reklamsız */
export async function Cocuk({ dil, c }: SayfaProps) {
  const ç = await cevirmen();
  const t = c.cocuk.yazi;
  const sv = arayuz(dil).seviye;
  const adres = y(dil, { tur: 'cocuk' });
  const kaynak = dilKaynaklari(dil, 'cocuk');
  const ld = makaleVerisi({ baslik: t.baslik, ozet: t.ozet, dil: DIL[dil].hreflang, adres, gorsel: `/api/paylasim/${dil}`, yayin: ilkYayin(...kaynak), guncelleme: sonDegisiklik(...kaynak) });
  const kart = (href: string, b: string, m: string) => (
    <Link href={href} className="kart-bag" style={{ padding: 24 }}><b style={{ fontSize: 19 }}>{b}</b><span style={{ marginTop: 8 }}>{m}</span></Link>
  );
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi dil={dil} yol={[['MaviSudoku', y(dil, { tur: 'ana' })], [c.ogren.kisaAd, y(dil, { tur: 'ogren' })], [t.kisaAd, adres]]} ust={c.yaziOrtak.rehber} baslik={t.baslik} />
      <article className="makale">
        <p className="giris-metni">{t.giris}</p>
        {t.bolumler.map((b, i) => <BolumGoster key={i} b={b} dil={dil} />)}
      </article>
      <section style={{ marginTop: 48 }} aria-labelledby="oyna">
        <h2 id="oyna" className="h3">{c.cocuk.oynaBaslik}</h2>
        <p className="kucuk" style={{ margin: '6px 0 18px' }}>{c.cocuk.oynaMetin}</p>
        <div className="izgara-3">
          {kart(y(dil, { tur: 'seviye', seviye: 'mini4' }), sv.mini4.ad, c.seviye.mini4.h1)}
          {kart(y(dil, { tur: 'seviye', seviye: 'mini6' }), sv.mini6.ad, c.seviye.mini6.h1)}
          {kart(y(dil, { tur: 'yazdir' }), c.yazdir.cocukBaslik, c.yazdir.h1)}
        </div>
      </section>
      <section style={{ marginTop: 40 }} className="makale">
        <h2 className="h3">{ç('Yaşa ve sınıfa göre sudoku')}</h2>
        <ul>
          <li><Bag href="/okul-oncesi-sudoku">{ç('Okul öncesi sudoku')}</Bag></li>
          {SINIFLAR.map((x) => <li key={x.no}><Bag href={`/${x.slug}`}>{ç(sinifAdi(x.no))}</Bag></li>)}
        </ul>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
    </main>
  );
}
