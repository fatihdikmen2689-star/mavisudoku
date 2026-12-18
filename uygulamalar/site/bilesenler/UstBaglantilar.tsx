'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { arayuz } from '../lib/dil/arayuz.ts';
import type { Dil } from '../lib/dil/ayar.ts';

/** Ana sayfası taşınan bölümlerin alt sayfaları eski önekte kaldı: /blog/…, /yazdirilabilir/… */
const ALT_ONEK: Record<string, string> = { '/sudoku-blog': '/blog', '/yazdirilabilir-sudoku': '/yazdirilabilir' };
const aktifMi = (yol: string, href: string) => yol === href || yol.startsWith(href + '/') || (href in ALT_ONEK && yol.startsWith(ALT_ONEK[href] + '/'));

export function UstBaglantilar({ menu, dil = 'tr' }: { menu: [string, string][]; dil?: Dil }) {
  const yol = usePathname() ?? '/';
  return (
    <nav aria-label={arayuz(dil).genel.anaMenu} className="ust-menu">
      {menu.map(([ad, href]) => (
        <Link key={href} href={href} aria-current={aktifMi(yol, href) ? 'page' : undefined}>{ad}</Link>
      ))}
    </nav>
  );
}

/** Telefonda açılır menü; sayfa değişince kendiliğinden kapanır */
export function MobilMenu({ menu, dil = 'tr' }: { menu: [string, string][]; dil?: Dil }) {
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
        <Link href={kok} aria-current={yol === kok ? 'page' : undefined}>{g.anaSayfa}</Link>
        {menu.map(([ad, href]) => <Link key={href} href={href} aria-current={aktifMi(yol, href) ? 'page' : undefined}>{ad}</Link>)}
      </nav>
    </details>
  );
}

