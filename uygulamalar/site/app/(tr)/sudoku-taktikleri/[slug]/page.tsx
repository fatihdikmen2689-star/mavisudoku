import Link from 'next/link';
import { YASLAR, TR_YAS_YOLU, yasMetni, yasOrtak } from '../../../../lib/icerik/yas-sayfalari.ts';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { dilAlternatifleri } from '../../../../lib/dil/yollar.ts';
import { acikYazilar } from '../../../../lib/dil/icerik.ts';
import { TAKTIKLER, REHBERLER, taktikBul, yaziDizisi } from '../../../../lib/icerik/taktikler.ts';
import { SEKILLER } from '../../../../lib/icerik/sekiller.ts';
import { SINIFLAR } from '../../../../lib/icerik/siniflar.ts';
import { SEVIYE, oynaYolu } from '../../../../lib/seviye.ts';
import { ldMetni, kurumVerisi, siteKokAdresi } from '../../../../lib/icerik/seo.ts';
import { SayfaBasi } from '../../../../bilesenler/Bolumler.tsx';
import { TaktikSekil } from '../../../../bilesenler/TaktikSekil.tsx';
import { Reklam } from '../../../../bilesenler/Reklam.tsx';

export const generateStaticParams = () => [...TAKTIKLER, ...REHBERLER].map((t) => ({ slug: t.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = taktikBul((await params).slug);
  if (!t) return {};
  const baslik = t.seoBaslik ?? t.baslik;
  return { title: baslik, description: t.ozet, alternates: { canonical: `/sudoku-taktikleri/${t.slug}`, languages: dilAlternatifleri(t.slug === 'cocuklar-icin-sudoku' ? { tur: 'cocuk' } : { tur: 'yazi', id: t.slug }, acikYazilar()) }, openGraph: { type: 'article', title: baslik, description: t.ozet } };
}

export default async function TaktikSayfasi({ params }: { params: Promise<{ slug: string }> }) {
  const t = taktikBul((await params).slug);
  if (!t) notFound();
  const dizi = yaziDizisi(t);
  const rehber = dizi === REHBERLER;
  const sonraki = dizi[dizi.indexOf(t) + 1];
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: t.baslik, description: t.ozet, inLanguage: 'tr', mainEntityOfPage: `${siteKokAdresi()}/sudoku-taktikleri/${t.slug}`, author: kurumVerisi(), publisher: kurumVerisi() };
  const ortaReklam = Math.min(1, t.bolumler.length - 1);
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Öğren', '/sudoku-taktikleri'], [t.kisaAd, `/sudoku-taktikleri/${t.slug}`]]} ust={rehber ? 'Rehber' : `${SEVIYE[t.seviye].ad} seviye teknik`} baslik={t.baslik} />
      <article className="makale">
        <p className="giris-metni">{t.giris}</p>
        {t.bolumler.map((b, i) => (
          <section key={i}>
            {b.baslik && <h2>{b.baslik}</h2>}
            {b.paragraflar?.map((p, j) => <p key={j}>{p}</p>)}
            {b.liste && (b.numarali ? <ol>{b.liste.map((l) => <li key={l}>{l}</li>)}</ol> : <ul>{b.liste.map((l) => <li key={l}>{l}</li>)}</ul>)}
            {b.sekil && <TaktikSekil sekil={SEKILLER[b.sekil]} />}
            {b.not && <p className="not">{b.not}</p>}
            {i === ortaReklam && t.slug !== 'cocuklar-icin-sudoku' && <Reklam yer="icerik" bicim="yatay" dis={{ margin: '36px 0' }} />}
          </section>
        ))}
        {t.slug === 'cocuklar-icin-sudoku' && (
          <section>
            <h2>Yaşa ve sınıfa göre sudoku</h2>
            <ul>{YASLAR.map((yas) => <li key={yas}><Link href={TR_YAS_YOLU[yas]}>{yasOrtak('tr').kisa[yas]}</Link>: {yasMetni('tr', yas).aciklama.split(':')[0]}</li>)}<li><Link href="/okul-oncesi-sudoku">Okul öncesi sudoku</Link>: 5–6 yaş için 4×4, oyna ve yazdır</li>{SINIFLAR.map((x) => <li key={x.no}><Link href={`/${x.slug}`}>{x.no}. sınıf sudoku</Link>: {x.aciklama.split(':')[0]}</li>)}<li><Link href="/sudoku-kitabi">Sudoku kitabı (PDF)</Link></li></ul>
          </section>
        )}
      </article>

      <div className="kart" style={{ marginTop: 40, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', padding: 28 }}>
        <div>
          <b style={{ display: 'block', fontSize: 21, letterSpacing: '-.02em' }}>Şimdi dene.</b>
          <span className="kucuk">{SEVIYE[t.seviye].ad} seviyede bir bulmaca çöz; takılırsan ipucu bu tekniği gösterir.</span>
        </div>
        <Link className="dugme" href={oynaYolu(t.seviye)}>{SEVIYE[t.seviye].ad} sudoku oyna</Link>
      </div>
      {sonraki && (
        <p style={{ marginTop: 28, fontSize: 17 }}>
          <span className="kucuk" style={{ display: 'block', marginBottom: 4 }}>{rehber ? 'Sıradaki yazı' : 'Sıradaki teknik'}</span>
          <Link href={`/sudoku-taktikleri/${sonraki.slug}`} className="bag" style={{ fontSize: 21, fontWeight: 600, whiteSpace: 'normal' }}>{sonraki.baslik}</Link>
        </p>
      )}
      {t.slug !== 'cocuklar-icin-sudoku' && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 56 }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
    </main>
  );
}
