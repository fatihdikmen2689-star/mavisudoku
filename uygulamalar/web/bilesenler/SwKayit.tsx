'use client';
/** Service worker'ı yalnızca canlı sürümde kaydeder (geliştirmede önbellek kafa karıştırmasın) */
import { useEffect } from 'react';

export function SwKayit() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    const kaydet = () => { navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => { /* desteklenmiyor */ }); };
    if (document.readyState === 'complete') kaydet(); else window.addEventListener('load', kaydet, { once: true });
  }, []);
  return null;
}
