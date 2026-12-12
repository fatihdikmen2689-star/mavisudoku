import Link from 'next/link';
import { UstBaglantilar, MobilMenu } from './UstBaglantilar.tsx';
import { UstHesap } from './Siralama.tsx';
import { Logo } from './Logo.tsx';

export { Logo };

export const MENU: [string, string][] = [
  ['Günlük', '/gunluk'],
  ['Seviyeler', '/seviyeler'],
  ['Sıralama', '/siralama'],
  ['Arkadaşla', '/arkadas'],
  ['Kazık sudoku', '/kazik-sudoku'],
  ['Öğren', '/taktikler'],
  ['Yazdır', '/yazdirilabilir'],
  ['Blog', '/blog'],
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
          <Link href="/oyna/kolay" className="dugme dugme-kucuk">Oyna</Link>
          <MobilMenu menu={MENU} />
        </div>
      </div>
    </header>
  );
}
