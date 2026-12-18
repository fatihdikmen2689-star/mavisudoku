import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BLOG_YAZILARI, blogYazisiBul, fotoAdresi } from '../../../../lib/icerik/blog-yazilari.ts';
import { blogGorseli } from '../../../../lib/blog-gorsel.ts';
import { SEVIYE, oynaYolu } from '../../../../lib/seviye.ts';
import { ldMetni, kurumVerisi, siteKokAdresi } from '../../../../lib/icerik/seo.ts';
import { SayfaBasi } from '../../../../bilesenler/Bolumler.tsx';
import { TaktikSekil } from '../../../../bilesenler/TaktikSekil.tsx';
import { Reklam } from '../../../../bilesenler/Reklam.tsx';

export const generateStaticParams = () => BLOG_YAZILARI.map((y) => ({ slug: y.slug }));
export const dynamicParams = false;

const tarihMetni = (t: string) => new Date(t + 'T12:00:00Z').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const y = blogYazisiBul((await params).slug);
  if (!y) return {};
  const baslik = y.seoBaslik ?? y.baslik;
  return { title: baslik, description: y.ozet, alternates: { canonical: `/blog/${y.slug}` }, openGraph: { type: 'article', title: baslik, description: y.ozet, publishedTime: y.tarih, images: [{ url: fotoAdresi(y.foto, 1200, 630), width: 1200, height: 630, alt: y.foto.alt }] } };
}

export default async function BlogYazisiSayfasi({ params }: { params: Promise<{ slug: string }> }) {
  const y = blogYazisiBul((await params).slug);
  if (!y) notFound();
  const sira = BLOG_YAZILARI.indexOf(y);
  const sonraki = BLOG_YAZILARI[(sira + 1) % BLOG_YAZILARI.length];
  const adres = `${siteKokAdresi()}/blog/${y.slug}`;
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: y.baslik, description: y.ozet, inLanguage: 'tr', datePublished: y.tarih, dateModified: y.tarih, image: fotoAdresi(y.foto, 1200, 630), mainEntityOfPage: adres, author: kurumVerisi(), publisher: kurumVerisi() };
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Blog', '/sudoku-blog'], [y.kisaAd, `/blog/${y.slug}`]]} ust={tarihMetni(y.tarih)} baslik={y.baslik} />
      <figure className="blog-foto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fotoAdresi(y.foto, 1600, 900)} srcSet={`${fotoAdresi(y.foto, 800, 450)} 800w, ${fotoAdresi(y.foto, 1600, 900)} 1600w`} sizes="(max-width: 760px) 100vw, 760px" alt={y.foto.alt} width={1600} height={900} />
        <figcaption>Fotoğraf: <a href={`${y.foto.sayfa}?utm_source=mavisudoku&utm_medium=referral`} target="_blank" rel="noopener noreferrer">{y.foto.yazar}</a> / <a href="https://unsplash.com/?utm_source=mavisudoku&utm_medium=referral" target="_blank" rel="noopener noreferrer">Unsplash</a></figcaption>
      </figure>
      <article className="makale">
        <p className="giris-metni">{y.giris}</p>
        {y.bolumler.map((b, i) => (
          <section key={i}>
            {b.baslik && <h2>{b.baslik}</h2>}
            {b.paragraflar?.map((p, j) => <p key={j}>{p}</p>)}
            {b.liste && (b.numarali ? <ol>{b.liste.map((l) => <li key={l}>{l}</li>)}</ol> : <ul>{b.liste.map((l) => <li key={l}>{l}</li>)}</ul>)}
            {b.gorsel && <TaktikSekil sekil={blogGorseli(b.gorsel, b.gorselAciklama)} />}
            {b.not && <p className="not">{b.not}</p>}
            {i === 1 && <Reklam yer="icerik" bicim="yatay" dis={{ margin: '36px 0' }} />}
          </section>
        ))}
        {y.kaynaklar && (
          <section>
            <h2>Kaynaklar</h2>
            <ul>{y.kaynaklar.map(([ad, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{ad}</a></li>)}</ul>
          </section>
        )}
      </article>

      <div className="kart" style={{ marginTop: 40, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', padding: 28 }}>
        <div>
          <b style={{ display: 'block', fontSize: 21, letterSpacing: '-.02em' }}>Şimdi bir bulmaca çöz.</b>
          <span className="kucuk">Ücretsiz, üyelik gerekmez. Her gün yeni bir günün sudokusu.</span>
        </div>
        <Link className="dugme" href={oynaYolu(y.seviye)}>{SEVIYE[y.seviye].ad} sudoku oyna</Link>
      </div>
      {sonraki && sonraki !== y && (
        <p style={{ marginTop: 28, fontSize: 17 }}>
          <span className="kucuk" style={{ display: 'block', marginBottom: 4 }}>Sıradaki yazı</span>
          <Link href={`/blog/${sonraki.slug}`} className="bag" style={{ fontSize: 21, fontWeight: 600, whiteSpace: 'normal' }}>{sonraki.baslik}</Link>
        </p>
      )}
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 56 }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
    </main>
  );
}
