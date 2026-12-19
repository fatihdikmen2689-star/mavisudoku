import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import type { Metadata } from 'next';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import { SiralamaSayfasi } from '../../../bilesenler/SiralamaSayfasi.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';

export const generateMetadata = () => yerelMeta({
  title: 'Sudoku sıralaması: bugünün, haftanın ve tüm zamanların en iyileri',
  description: 'MaviSudoku sıralaması: günün sudokusunu en yüksek puanla çözenler, haftanın ve tüm zamanların en çok puan toplayan oyuncuları.',
  alternates: { canonical: '/sudoku-siralamasi' },
}, '/sudoku-siralamasi');

export default async function Siralama() {
  const ç = await cevirmen();
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], [ç('Sıralama'), '/sudoku-siralamasi']]} baslik={ç('Sudoku sıralaması.')}
        aciklama={ç('Hafta ve tüm zamanlar: çözülen bütün bulmacaların toplam puanı. Bugün: günün sudokusunu en yüksek puanla çözenler. Mücadele: en çok karşılaşma kazananlar.')} />
      <SiralamaSayfasi yan={<>
          <section className="kart sira-puan">
            <h2><Ç>Puan nasıl hesaplanır?</Ç></h2>
            <ol>
              <li><b><Ç>Seviye</Ç></b><span><Ç>Zor bulmaca daha çok puan getirir.</Ç></span></li>
              <li><b><Ç>Süre</Ç></b><span><Ç>Hedef süreden hızlı bitirirsen puan artar.</Ç></span></li>
              <li><b><Ç>Hata ve ipucu</Ç></b><span><Ç>Her biri puanı biraz düşürür.</Ç></span></li>
              <li><b><Ç>İlk çözüm</Ç></b><span><Ç>Her bulmacada yalnızca ilk çözümün sayılır.</Ç></span></li>
            </ol>
            <Link href="/puanlama" className="bag" style={{ fontSize: 14 }}><Ç>Puanlama nasıl çalışır?</Ç></Link>
          </section>
          <section className="sira-gir">
            <p className="bk-ust"><Ç>Günün sudokusu</Ç></p>
            <h2><Ç>Listeye gir.</Ç></h2>
            <p><Ç>Günün sudokusunu çöz, puanın yazılsın.</Ç></p>
            <Link href="/gunluk-sudoku-oyna" className="dugme dugme-beyaz dugme-kucuk"><Ç>Günün sudokusu</Ç></Link>
          </section>
          <Reklam yer="yan" bicim="kare" />
      </>} />
    </main>
  );
}
