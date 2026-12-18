import Link from 'next/link';
import type { Metadata } from 'next';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';
import { Oyun } from '../../../bilesenler/Oyun.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { GeriSayim, KisiselDegerler, HaftaTakvimi } from '../../../bilesenler/Canli.tsx';
import { gununBulmacasi } from '../../../sunucu/bulmaca.ts';
import { SiralamaTablosu } from '../../../bilesenler/Siralama.tsx';
import { SEVIYE } from '../../../lib/seviye.ts';
import { uzunTarih, gunAnahtari } from '../../../lib/tarih.ts';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';

export const revalidate = 300;
export const metadata: Metadata = {
  title: 'Günün sudokusu: her gün yeni günlük sudoku',
  description: 'Günün sudokusu: herkes aynı bulmacayı çözer, her gece yarısı yenilenir. Ücretsiz günlük sudoku (su doku) oyna, serini büyüt. Üyelik gerekmez.',
  alternates: { canonical: '/gunluk-sudoku-oyna', languages: dilAlternatifleri({ tur: 'gunluk' }) },
};

const GUNLER: [string, string][] = [['Pazartesi', 'Kolay'], ['Salı', 'Orta'], ['Çarşamba', 'Orta'], ['Perşembe', 'Zor'], ['Cuma', 'Zor'], ['Cumartesi', 'Orta'], ['Pazar', 'Uzman']];

export default function Gunluk() {
  const anahtar = gunAnahtari();
  const b = gununBulmacasi(anahtar);
  return (
    <main className="kap-genis oyun-sayfa" style={{ paddingTop: 40 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap', marginBottom: 28 }}>
        <div>
          <p className="ust-baslik" style={{ fontSize: 15, marginBottom: 0, textTransform: 'capitalize' }}>{uzunTarih(anahtar)} · {SEVIYE[b.seviye].ad} · #{b.no}</p>
          <h1 className="h1" style={{ marginTop: 6 }}>Günün sudokusu</h1>
        </div>
        <p className="kucuk" style={{ fontSize: 15 }}>Yeni bulmacaya <GeriSayim /></p>
      </header>
      <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={`#${b.no}`} seviye={b.seviye} bulmaca={b.bulmaca} cozum={b.cozum} gunluk />

      <section className="kart" style={{ marginTop: 56, maxWidth: 866, padding: 24 }} aria-labelledby="gun-sira">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, padding: '0 10px 8px' }}>
          <h2 id="gun-sira" style={{ fontSize: 21, fontWeight: 700 }}>Bugünün sıralaması</h2>
          <Link href="/sudoku-siralamasi" className="bag" style={{ fontSize: 15 }}>Tümü</Link>
        </div>
        <SiralamaTablosu tur="gun" limit={10} />
      </section>

      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} />

      <section className="mavi-bant" style={{ margin: '72px 0 0' }}>
        <div style={{ flex: '1 1 380px', maxWidth: 460, minWidth: 0 }}>
          <h2 className="h2">Serin.</h2>
          <p className="orta-metin">Her gün günün sudokusunu çözdükçe serin büyür. Bir gün atlarsan sıfırdan başlar.</p>
          <KisiselDegerler />
        </div>
        <div aria-hidden="true" style={{ flex: '0 1 300px', minWidth: 220 }}><HaftaTakvimi /></div>
      </section>

      <section className="makale" style={{ marginTop: 88, maxWidth: 760 }}>
        <h2 style={{ marginTop: 0 }}>Günün sudokusu nedir?</h2>
        <p>Günün sudokusu, o gün herkesin çözdüğü tek bir bulmacadır. Her gece yarısı (Türkiye saati) yenilenir. Bulmacanın tek bir çözümü vardır ve tahmin yürütmeden, yalnızca mantıkla çözülür.</p>
        <h2>Hangi gün hangi zorluk?</h2>
        <p>Hafta başı daha kolay, hafta sonuna doğru daha zor bulmacalar gelir:</p>
        <table>
          <thead><tr><th>Gün</th><th>Seviye</th></tr></thead>
          <tbody>{GUNLER.map(([g, s]) => <tr key={g}><td>{g}</td><td>{s}</td></tr>)}</tbody>
        </table>
        <p>Bugünkü bulmaca sana kolay ya da zor geldiyse <Link href="/sudoku-seviyeleri">seviyeler</Link> sayfasından istediğin zorlukta yeni bir sudoku açabilirsin.</p>
      </section>
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 64 }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Günün sudokusu', '/gunluk-sudoku-oyna']])) }} />
    </main>
  );
}
