import Link from 'next/link';
import type { Metadata } from 'next';
import { YAZILAR, ONE_CIKAN, KONULAR, type Yazi } from '../../../lib/blog.ts';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';

export const metadata: Metadata = {
  title: 'Sudoku blogu: rehberler, teknikler ve ipuçları',
  description: 'Sudoku (su doku) üzerine yazılar: sudokunun tarihi, çözme teknikleri, çocuklarla sudoku, not alma ve daha hızlı çözmek için ipuçları.',
  alternates: { canonical: '/sudoku-blog' },
};

function Kapak({ y, buyuk = false }: { y: Yazi; buyuk?: boolean }) {
  if (y.kapakResmi) {
    return <span className="blog-kapak" aria-hidden="true" style={{ aspectRatio: '1200 / 630', borderRadius: buyuk ? 28 : undefined, padding: 0, overflow: 'hidden', background: '#fff' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={y.kapakResmi} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </span>;
  }
  return (
    <span className="blog-kapak" aria-hidden="true" style={{ background: y.zemin, aspectRatio: buyuk ? '16 / 9' : undefined, borderRadius: buyuk ? 28 : undefined }}>
      <span style={{ fontSize: buyuk ? 120 : 64, fontWeight: 700, letterSpacing: '-.04em', color: '#0066D6', whiteSpace: 'pre-line', textAlign: 'center', lineHeight: 1 }}>{y.simge}</span>
    </span>
  );
}

export default async function Blog({ searchParams }: { searchParams: Promise<{ konu?: string }> }) {
  const { konu } = await searchParams;
  const secili = KONULAR.find((k) => k === konu);
  const one = YAZILAR.find((y) => y.t.slug === ONE_CIKAN)!;
  const liste = YAZILAR.filter((y) => y !== one && (!secili || y.konu === secili));
  return (
    <main className="kap-genis" style={{ padding: '64px 28px 96px' }}>
      <header className="blog-bas">
        <div>
          <h1 className="dev" style={{ fontSize: 'clamp(44px, 6vw, 64px)' }}>Sudoku blogu.</h1>
          <p className="orta-metin" style={{ marginTop: 10 }}>Sudoku üzerine yazılar, teknikler ve ipuçları.</p>
        </div>
        <nav aria-label="Konular" className="seviye-sekme blog-konular">
          <Link href="/sudoku-blog" aria-current={!secili ? 'page' : undefined}>Tümü</Link>
          {KONULAR.map((k) => <Link key={k} href={`/sudoku-blog?konu=${encodeURIComponent(k)}`} aria-current={secili === k ? 'page' : undefined}>{k}</Link>)}
        </nav>
      </header>

      {!secili && (
        <Link href={one.adres} className="blog-kart blog-one">
          <span className="blog-one-kapak"><Kapak y={one} buyuk /></span>
          <span className="blog-one-metin">
            <span className="bk-ust" style={{ display: 'block', marginBottom: 10 }}>Öne çıkan · {one.dakika} dk okuma</span>
            <span className="h2" style={{ display: 'block', fontSize: 'clamp(28px, 3.6vw, 40px)', lineHeight: 1.1 }}>{one.t.baslik}</span>
            <span className="orta-metin" style={{ display: 'block', marginTop: 14, fontSize: 18 }}>{one.t.ozet}</span>
          </span>
        </Link>
      )}

      <div className="blog-izgara">
        {liste.map((y) => (
          <Link key={y.t.slug} href={y.adres} className="blog-kart gorun">
            <Kapak y={y} />
            <span className="bk-ust blog-konu">{y.konu} · {y.dakika} dk</span>
            <b>{y.t.baslik}</b>
          </Link>
        ))}
      </div>
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Blog', '/sudoku-blog']])) }} />
    </main>
  );
}
