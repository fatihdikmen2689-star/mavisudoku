import { Ç } from './Dil.tsx';
import { cevirmen } from '../sunucu/dil.ts';
import { Bag as Link } from './Dil.tsx';
import type { Metadata } from 'next';
import { MiniIzgara } from './MiniIzgara.tsx';
import { PdfFormu } from './PdfFormu.tsx';
import { SayfaBasi, Sss } from './Bolumler.tsx';
import { cocukBulmacalari, gununTohumu } from '../sunucu/yazdir.ts';
import { SINIFLAR, type Sinif } from '../lib/icerik/siniflar.ts';
import { oynaYolu } from '../lib/seviye.ts';
import { yerelMeta } from '../sunucu/meta.ts';

/** Sınıf adlarıyla kurulan başlıklar: her dilde sıra sayısı farklı yazıldığı için tümcenin tamamı çevrilir */
const BASLIK = {
  1: ['1. sınıf sudoku', '1. sınıf sudoku oyna', 'Yazdırılabilir 1. sınıf sudoku (PDF)', '1. sınıf sudoku nasıl oynanır?'],
  2: ['2. sınıf sudoku', '2. sınıf sudoku oyna', 'Yazdırılabilir 2. sınıf sudoku (PDF)', '2. sınıf sudoku nasıl oynanır?'],
  3: ['3. sınıf sudoku', '3. sınıf sudoku oyna', 'Yazdırılabilir 3. sınıf sudoku (PDF)', '3. sınıf sudoku nasıl oynanır?'],
} as const;
export const sinifAdi = (no: 1 | 2 | 3) => BASLIK[no][0];

export const sinifMetaVerisi = (s: Sinif): Promise<Metadata> => yerelMeta({ title: s.baslik, description: s.aciklama, alternates: { canonical: `/${s.slug}` } }, `/${s.slug}`);

/** /1-sinif-sudoku, /2-sinif-sudoku, /3-sinif-sudoku · çocuk sayfası: reklam yok */
export async function SinifSayfasi({ sinif: s }: { sinif: Sinif }) {
  const ç = await cevirmen();
  const tohum = gununTohumu();
  const ornek = cocukBulmacalari(s.boyut, 1, tohum + s.no)[0];
  const pdfBoyut = s.no === 3 ? 9 : s.boyut;
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], [ç('Çocuklar için sudoku'), '/sudoku-taktikleri/cocuklar-icin-sudoku'], [ç(BASLIK[s.no][0]), `/${s.slug}`]]} baslik={ç(BASLIK[s.no][0])} aciklama={ç(s.giris)} />
      </div>
      <section className="kap" style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start', paddingBottom: 40 }}>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <h2 className="h3">{ç(BASLIK[s.no][1])}</h2>
          <p className="kucuk" style={{ margin: '6px 0 18px', fontSize: 15 }}><Ç>Ücretsiz, üyelik gerekmez; telefonda, tablette ve akıllı tahtada çalışır.</Ç></p>
          <div className="izgara-2">
            {s.seviyeler.map((v) => <Link key={v.id} href={oynaYolu(v.id)} className="kart-bag"><b><Ç>{v.ad}</Ç></b><span><Ç>{v.not}</Ç></span></Link>)}
          </div>
        </div>
        {ornek && (
          <figure style={{ margin: 0, width: s.boyut === 4 ? 200 : 240 }}>
            <MiniIzgara bulmaca={ornek.bulmaca} etiket={ç('Örnek bulmaca')} />
            <figcaption className="kucuk" style={{ marginTop: 8 }}><Ç>Örnek bulmaca ·</Ç> <Link href={`/${s.boyut}x${s.boyut}-sudoku-oyna`}><Ç>Ekranda çöz</Ç></Link></figcaption>
          </figure>
        )}
      </section>
      <section className="bolum bolum-gri" style={{ padding: '72px 0' }}>
        <div className="kap-dar">
          <h2 className="h3" style={{ marginBottom: 6 }}>{ç(BASLIK[s.no][2])}</h2>
          <p className="kucuk" style={{ marginBottom: 22, fontSize: 15 }}>{pdfBoyut === 9 ? ç('Büyük kutulu 9×9') : `${pdfBoyut}×${pdfBoyut}`} <Ç>sudoku sayfaları, cevap anahtarıyla. Kolaydan zora sıralı, her gün yenilenir.</Ç></p>
          <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk', sabit: pdfBoyut }} />
        </div>
      </section>
      <section className="kap-dar makale" style={{ paddingTop: 64 }}>
        <h2 style={{ marginTop: 0 }}>{ç(BASLIK[s.no][3])}</h2>
        <ol>{s.adimlar.map((a) => <li key={a}><Ç>{a}</Ç></li>)}</ol>
        <h2><Ç>Öğretmenler ve veliler için</Ç></h2>
        <ul>{s.ipuclari.map((a) => <li key={a}><Ç>{a}</Ç></li>)}</ul>
        <h2><Ç>Diğer sınıflar</Ç></h2>
        <ul>
          {SINIFLAR.filter((x) => x.no !== s.no).map((x) => <li key={x.no}><Link href={`/${x.slug}`}>{ç(BASLIK[x.no][0])}</Link></li>)}
          <li><Link href="/okul-oncesi-sudoku"><Ç>Okul öncesi sudoku</Ç></Link></li>
          <li><Link href="/sudoku-taktikleri/cocuklar-icin-sudoku"><Ç>Çocuklar için sudoku rehberi</Ç></Link></li>
        </ul>
      </section>
      <Sss sorular={s.sss.map((x) => ({ s: ç(x.s), c: ç(x.c) }))} />
    </main>
  );
}
