'use client';
/** Tarayıcıda yakalanmayan hataları hata takibine gönderir (sayfa başına en fazla 5, aynısı bir kez) */
import { useEffect } from 'react';

export function hataBildir(mesaj: string, ayrinti?: string) {
  try {
    const g = JSON.stringify({ mesaj: mesaj.slice(0, 500), ayrinti: ayrinti?.slice(0, 4000), adres: location.pathname });
    if (!navigator.sendBeacon?.('/api/hata', new Blob([g], { type: 'application/json' })))
      void fetch('/api/hata', { method: 'POST', body: g, keepalive: true, headers: { 'Content-Type': 'application/json' } });
  } catch { /* yok say */ }
}

export function HataDinleyici() {
  useEffect(() => {
    const gorulen = new Set<string>();
    const gonder = (mesaj: string, ayrinti?: string) => {
      // Tarayıcı eklentilerinden ve dış betiklerden gelen gürültüyü alma
      if (!mesaj || gorulen.has(mesaj) || gorulen.size >= 5 || /extension|ResizeObserver loop|Script error/i.test(`${mesaj} ${ayrinti ?? ''}`)) return;
      gorulen.add(mesaj);
      hataBildir(mesaj, ayrinti);
    };
    const hata = (e: ErrorEvent) => gonder(e.message, e.error?.stack ?? `${e.filename}:${e.lineno}:${e.colno}`);
    const red = (e: PromiseRejectionEvent) => { const r = e.reason; gonder(r instanceof Error ? r.message : String(r), r instanceof Error ? r.stack : undefined); };
    window.addEventListener('error', hata);
    window.addEventListener('unhandledrejection', red);
    return () => { window.removeEventListener('error', hata); window.removeEventListener('unhandledrejection', red); };
  }, []);
  return null;
}
