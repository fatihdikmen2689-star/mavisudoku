import { Ç } from '../../../../bilesenler/Dil.tsx';
import { cevirmen, dilAl } from '../../../../sunucu/dil.ts';
import { yerelMeta } from '../../../../sunucu/meta.ts';
import { DIL, type Dil } from '../../../../lib/dil/ayar.ts';
import { blogCevrildiMi, yol } from '../../../../lib/dil/yollar.ts';
import { Bag as Link } from '../../../../bilesenler/Dil.tsx';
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

const tarihMetni = (t: string, yerel = 'tr-TR') => new Date(t + 'T12:00:00Z').toLocaleDateString(yerel, { day: 'numeric', month: 'long', year: 'numeric' });
/** Yabancı dilde sıradaki yazı: o dile çevrilmiş olanlardan */
const dildeki = (dil: Dil) => BLOG_YAZILARI.filter((x) => dil === 'tr' || blogCevrildiMi(dil, x.slug));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const y = blogYazisiBul((await params).slug);
  if (!y) return {};
  const ç = await cevirmen();
  const baslik = ç(y.seoBaslik ?? y.baslik);
  const m = await yerelMeta({ title: y.seoBaslik ?? y.baslik, description: y.ozet, alternates: { canonical: `/blog/${y.slug}` } }, `/blog/${y.slug}`);
  return { ...m, openGraph: { ...m.openGraph, type: 'article', title: baslik, description: ç(y.ozet), publishedTime: y.tarih, images: [{ url: fotoAdresi(y.foto, 1200, 630), width: 1200, height: 630, alt: ç(y.foto.alt) }] } };
}

export default async function BlogYazisiSayfasi({ params }: { params: Promise<{ slug: string }> }) {
  const ç = await cevirmen();
  const y = blogYazisiBul((await params).slug);
  if (!y) notFound();
  const dil = await dilAl();
  const liste = dildeki(dil);
  const sira = liste.indexOf(y);
  const sonraki = liste[(sira + 1) % liste.length];
  const adres = `${siteKokAdresi()}${yol(dil, { tur: 'blog', slug: y.slug })}`;
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: ç(y.baslik), description: ç(y.ozet), inLanguage: DIL[dil].hreflang, datePublished: y.tarih, dateModified: y.tarih, image: fotoAdresi(y.foto, 1200, 630), mainEntityOfPage: adres, author: kurumVerisi(), publisher: kurumVerisi() };
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Blog', '/sudoku-blog'], [ç(y.kisaAd), `/blog/${y.slug}`]]} ust={tarihMetni(y.tarih, DIL[dil].yerel)} baslik={ç(y.baslik)} />
      <figure className="blog-foto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fotoAdresi(y.foto, 1600, 900)} srcSet={`${fotoAdresi(y.foto, 800, 450)} 800w, ${fotoAdresi(y.foto, 1600, 900)} 1600w`} sizes="(max-width: 760px) 100vw, 760px" alt={ç(y.foto.alt)} width={1600} height={900} />
        <figcaption><Ç>Fotoğraf:</Ç> <a href={`${y.foto.sayfa}?utm_source=mavisudoku&utm_medium=referral`} target="_blank" rel="noopener noreferrer"><Ç>{y.foto.yazar}</Ç></a> / <a href="https://unsplash.com/?utm_source=mavisudoku&utm_medium=referral" target="_blank" rel="noopener noreferrer"><Ç>Unsplash</Ç></a></figcaption>
      </figure>
      <article className="makale">
        <p className="giris-metni"><Ç>{y.giris}</Ç></p>
        {y.bolumler.map((b, i) => (
          <section key={i}>
            {b.baslik && <h2><Ç>{b.baslik}</Ç></h2>}
            {b.paragraflar?.map((p, j) => <p key={j}><Ç>{p}</Ç></p>)}
            {b.liste && (b.numarali ? <ol>{b.liste.map((l) => <li key={l}><Ç>{l}</Ç></li>)}</ol> : <ul>{b.liste.map((l) => <li key={l}><Ç>{l}</Ç></li>)}</ul>)}
            {b.gorsel && <TaktikSekil sekil={blogGorseli(b.gorsel, b.gorselAciklama && ç(b.gorselAciklama))} />}
            {b.not && <p className="not"><Ç>{b.not}</Ç></p>}
            {i === 1 && <Reklam yer="icerik" bicim="yatay" dis={{ margin: '36px 0' }} />}
          </section>
        ))}
        {y.kaynaklar && (
          <section>
            <h2><Ç>Kaynaklar</Ç></h2>
            <ul>{y.kaynaklar.map(([ad, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer"><Ç>{ad}</Ç></a></li>)}</ul>
          </section>
        )}
      </article>

      <div className="kart" style={{ marginTop: 40, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', padding: 28 }}>
        <div>
          <b style={{ display: 'block', fontSize: 21, letterSpacing: '-.02em' }}><Ç>Şimdi bir bulmaca çöz.</Ç></b>
          <span className="kucuk"><Ç>Ücretsiz, üyelik gerekmez. Her gün yeni bir günün sudokusu.</Ç></span>
        </div>
        <Link className="dugme" href={oynaYolu(y.seviye)}>{ç('{0} sudoku oyna', ç(SEVIYE[y.seviye].ad))}</Link>
      </div>
      {sonraki && sonraki !== y && (
        <p style={{ marginTop: 28, fontSize: 17 }}>
          <span className="kucuk" style={{ display: 'block', marginBottom: 4 }}><Ç>Sıradaki yazı</Ç></span>
          <Link href={`/blog/${sonraki.slug}`} className="bag" style={{ fontSize: 21, fontWeight: 600, whiteSpace: 'normal' }}><Ç>{sonraki.baslik}</Ç></Link>
        </p>
      )}
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 56 }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
    </main>
  );
}
