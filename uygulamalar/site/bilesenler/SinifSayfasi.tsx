import Link from 'next/link';
import type { Metadata } from 'next';
import { MiniIzgara } from './MiniIzgara.tsx';
import { PdfFormu } from './PdfFormu.tsx';
import { SayfaBasi, Sss } from './Bolumler.tsx';
import { cocukBulmacalari, gununTohumu } from '../sunucu/yazdir.ts';
import { SINIFLAR, type Sinif } from '../lib/icerik/siniflar.ts';
import { oynaYolu } from '../lib/seviye.ts';

export const sinifMetaVerisi = (s: Sinif): Metadata => ({ title: s.baslik, description: s.aciklama, alternates: { canonical: `/${s.slug}` } });

/** /1-sinif-sudoku, /2-sinif-sudoku, /3-sinif-sudoku · çocuk sayfası: reklam yok */
export function SinifSayfasi({ sinif: s }: { sinif: Sinif }) {
  const tohum = gununTohumu();
  const ornek = cocukBulmacalari(s.boyut, 1, tohum + s.no)[0];
  const pdfBoyut = s.no === 3 ? 9 : s.boyut;
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Çocuklar için sudoku', '/sudoku-taktikleri/cocuklar-icin-sudoku'], [`${s.no}. sınıf sudoku`, `/${s.slug}`]]} baslik={`${s.no}. sınıf sudoku`} aciklama={s.giris} />
      </div>
      <section className="kap" style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start', paddingBottom: 40 }}>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <h2 className="h3">{s.no}. sınıf sudoku oyna</h2>
          <p className="kucuk" style={{ margin: '6px 0 18px', fontSize: 15 }}>Ücretsiz, üyelik gerekmez; telefonda, tablette ve akıllı tahtada çalışır.</p>
          <div className="izgara-2">
            {s.seviyeler.map((v) => <Link key={v.id} href={oynaYolu(v.id)} className="kart-bag"><b>{v.ad}</b><span>{v.not}</span></Link>)}
          </div>
        </div>
        {ornek && (
          <figure style={{ margin: 0, width: s.boyut === 4 ? 200 : 240 }}>
            <MiniIzgara bulmaca={ornek.bulmaca} etiket="Örnek bulmaca" />
            <figcaption className="kucuk" style={{ marginTop: 8 }}>Örnek bulmaca · <Link href={`/${s.boyut}x${s.boyut}-sudoku-oyna`}>Ekranda çöz</Link></figcaption>
          </figure>
        )}
      </section>
      <section className="bolum bolum-gri" style={{ padding: '72px 0' }}>
        <div className="kap-dar">
          <h2 className="h3" style={{ marginBottom: 6 }}>Yazdırılabilir {s.no}. sınıf sudoku (PDF)</h2>
          <p className="kucuk" style={{ marginBottom: 22, fontSize: 15 }}>{pdfBoyut === 9 ? 'Büyük kutulu 9×9' : `${pdfBoyut}×${pdfBoyut}`} sudoku sayfaları, cevap anahtarıyla. Kolaydan zora sıralı, her gün yenilenir.</p>
          <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk', sabit: pdfBoyut }} />
        </div>
      </section>
      <section className="kap-dar makale" style={{ paddingTop: 64 }}>
        <h2 style={{ marginTop: 0 }}>{s.no}. sınıf sudoku nasıl oynanır?</h2>
        <ol>{s.adimlar.map((a) => <li key={a}>{a}</li>)}</ol>
        <h2>Öğretmenler ve veliler için</h2>
        <ul>{s.ipuclari.map((a) => <li key={a}>{a}</li>)}</ul>
        <h2>Diğer sınıflar</h2>
        <ul>
          {SINIFLAR.filter((x) => x.no !== s.no).map((x) => <li key={x.no}><Link href={`/${x.slug}`}>{x.no}. sınıf sudoku</Link></li>)}
          <li><Link href="/okul-oncesi-sudoku">Okul öncesi sudoku</Link></li>
          <li><Link href="/sudoku-taktikleri/cocuklar-icin-sudoku">Çocuklar için sudoku rehberi</Link></li>
        </ul>
      </section>
      <Sss sorular={s.sss} />
    </main>
  );
}
