import type { Metadata } from 'next';
import Link from 'next/link';
import { SiralamaTablosu } from '../../../bilesenler/Siralama.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';

export const metadata: Metadata = {
  title: 'Sudoku sıralaması: bugünün, haftanın ve tüm zamanların en iyileri',
  description: 'MaviSudoku sıralaması: günün sudokusunu en yüksek puanla çözenler, haftanın ve tüm zamanların en çok puan toplayan oyuncuları.',
  alternates: { canonical: '/sudoku-siralamasi' },
};

export default function Siralama() {
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Sıralama', '/sudoku-siralamasi']]} baslik="Sudoku sıralaması."
        aciklama="Hafta ve tüm zamanlar: çözülen bütün bulmacaların toplam puanı. Bugün: günün sudokusunu en yüksek puanla çözenler." />
      <div className="sira-izgara">
        <div className="kart sira-ana"><SiralamaTablosu tur="hafta" sekmeli limit={50} /></div>
        <aside className="sira-yan">
          <section className="kart sira-puan">
            <h2>Puan nasıl hesaplanır?</h2>
            <ol>
              <li><b>Seviye</b><span>Zor bulmaca daha çok puan getirir.</span></li>
              <li><b>Süre</b><span>Hedef süreden hızlı bitirirsen puan artar.</span></li>
              <li><b>Hata ve ipucu</b><span>Her biri puanı biraz düşürür.</span></li>
              <li><b>İlk çözüm</b><span>Her bulmacada yalnızca ilk çözümün sayılır.</span></li>
            </ol>
            <Link href="/puanlama" className="bag" style={{ fontSize: 14 }}>Puanlama nasıl çalışır?</Link>
          </section>
          <section className="sira-gir">
            <p className="bk-ust">Günün sudokusu</p>
            <h2>Listeye gir.</h2>
            <p>Günün sudokusunu çöz, puanın yazılsın.</p>
            <Link href="/gunluk-sudoku-oyna" className="dugme dugme-beyaz dugme-kucuk">Günün sudokusu</Link>
          </section>
          <Reklam yer="yan" bicim="kare" />
        </aside>
      </div>
    </main>
  );
}
