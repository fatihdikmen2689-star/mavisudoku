import Link from 'next/link';
import { UstBaglantilar, MobilMenu } from './UstBaglantilar.tsx';
import { UstHesap } from './Siralama.tsx';
import { Logo } from './Logo.tsx';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol, yolu, trSayfaBul } from '../lib/dil/yollar.ts';
import { dilAl, cevirmen } from '../sunucu/dil.ts';
import { UstGizle } from './UstGizle.tsx';
import { DilSecici } from './DilSecici.tsx';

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
export async function Ust() {
  const dil = await dilAl();
  const ç = await cevirmen();
  // Yabancı dilde: o dilde bulunan sayfalar (blog çevrilene kadar yok), adlar ve adresler o dilde
  const menu: [string, string][] = dil === 'tr' ? MENU : MENU.flatMap(([ad, href]) => { const s = trSayfaBul(href); const y = s && yolu(dil, s); return y ? [[ç(ad), y] as [string, string]] : []; });
  const kok = yol(dil, { tur: 'ana' });
  return (
    <header className="ust">
      <div className="ust-ic">
        <Link href={kok} className="logo" aria-label={arayuz(dil).genel.logoEtiket}><Logo boyut={22} />MaviSudoku</Link>
        <UstBaglantilar menu={menu} dil={dil} />
        <div className="ust-sag">
          <DilSecici dil={dil} />
          <UstHesap />
          <MobilMenu menu={menu} dil={dil} />
        </div>
      </div>
      <UstGizle />
    </header>
  );
}
