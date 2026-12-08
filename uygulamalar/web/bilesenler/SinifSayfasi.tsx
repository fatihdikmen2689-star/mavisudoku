import Link from 'next/link';
import type { Metadata } from 'next';
import { Maskot } from './Maskot.tsx';
import { UstMenu } from './UstMenu.tsx';
import { MiniIzgara } from './MiniIzgara.tsx';
import { mevcutOyuncu } from '../sunucu/istek.ts';
import { cocukBulmacalari, gununTohumu } from '../sunucu/yazdir.ts';
import { SINIFLAR, type Sinif } from '../lib/siniflar.ts';
import { yolVerisi, ldMetni } from '../lib/seo.ts';

export const sinifMetaVerisi = (s: Sinif): Metadata => ({ title: s.baslik, description: s.aciklama, alternates: { canonical: `/${s.slug}` } });

/** /1-sinif-sudoku, /2-sinif-sudoku, /3-sinif-sudoku */
export async function SinifSayfasi({ sinif: s }: { sinif: Sinif }) {
  const tohum = gununTohumu();
  const ornek = cocukBulmacalari(s.boyut, 1, tohum + s.no)[0];
  const pdfBoyut = s.no === 3 ? 9 : s.boyut;
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} />
      <main className="sayfa iki-sutun" style={{ gap: 28 }}>
        <div className="ana-sutun">
          <nav aria-label="Konum" style={{ fontSize: 14, color: 'var(--soluk)' }}><Link href="/">Ana sayfa</Link> › <Link href="/taktikler/cocuklar-icin-sudoku">Çocuklar için sudoku</Link> › {s.no}. sınıf</nav>
          <header>
            <Maskot hal="mutlu" boyut={72} className="baslik-maskot" />
            <h1 style={{ margin: '6px 0 10px', fontSize: 34, lineHeight: 1.15, fontWeight: 700, color: 'var(--lacivert)' }}>{s.no}. sınıf sudoku</h1>
            <p style={{ margin: 0, fontSize: 17, color: '#3B4A60', maxWidth: 640 }}>{s.giris}</p>
          </header>

          <section className="kart" aria-labelledby="oyna-b">
            <h2 id="oyna-b">{s.no}. sınıf sudoku oyna</h2>
            <p className="kart-alt">Ücretsiz, üyelik gerekmez; telefonda, tablette ve akıllı tahtada çalışır.</p>
            <div className="secim-izgara">
              {s.seviyeler.map((v) => (
                <Link key={v.id} href={`/oyna/${v.id}`} className="secim" style={{ textDecoration: 'none' }}>
                  <b>{v.ad}</b>
                  <span>{v.not}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="kart" aria-labelledby="nasil-b">
            <h2 id="nasil-b">{s.no}. sınıf sudoku nasıl oynanır?</h2>
            <ol style={{ margin: 0, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 15.5, lineHeight: 1.6 }}>
              {s.adimlar.map((a) => <li key={a}>{a}</li>)}
            </ol>
          </section>

          <section className="kart" aria-labelledby="yazdir-b">
            <h2 id="yazdir-b">Yazdırılabilir {s.no}. sınıf sudoku (PDF)</h2>
            <p style={{ margin: '0 0 12px', fontSize: 15.5, lineHeight: 1.6 }}>Sınıfta ya da evde kâğıt üzerinde çözmek için {pdfBoyut === 9 ? 'büyük kutulu 9×9' : `${pdfBoyut}×${pdfBoyut}`} sudoku sayfalarını cevap anahtarıyla indirin. Bulmacalar kolaydan zora sıralı ve her gün yenilenir.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a className="ana-btn" href={`/api/yazdir?boyut=${pdfBoyut}&adet=6&tohum=${tohum}`}>PDF&apos;i indir</a>
              <Link className="ikincil-btn" href="/yazdirilabilir" style={{ minHeight: 56 }}>Diğer boyutlar ve seviyeler</Link>
            </div>
          </section>

          <section className="kart" aria-labelledby="ogretmen-b">
            <h2 id="ogretmen-b">Öğretmenler ve veliler için</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 15.5, lineHeight: 1.6 }}>
              {s.ipuclari.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </section>

          <section className="kart sss" aria-labelledby="sss-b">
            <h2 id="sss-b">Sık sorulan sorular</h2>
            {s.sss.map((x) => (
              <details key={x.s}><summary>{x.s}</summary><p>{x.c}</p></details>
            ))}
          </section>
        </div>
        <aside className="yan-sutun">
          {ornek && (
            <section className="kart" style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
              <h2 style={{ alignSelf: 'flex-start' }}>Örnek bulmaca</h2>
              <MiniIzgara bulmaca={ornek.bulmaca} boyut={s.boyut === 4 ? 180 : 220} />
              <Link className="ikincil-btn" href={`/oyna/mini${s.boyut}`} style={{ width: '100%' }}>Ekranda çöz</Link>
            </section>
          )}
          <section className="kart">
            <h2>Diğer sınıflar</h2>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SINIFLAR.filter((x) => x.no !== s.no).map((x) => <li key={x.no}><Link href={`/${x.slug}`}>{x.no}. sınıf sudoku</Link></li>)}
              <li><Link href="/taktikler/cocuklar-icin-sudoku">Çocuklar için sudoku rehberi</Link></li>
            </ul>
          </section>
        </aside>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Çocuklar için sudoku', '/taktikler/cocuklar-icin-sudoku'], [`${s.no}. sınıf sudoku`, `/${s.slug}`]])) }} />
    </>
  );
}
