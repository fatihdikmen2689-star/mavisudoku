'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** Ana sayfası taşınan bölümlerin alt sayfaları eski önekte kaldı: /blog/…, /yazdirilabilir/… */
const ALT_ONEK: Record<string, string> = { '/sudoku-blog': '/blog', '/yazdirilabilir-sudoku': '/yazdirilabilir' };
/** "Oyna" (/) ana sayfada ve seviye/kazık oyun sayfalarında seçili görünür */
const oyunSayfasi = (yol: string) => yol === '/' || yol.startsWith('/bulmaca/') || (/^\/[a-z0-9-]+-sudoku-oyna$/.test(yol) && yol !== '/gunluk-sudoku-oyna' && yol !== '/arkadasinla-sudoku-oyna');
const aktifMi = (yol: string, href: string) => href === '/' ? oyunSayfasi(yol) : yol === href || yol.startsWith(href + '/') || (href in ALT_ONEK && yol.startsWith(ALT_ONEK[href] + '/'));

export function UstBaglantilar({ menu }: { menu: [string, string][] }) {
  const yol = usePathname() ?? '/';
  return (
    <nav aria-label="Ana menü" className="ust-menu">
      {menu.map(([ad, href]) => (
        <Link key={href} href={href} aria-current={aktifMi(yol, href) ? 'page' : undefined}>{ad}</Link>
      ))}
    </nav>
  );
}

/** Telefonda açılır menü; sayfa değişince kendiliğinden kapanır */
export function MobilMenu({ menu }: { menu: [string, string][] }) {
  const yol = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if (ref.current) ref.current.open = false; }, [yol]);
  return (
    <details className="menu-ac" ref={ref}>
      <summary aria-label="Menüyü aç">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 6h14M2 12h14" stroke="#1D1D1F" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </summary>
      <nav className="menu-panel" aria-label="Mobil menü">
        {!menu.some(([, href]) => href === '/') && <Link href="/" aria-current={yol === '/' ? 'page' : undefined}>Ana sayfa</Link>}
        {menu.map(([ad, href]) => <Link key={href} href={href} aria-current={aktifMi(yol, href) ? 'page' : undefined}>{ad}</Link>)}
      </nav>
    </details>
  );
}

