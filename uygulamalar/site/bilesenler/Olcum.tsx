'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Her sayfa geçişinde anonim bir sayfa görüntüleme sayacı gönderir */
export function Olcum() {
  const yol = usePathname();
  useEffect(() => {
    if (!yol || yol.startsWith('/yonetim')) return;
    const govde = JSON.stringify({ tur: 'sayfa', yol });
    try { if (!navigator.sendBeacon?.('/api/olay', new Blob([govde], { type: 'application/json' }))) throw 0; }
    catch { fetch('/api/olay', { method: 'POST', body: govde, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {}); }
  }, [yol]);
  return null;
}
