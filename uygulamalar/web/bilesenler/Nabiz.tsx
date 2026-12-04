'use client';
/** Üye sekmesi açık ve görünürken dakikada bir "buradayım" der (çevrimiçi listesi için) */
import { useEffect } from 'react';

export function Nabiz() {
  useEffect(() => {
    const gonder = () => { if (!document.hidden) void fetch('/api/nabiz', { method: 'POST' }).catch(() => undefined); };
    gonder();
    const t = setInterval(gonder, 60_000);
    document.addEventListener('visibilitychange', gonder);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', gonder); };
  }, []);
  return null;
}
