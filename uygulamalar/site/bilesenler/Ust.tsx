import Link from 'next/link';
import { UstBaglantilar, MobilMenu } from './UstBaglantilar.tsx';
import { UstHesap } from './Siralama.tsx';
import { Logo } from './Logo.tsx';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol } from '../lib/dil/yollar.ts';
import type { Dil } from '../lib/dil/ayar.ts';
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

/** Yabancı dillerde menü: yalnız o dilde bulunan sayfalar (hesap, arkadaşla oyna ve blog şimdilik Türkçe) */
const dilMenusu = (dil: Dil): [string, string][] => {
  const m = arayuz(dil).menu;
  return [[m.oyna, yol(dil, { tur: 'ana' })], [m.gunluk, yol(dil, { tur: 'gunluk' })], [m.kurallar, yol(dil, { tur: 'kurallar' })], [m.ogren, yol(dil, { tur: 'ogren' })], [m.yazdir, yol(dil, { tur: 'yazdir' })], [m.cocuk, yol(dil, { tur: 'cocuk' })]];
};

/** Sayfanın üstünde yapışık, buzlu cam menü */
export function Ust({ dil = 'tr' }: { dil?: Dil }) {
  if (dil !== 'tr') {
    const menu = dilMenusu(dil);
    const g = arayuz(dil).genel;
    return (
      <header className="ust">
        <div className="ust-ic">
          <Link href={yol(dil, { tur: 'ana' })} className="logo" aria-label={g.logoEtiket}><Logo boyut={22} />MaviSudoku</Link>
          <UstBaglantilar menu={menu} dil={dil} />
          <div className="ust-sag">
            <DilSecici dil={dil} />
            <MobilMenu menu={menu} dil={dil} />
          </div>
        </div>
        <UstGizle />
      </header>
    );
  }
  return (
    <header className="ust">
      <div className="ust-ic">
        <Link href="/" className="logo" aria-label="MaviSudoku ana sayfa"><Logo boyut={22} />MaviSudoku</Link>
        <UstBaglantilar menu={MENU} />
        <div className="ust-sag">
          <DilSecici dil="tr" />
          <UstHesap />
          <MobilMenu menu={MENU} />
        </div>
      </div>
      <UstGizle />
    </header>
  );
}
