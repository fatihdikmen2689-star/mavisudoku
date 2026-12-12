import Link from 'next/link';
import { SINIFLAR } from '../../../lib/siniflar.ts';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UstMenu } from '../../../bilesenler/UstMenu.tsx';
import { TaktikIzgara } from '../../../bilesenler/TaktikIzgara.tsx';
import { mevcutOyuncu } from '../../../sunucu/istek.ts';
import { TAKTIKLER, REHBERLER, taktikBul, yaziDizisi } from '../../../lib/taktikler.ts';
import { SEKILLER } from '../../../lib/sekiller.ts';
import { SEVIYE_UI } from '../../../lib/bicim.ts';
import { yolVerisi, ldMetni, kurumVerisi, siteKokAdresi } from '../../../lib/seo.ts';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = taktikBul((await params).slug);
  return t ? { title: t.seoBaslik ?? t.baslik, description: t.ozet, alternates: { canonical: `/taktikler/${t.slug}` }, openGraph: { type: 'article', title: t.seoBaslik ?? t.baslik, description: t.ozet } } : {};
}

/** Açık arka planda beyaz yazı okunmaz: parlaklığa göre yazı rengi */
const acikRenk = (hex: string) => {
  const m = /^#([0-9a-f]{6})$/i.exec(hex); if (!m) return false;
  const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 130;
};

export default async function TaktikSayfasi({ params }: { params: Promise<{ slug: string }> }) {
  const t = taktikBul((await params).slug);
  if (!t) notFound();
  const dizi = yaziDizisi(t);
  const rehber = dizi === REHBERLER;
  const sonraki = dizi[dizi.indexOf(t) + 1];
  const ld = [{ '@context': 'https://schema.org', '@type': 'Article', headline: t.baslik, description: t.ozet, inLanguage: 'tr', mainEntityOfPage: `${siteKokAdresi()}/taktikler/${t.slug}`, author: kurumVerisi(), publisher: kurumVerisi() }, yolVerisi([['MaviSudoku', '/'], [rehber ? 'Rehberler' : 'Taktikler', '/taktikler'], [t.kisaAd, `/taktikler/${t.slug}`]])];
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} aktif="taktikler" />
      <main className="sayfa iki-sutun">
        <article className="ana-sutun makale">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
          <nav aria-label="Konum" style={{ fontSize: 14, color: 'var(--soluk)' }}><Link href="/taktikler">Taktikler</Link> › {t.kisaAd}</nav>
          <span className="rozet" style={{ background: rehber ? 'var(--turuncu)' : SEVIYE_UI[t.seviye].renk, color: rehber ? 'var(--turuncu-yazi)' : acikRenk(SEVIYE_UI[t.seviye].renk) ? 'var(--lacivert)' : '#fff', alignSelf: 'flex-start' }}>{rehber ? 'Rehber' : `${SEVIYE_UI[t.seviye].ad} seviye`}</span>
          <h1>{t.baslik}</h1>
          <p className="giris-metni">{t.giris}</p>
          {t.bolumler.map((b, i) => (
            <section key={i}>
              {b.baslik && <h2>{b.baslik}</h2>}
              {b.paragraflar?.map((p, j) => <p key={j}>{p}</p>)}
              {b.liste && (b.numarali
                ? <ol>{b.liste.map((l) => <li key={l}>{l}</li>)}</ol>
                : <ul>{b.liste.map((l) => <li key={l}>{l}</li>)}</ul>)}
              {b.sekil && <TaktikIzgara sekil={SEKILLER[b.sekil]} />}
              {b.not && <p className="not-kutu">{b.not}</p>}
              {i === 1 && <Reklam yer="icerik" style={{ margin: '24px 0' }} />}
            </section>
          ))}
          {t.slug === 'cocuklar-icin-sudoku' && (
            <section>
              <h2>Sınıfa göre sudoku</h2>
              <ul>{SINIFLAR.map((x) => <li key={x.no}><Link href={`/${x.slug}`}>{x.no}. sınıf sudoku</Link>: {x.aciklama.split(':')[0]}</li>)}</ul>
            </section>
          )}
          <div className="kart" style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <strong style={{ display: 'block', fontSize: 18, color: 'var(--lacivert)' }}>Şimdi dene</strong>
              <span style={{ fontSize: 14, color: 'var(--soluk)' }}>{SEVIYE_UI[t.seviye].ad} seviyede bu tekniği gerektiren bir bulmaca çöz.</span>
            </div>
            <Link className="ana-btn" href={`/oyna/${t.seviye}`}>{SEVIYE_UI[t.seviye].ad} bulmaca çöz</Link>
          </div>
          {sonraki && <p style={{ marginTop: 18 }}>{rehber ? 'Sıradaki yazı' : 'Sıradaki teknik'}: <Link href={`/taktikler/${sonraki.slug}`} style={{ fontWeight: 600 }}>{sonraki.baslik}</Link></p>}
        </article>
        <aside className="yan-sutun">
          <section className="kart">
            <h2>Tüm taktikler</h2>
            <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {TAKTIKLER.map((x) => <li key={x.slug}>{x.slug === t.slug ? <strong>{x.kisaAd}</strong> : <Link href={`/taktikler/${x.slug}`}>{x.kisaAd}</Link>}</li>)}
            </ol>
          </section>
          <section className="kart">
            <h2>Rehberler</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {REHBERLER.map((x) => <li key={x.slug}>{x.slug === t.slug ? <strong>{x.kisaAd}</strong> : <Link href={`/taktikler/${x.slug}`}>{x.kisaAd}</Link>}</li>)}
            </ul>
          </section>
          <Reklam yer="yan" uzun />
        </aside>
      </main>
    </>
  );
}
