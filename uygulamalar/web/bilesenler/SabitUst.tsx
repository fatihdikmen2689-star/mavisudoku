'use client';
import { useEffect } from 'react';

/** Üst menü sabit: yüksekliğini --ust-h olarak yazar (oyun çubuğu onun altına yapışır); kaydırınca yalnızca gölge (boy değişmez) */
export function SabitUst() {
  useEffect(() => {
    const kok = document.documentElement;
    const ust = document.querySelector<HTMLElement>('header.ust');
    if (!ust) return;
    const olc = () => kok.style.setProperty('--ust-h', `${ust.offsetHeight}px`);
    const ro = new ResizeObserver(olc); ro.observe(ust); olc();
    let son = false;
    const kaydir = () => { const k = window.scrollY > 12; if (k !== son) { son = k; kok.classList.toggle('kaydirildi', k); } };
    kaydir();
    window.addEventListener('scroll', kaydir, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener('scroll', kaydir); kok.classList.remove('kaydirildi'); };
  }, []);
  return null;
}
