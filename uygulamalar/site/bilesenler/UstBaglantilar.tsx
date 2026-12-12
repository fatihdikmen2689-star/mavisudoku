'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const aktifMi = (yol: string, href: string) => yol === href || yol.startsWith(href + '/');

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
        <Link href="/">Ana sayfa</Link>
        {menu.map(([ad, href]) => <Link key={href} href={href}>{ad}</Link>)}
      </nav>
    </details>
  );
}

/** Sağ üstteki ana düğme: oyun ekranındayken "Oyna" yerine günün sudokusuna götürür */
export function UstDugme() {
  const yol = usePathname() ?? '/';
  const oyunda = yol === '/' || ['/oyna', '/bulmaca', '/kazik-sudoku'].some((y) => aktifMi(yol, y));
  if (yol === '/gunluk') return <Link href="/oyna/kolay" className="dugme dugme-kucuk">Oyna</Link>;
  return oyunda
    ? <Link href="/gunluk" className="dugme dugme-kucuk">Günlük</Link>
    : <Link href="/oyna/kolay" className="dugme dugme-kucuk">Oyna</Link>;
}
