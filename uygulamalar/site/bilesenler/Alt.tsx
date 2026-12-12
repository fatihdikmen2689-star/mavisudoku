import Link from 'next/link';
import { CerezTercihi } from './CerezBandi.tsx';

const SUTUNLAR: [string, [string, string][]][] = [
  ['Oyna', [['Günün sudokusu', '/gunluk'], ['Kolay sudoku', '/oyna/kolay'], ['Zor sudoku', '/oyna/zor'], ['Kazık sudoku', '/kazik-sudoku'], ['Arkadaşınla oyna', '/arkadas']]],
  ['Öğren', [['Sudoku nasıl oynanır', '/taktikler/sudoku-nasil-oynanir'], ['Sudoku kuralları', '/sudoku-kurallari'], ['Çözme yöntemleri', '/taktikler'], ['Sudoku örnekleri', '/sudoku-ornekleri'], ['Sudoku çözücü', '/sudoku-cozucu']]],
  ['Yazdır', [['Sudoku PDF', '/yazdirilabilir'], ['Kolay sudoku PDF', '/yazdirilabilir/kolay-sudoku-pdf'], ['1. sınıf sudoku', '/1-sinif-sudoku'], ['2. sınıf sudoku', '/2-sinif-sudoku'], ['3. sınıf sudoku', '/3-sinif-sudoku']]],
  ['MaviSudoku', [['Blog', '/blog'], ['Puanlama', '/puanlama'], ['Hakkımızda', '/hakkimizda'], ['İletişim', '/iletisim'], ['Mini sudoku 4×4', '/oyna/mini4'], ['Mini sudoku 6×6', '/oyna/mini6']]],
];

export function Alt() {
  return (
    <footer className="alt">
      <div className="kap">
        <p className="alt-not">
          Sudoku (kimi zaman “su doku” diye de yazılır) 9×9 ızgarada her satır, sütun ve kutuya 1’den 9’a kadar rakamları birer kez yerleştirdiğin bir mantık bulmacasıdır. MaviSudoku’da su doku oyna: her bulmacanın tek bir çözümü vardır, hepsi ücretsizdir ve üyelik gerekmez.
        </p>
        <div className="alt-sutunlar">
          {SUTUNLAR.map(([bas, baglar]) => (
            <nav key={bas} aria-label={bas}>
              <b>{bas}</b>
              {baglar.map(([ad, href]) => <Link key={href} href={href}>{ad}</Link>)}
            </nav>
          ))}
        </div>
        <div className="alt-son">
          <span>© {new Date().getFullYear()} MaviSudoku. Tüm hakları saklıdır.</span>
          <nav aria-label="Yasal">
            <Link href="/gizlilik">Gizlilik</Link>
            <Link href="/cerezler">Çerezler</Link>
            <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
            <CerezTercihi />
          </nav>
        </div>
      </div>
    </footer>
  );
}
