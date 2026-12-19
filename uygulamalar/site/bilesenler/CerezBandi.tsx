'use client';
import { Ç, useÇ } from './Dil.tsx';
import { useDil } from './Dil.tsx';
import { Bag as Link } from './Dil.tsx';
import { useEffect, useState } from 'react';
import { reklamOnayiniUygula } from '../lib/icerik/reklam.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol } from '../lib/dil/yollar.ts';
import type { Dil } from '../lib/dil/ayar.ts';

/**
 * Çerez onay bandı. Seçim "ms_cerez" çerezine yazılır; reklamlar buna göre istenir
 * (seçim yapılana kadar hiç, "gerekli"de kişiselleştirilmemiş). İki seçenek eşit görünürlükte.
 */
export function CerezBandi({ dil: dilVerilen }: { dil?: Dil }) {
  const ç = useÇ();
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const [goster, setGoster] = useState(false);
  const m = arayuz(dil).cerez;
  useEffect(() => {
    setGoster(!document.cookie.split('; ').some((c) => c.startsWith('ms_cerez=')));
    const ac = () => setGoster(true);
    window.addEventListener('ms-cerez-tercih', ac);
    return () => window.removeEventListener('ms-cerez-tercih', ac);
  }, []);
  const sec = (deger: 'gerekli' | 'tumu') => {
    document.cookie = ç('ms_cerez={0}; path=/; max-age={1}; samesite=lax', deger, 180 * 86400);
    reklamOnayiniUygula(deger);
    setGoster(false);
  };
  if (!goster) return null;
  return (
    <div className="cerez" role="dialog" aria-labelledby="cerez-baslik" aria-live="polite">
      <p><b id="cerez-baslik" style={{ color: '#1D1D1F' }}><Ç>{m.baslik}</Ç></b><Ç>{m.metin}</Ç><Link href={yol(dil, { tur: 'cerezler' })}><Ç>{m.politika}</Ç></Link></p>
      <div className="dugmeler">
        <button type="button" className="dugme dugme-gri" onClick={() => sec('gerekli')}><Ç>{m.gerekli}</Ç></button>
        <button type="button" className="dugme dugme-gri" onClick={() => sec('tumu')}><Ç>{m.tumu}</Ç></button>
      </div>
    </div>
  );
}

/** Alt bilgideki "Çerez tercihleri": bandı yeniden açar */
export function CerezTercihi({ dil: dilVerilen }: { dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  return <button type="button" onClick={() => window.dispatchEvent(new Event('ms-cerez-tercih'))}>{arayuz(dil).cerez.tercihler}</button>;
}
