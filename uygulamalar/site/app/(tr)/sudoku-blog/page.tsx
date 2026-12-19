import { Ç } from '../../../bilesenler/Dil.tsx';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import { yerelMeta } from '../../../sunucu/meta.ts';
import { cevirmen, dilAl } from '../../../sunucu/dil.ts';
import { icerik } from '../../../lib/dil/icerik.ts';
import { blogCevrildiMi, yerelAdres } from '../../../lib/dil/yollar.ts';
import { YAZILAR, ONE_CIKAN, KONULAR, type Yazi } from '../../../lib/blog.ts';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';

export const generateMetadata = () => yerelMeta({
  title: 'Sudoku blogu: rehberler, teknikler ve ipuçları',
  description: 'Sudoku (su doku) üzerine yazılar: sudokunun tarihi, çözme teknikleri, çocuklarla sudoku, not alma ve daha hızlı çözmek için ipuçları.',
  alternates: { canonical: '/sudoku-blog' },
}, '/sudoku-blog');

function Kapak({ y, buyuk = false }: { y: Yazi; buyuk?: boolean }) {
  if (y.kapakResmi) {
    return <span className="blog-kapak" aria-hidden="true" style={{ aspectRatio: '1200 / 630', borderRadius: buyuk ? 28 : undefined, padding: 0, overflow: 'hidden', background: '#fff' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={y.kapakResmi} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </span>;
  }
  return (
    <span className="blog-kapak" aria-hidden="true" style={{ background: y.zemin, aspectRatio: buyuk ? '16 / 9' : undefined, borderRadius: buyuk ? 28 : undefined }}>
      <span style={{ fontSize: buyuk ? 120 : 64, fontWeight: 700, letterSpacing: '-.04em', color: '#0066D6', whiteSpace: 'pre-line', textAlign: 'center', lineHeight: 1 }}><Ç>{y.simge}</Ç></span>
    </span>
  );
}

export default async function Blog({ searchParams }: { searchParams: Promise<{ konu?: string }> }) {
  const { konu } = await searchParams;
  const secili = KONULAR.find((k) => k === konu);
  const dil = await dilAl();
  const ç = await cevirmen();
  const c = dil === 'tr' ? null : icerik(dil)!;
  // Yabancı dilde yalnız o dile çevrilmiş yazılar; taktik ve rehber yazılarının başlığı dilin içerik paketinden
  const yazilar: Yazi[] = dil === 'tr' ? YAZILAR : YAZILAR.flatMap((y) => {
    if (y.konu === 'Yazı') return blogCevrildiMi(dil, y.t.slug) ? [{ ...y, t: { ...y.t, baslik: ç(y.t.baslik), ozet: ç(y.t.ozet) } }] : [];
    const p = y.t.slug === 'cocuklar-icin-sudoku' ? c!.cocuk.yazi : c!.yazilar[y.t.slug];
    return p ? [{ ...y, t: { ...y.t, baslik: p.baslik, ozet: p.ozet } }] : [];
  });
  const one = yazilar.find((y) => y.t.slug === ONE_CIKAN) ?? yazilar[0];
  const liste = yazilar.filter((y) => y !== one && (!secili || y.konu === secili));
  return (
    <main className="kap-genis" style={{ padding: '64px 28px 96px' }}>
      <header className="blog-bas">
        <div>
          <h1 className="dev" style={{ fontSize: 'clamp(44px, 6vw, 64px)' }}><Ç>Sudoku blogu.</Ç></h1>
          <p className="orta-metin" style={{ marginTop: 10 }}><Ç>Sudoku üzerine yazılar, teknikler ve ipuçları.</Ç></p>
        </div>
        <nav aria-label={ç('Konular')} className="seviye-sekme blog-konular">
          <Link href="/sudoku-blog" aria-current={!secili ? 'page' : undefined}><Ç>Tümü</Ç></Link>
          {KONULAR.map((k) => <Link key={k} href={`/sudoku-blog?konu=${encodeURIComponent(k)}`} aria-current={secili === k ? 'page' : undefined}><Ç>{k}</Ç></Link>)}
        </nav>
      </header>

      {!secili && one && (
        <Link href={one.adres} className="blog-kart blog-one">
          <span className="blog-one-kapak"><Kapak y={one} buyuk /></span>
          <span className="blog-one-metin">
            <span className="bk-ust" style={{ display: 'block', marginBottom: 10 }}>{ç('Öne çıkan · {0} dk okuma', one.dakika)}</span>
            <span className="h2" style={{ display: 'block', fontSize: 'clamp(28px, 3.6vw, 40px)', lineHeight: 1.1 }}>{one.t.baslik}</span>
            <span className="orta-metin" style={{ display: 'block', marginTop: 14, fontSize: 18 }}>{one.t.ozet}</span>
          </span>
        </Link>
      )}

      <div className="blog-izgara">
        {liste.map((y) => (
          <Link key={y.t.slug} href={y.adres} className="blog-kart gorun">
            <Kapak y={y} />
            <span className="bk-ust blog-konu"><Ç>{y.konu}</Ç> · {ç('{0} dk', y.dakika)}</span>
            <b>{y.t.baslik}</b>
          </Link>
        ))}
      </div>
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', dil === 'tr' ? '/' : `/${dil}`], ['Blog', yerelAdres(dil, '/sudoku-blog')]])) }} />
    </main>
  );
}
