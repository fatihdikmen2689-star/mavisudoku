'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { reklamOnayiniUygula } from '../lib/icerik/reklam.ts';

/**
 * Çerez onay bandı. Seçim "ms_cerez" çerezine yazılır; reklamlar buna göre istenir
 * (seçim yapılana kadar hiç, "gerekli"de kişiselleştirilmemiş). İki seçenek eşit görünürlükte.
 */
export function CerezBandi() {
  const [goster, setGoster] = useState(false);
  useEffect(() => {
    setGoster(!document.cookie.split('; ').some((c) => c.startsWith('ms_cerez=')));
    const ac = () => setGoster(true);
    window.addEventListener('ms-cerez-tercih', ac);
    return () => window.removeEventListener('ms-cerez-tercih', ac);
  }, []);
  const sec = (deger: 'gerekli' | 'tumu') => {
    document.cookie = `ms_cerez=${deger}; path=/; max-age=${180 * 86400}; samesite=lax`;
    reklamOnayiniUygula(deger);
    setGoster(false);
  };
  if (!goster) return null;
  return (
    <div className="cerez" role="dialog" aria-labelledby="cerez-baslik" aria-live="polite">
      <p><b id="cerez-baslik" style={{ color: '#1D1D1F' }}>Çerezler. </b>Siteyi çalıştırmak için gerekli çerezleri kullanırız. İzin verirsen reklamları ilgi alanına göre gösteririz. <Link href="/cerezler">Çerez politikası</Link></p>
      <div className="dugmeler">
        <button type="button" className="dugme dugme-gri" onClick={() => sec('gerekli')}>Yalnızca gerekli</button>
        <button type="button" className="dugme dugme-gri" onClick={() => sec('tumu')}>Tümünü kabul et</button>
      </div>
    </div>
  );
}

/** Alt bilgideki "Çerez tercihleri": bandı yeniden açar */
export function CerezTercihi() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event('ms-cerez-tercih'))}>Çerez tercihleri</button>;
}
