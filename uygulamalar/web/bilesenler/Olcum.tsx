'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Sayfa görüntülemesini çerezsiz sayar (kişi izlenmez) */
export function olayGonder(tur: string, yol = location.pathname, ek?: Record<string, unknown>) {
  try { navigator.sendBeacon?.('/api/olay', JSON.stringify({ tur, yol, ...ek })); } catch { /* yok */ }
}

// Ziyaretin ilk sayfası bu sekmede yalnızca bir kez gönderilir (bellekte tutulur; çerez ya da depolama yok)
let girisGonderildi = false;

export function Olcum() {
  const yol = usePathname();
  useEffect(() => {
    if (!yol) return;
    if (!girisGonderildi) {
      girisGonderildi = true;
      const p = new URLSearchParams(location.search);
      olayGonder('sayfa', yol, { giris: true, ref: document.referrer, k: p.get('k') ?? p.get('utm_source') ?? '' });
    } else olayGonder('sayfa', yol);
  }, [yol]);
  return null;
}
