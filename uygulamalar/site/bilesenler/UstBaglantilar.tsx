'use client';
import { Ç } from './Dil.tsx';
import { useDil } from './Dil.tsx';
import { Bag as Link } from './Dil.tsx';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { arayuz } from '../lib/dil/arayuz.ts';
import type { Dil, YabanciDil } from '../lib/dil/ayar.ts';
import { sayfaBul } from '../lib/dil/yollar.ts';
import { DilDugmeleri } from './DilSecici.tsx';

/** Ana sayfası taşınan bölümlerin alt sayfaları eski önekte kaldı: /blog/…, /yazdirilabilir/… */
const ALT_ONEK: Record<string, string> = { '/sudoku-blog': '/blog', '/yazdirilabilir-sudoku': '/yazdirilabilir' };
/** "Oyna" (/) ana sayfada ve seviye/kazık oyun sayfalarında seçili görünür */
const oyunSayfasi = (yol: string) => yol === '/' || yol.startsWith('/bulmaca/') || (/^\/[a-z0-9-]+-sudoku-oyna$/.test(yol) && yol !== '/gunluk-sudoku-oyna' && yol !== '/arkadasinla-sudoku-oyna');
/** Yabancı dil kökü (/es …) Türkçedeki "Oyna" gibi: kendi adresinde ve o dilin seviye/bulmaca oyun sayfalarında seçili */
const dilKoku = (href: string) => /^\/[a-z]{2}$/.test(href);
const yabanciOyun = (yol: string, href: string) => {
  if (yol === href) return true;
  if (!yol.startsWith(href + '/')) return false;
  const s = sayfaBul(href.slice(1) as YabanciDil, yol.slice(href.length + 1).split('/'));
  return s?.tur === 'seviye' || s?.tur === 'bulmaca';
};
const aktifMi = (yol: string, href: string) => href === '/' ? oyunSayfasi(yol) : dilKoku(href) ? yabanciOyun(yol, href) : yol === href || yol.startsWith(href + '/') || (href in ALT_ONEK && yol.startsWith(ALT_ONEK[href] + '/'));

export function UstBaglantilar({ menu, dil: dilVerilen }: { menu: [string, string][]; dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const yol = usePathname() ?? '/';
  return (
    <nav aria-label={arayuz(dil).genel.anaMenu} className="ust-menu">
      {menu.map(([ad, href]) => (
        <Link key={href} href={href} aria-current={aktifMi(yol, href) ? 'page' : undefined}><Ç>{ad}</Ç></Link>
      ))}
    </nav>
  );
}

/** Telefonda açılır menü; sayfa değişince kendiliğinden kapanır */
export function MobilMenu({ menu, dil: dilVerilen }: { menu: [string, string][]; dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const yol = usePathname();
  const g = arayuz(dil).genel;
  const kok = dil === 'tr' ? '/' : `/${dil}`;
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if (ref.current) ref.current.open = false; }, [yol]);
  return (
    <details className="menu-ac" ref={ref}>
      <summary aria-label={g.menuyuAc}>
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 6h14M2 12h14" stroke="#1D1D1F" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </summary>
      <nav className="menu-panel" aria-label={g.mobilMenu}>
        {!menu.some(([, href]) => href === kok) && <Link href={kok} aria-current={yol === kok ? 'page' : undefined}><Ç>{g.anaSayfa}</Ç></Link>}
        {menu.map(([ad, href]) => <Link key={href} href={href} aria-current={aktifMi(yol, href) ? 'page' : undefined}><Ç>{ad}</Ç></Link>)}
        <DilDugmeleri dil={dil} />
      </nav>
    </details>
  );
}

