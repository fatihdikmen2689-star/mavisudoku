'use client';
import { useÇ } from './Dil.tsx';
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { kaydirIsaretle } from '../lib/kaydir.ts';

/**
 * Apple tarzı bölmeli seçici: seçili bağlantının arkasında kayan bir zemin.
 * Yalnızca görünüş: bağlantılar sunucuda çizilir, bu bileşen yalnızca zemini konumlar.
 * Önceki sayfadaki seçim sessionStorage'dan okunur, zemin oradan yeni seçime kayar.
 */
export function KayanSecici({ ad, etiket, sinif = '', children }: { ad: string; etiket: string; sinif?: string; children: ReactNode }) {
  const ç = useÇ();
  const ref = useRef<HTMLElement>(null);
  const [stil, setStil] = useState<CSSProperties | null>(null);
  useLayoutEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    const baglar = Array.from(nav.querySelectorAll<HTMLElement>(ç(':scope > a')));
    const aktif = baglar.findIndex((a) => a.getAttribute('aria-current') === 'page');
    if (aktif < 0) return;
    const konum = (a: HTMLElement): CSSProperties => ({ left: a.offsetLeft, top: a.offsetTop, width: a.offsetWidth, height: a.offsetHeight });
    const anahtar = `kayan:${ad}`;
    let onceki = -1;
    try { onceki = Number(sessionStorage.getItem(anahtar) ?? -1); sessionStorage.setItem(anahtar, String(aktif)); } catch { /* gizli sekme */ }
    const azalt = window.matchMedia(ç('(prefers-reduced-motion: reduce)')).matches;
    if (onceki >= 0 && onceki < baglar.length && onceki !== aktif && !azalt) {
      setStil({ ...konum(baglar[onceki]), transition: 'none' });
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setStil(konum(baglar[aktif]))));
      const g = new ResizeObserver(() => setStil({ ...konum(baglar[aktif]), transition: 'none' }));
      const t = setTimeout(() => g.observe(nav), 600);
      return () => { cancelAnimationFrame(r); clearTimeout(t); g.disconnect(); };
    }
    setStil({ ...konum(baglar[aktif]), transition: 'none' });
    const g = new ResizeObserver(() => setStil({ ...konum(baglar[aktif]), transition: 'none' }));
    g.observe(nav);
    return () => g.disconnect();
  }, [ad]);
  return (
    <nav ref={ref} aria-label={etiket} className={`kayan ${sinif}${stil ? ' hazir' : ''}`} onClickCapture={(e) => { if ((e.target as HTMLElement).closest('a')) kaydirIsaretle(); }}>
      {children}
      <span className="kayan-zemin" aria-hidden="true" style={stil ?? undefined} />
    </nav>
  );
}
