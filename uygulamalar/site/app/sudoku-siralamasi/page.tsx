import type { Metadata } from 'next';
import Link from 'next/link';
import { SiralamaTablosu } from '../../bilesenler/Siralama.tsx';
import { SayfaBasi } from '../../bilesenler/Bolumler.tsx';
import { Reklam } from '../../bilesenler/Reklam.tsx';

export const metadata: Metadata = {
  title: 'Sudoku sıralaması: bugünün, haftanın ve tüm zamanların en iyileri',
  description: 'MaviSudoku sıralaması: günün sudokusunu en yüksek puanla çözenler, haftanın ve tüm zamanların en çok puan toplayan oyuncuları.',
  alternates: { canonical: '/sudoku-siralamasi' },
};

export default function Siralama() {
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Sıralama', '/sudoku-siralamasi']]} baslik="Sıralama."
        aciklama="Hafta ve tüm zamanlar: çözülen bütün bulmacaların toplam puanı. Bugün: günün sudokusunu en yüksek puanla çözenler." />
      <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="kart" style={{ flex: '1 1 520px', minWidth: 0, padding: 24 }}><SiralamaTablosu tur="hafta" sekmeli limit={50} /></div>
        <aside style={{ flex: '0 1 300px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="makale" style={{ fontSize: 15 }}>
            <h2 style={{ marginTop: 0, fontSize: 21 }}>Puan nasıl hesaplanır?</h2>
            <p>Puan seviyeye ve süreye göre kazanılır. Hedef süreden hızlı bitirirsen artar; her hata ve ipucu biraz düşürür. Her bulmacada yalnızca ilk çözümün sayılır.</p>
            <p><Link href="/puanlama">Puanlama nasıl çalışır?</Link> · <Link href="/gunluk-sudoku-oyna">Günün sudokusunu çöz</Link></p>
          </div>
          <Reklam yer="yan" bicim="kare" />
        </aside>
      </div>
    </main>
  );
}
