'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Sayfa görüntülemesini çerezsiz sayar (kişi izlenmez) */
export function olayGonder(tur: string, yol = location.pathname) {
  try { navigator.sendBeacon?.('/api/olay', JSON.stringify({ tur, yol })); } catch { /* yok */ }
}

export function Olcum() {
  const yol = usePathname();
  useEffect(() => { if (yol) olayGonder('sayfa', yol); }, [yol]);
  return null;
}
