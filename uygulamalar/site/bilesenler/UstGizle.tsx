'use client';
import { useEffect } from 'react';

/** Telefonda aşağı kaydırınca üst menü yukarı çekilir (oyun için yer açılır), yukarı kaydırınca geri gelir. Yalnızca görünüş. */
export function UstGizle() {
  useEffect(() => {
    const ust = document.querySelector<HTMLElement>('header.ust');
    if (!ust) return;
    const dar = window.matchMedia('(max-width: 900px)');
    let son = window.scrollY;
    let bekliyor = false;
    const bak = () => {
      bekliyor = false;
      const y = window.scrollY;
      const acik = ust.querySelector('details[open]');
      if (!dar.matches || acik || y < 80) ust.classList.remove('ust-gizli');
      else if (y > son + 6) ust.classList.add('ust-gizli');
      else if (y < son - 6) ust.classList.remove('ust-gizli');
      if (Math.abs(y - son) > 6) son = y;
    };
    const kaydir = () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(bak); } };
    window.addEventListener('scroll', kaydir, { passive: true });
    return () => { window.removeEventListener('scroll', kaydir); ust.classList.remove('ust-gizli'); };
  }, []);
  return null;
}
