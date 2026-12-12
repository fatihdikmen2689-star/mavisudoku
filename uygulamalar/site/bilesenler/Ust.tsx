import Link from 'next/link';
import { UstBaglantilar, MobilMenu } from './UstBaglantilar.tsx';
import { UstHesap } from './Siralama.tsx';

export function Logo({ boyut = 18 }: { boyut?: number }) {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 20 20" aria-hidden="true">
      <rect x="1" y="1" width="18" height="18" rx="5" fill="none" stroke="#0066D6" strokeWidth="2" />
      <path d="M7 1v18M13 1v18M1 7h18M1 13h18" stroke="#0066D6" strokeWidth="1.2" />
    </svg>
  );
}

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
        <Link href="/" className="logo" aria-label="MaviSudoku ana sayfa"><Logo />MaviSudoku</Link>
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
