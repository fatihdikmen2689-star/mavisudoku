import Link from 'next/link';
import { UstBaglantilar, MobilMenu } from './UstBaglantilar.tsx';
import { UstHesap } from './Siralama.tsx';
import { Logo } from './Logo.tsx';
import { UstGizle } from './UstGizle.tsx';

export { Logo };

export const MENU: [string, string][] = [
  ['Oyna', '/'],
  ['Günlük', '/gunluk-sudoku-oyna'],
  ['Arkadaşla oyna', '/arkadasinla-sudoku-oyna'],
  ['Sıralama', '/sudoku-siralamasi'],
  ['Öğren', '/sudoku-taktikleri'],
  ['Yazdır', '/yazdirilabilir-sudoku'],
  ['Blog', '/sudoku-blog'],
];

/** Sayfanın üstünde yapışık, buzlu cam menü */
export function Ust() {
  return (
    <header className="ust">
      <div className="ust-ic">
        <Link href="/" className="logo" aria-label="MaviSudoku ana sayfa"><Logo boyut={22} />MaviSudoku</Link>
        <UstBaglantilar menu={MENU} />
        <div className="ust-sag">
          <UstHesap />
          <MobilMenu menu={MENU} />
        </div>
      </div>
      <UstGizle />
    </header>
  );
}
