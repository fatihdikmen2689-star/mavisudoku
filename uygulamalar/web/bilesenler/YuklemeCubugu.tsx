'use client';
/**
 * Site içi bir bağlantıya basılınca en üstte ince bir ilerleme çubuğu başlar, yeni sayfa gelince tamamlanıp kaybolur.
 * Böylece yavaş açılan sayfalarda "bir şey olmuyor" hissi kalmaz.
 */
import { useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export function YuklemeCubugu() {
  const yol = usePathname(), sorgu = useSearchParams();
  const [durum, setDurum] = useState<'yok' | 'gidiyor' | 'bitti'>('yok');
  const zaman = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const tik = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname && u.search === location.search) return; // aynı sayfa ya da #bölüm
      setDurum('gidiyor');
    };
    document.addEventListener('click', tik, true);
    return () => document.removeEventListener('click', tik, true);
  }, []);

  // Adres değişti: sayfa geldi
  useEffect(() => {
    setDurum((d) => (d === 'gidiyor' ? 'bitti' : d));
    if (zaman.current) clearTimeout(zaman.current);
    zaman.current = setTimeout(() => setDurum('yok'), 450);
  }, [yol, sorgu]);

  if (durum === 'yok') return null;
  return <div className={`yukleme-cubugu ${durum}`} role="progressbar" aria-label="Sayfa yükleniyor" />;
}
