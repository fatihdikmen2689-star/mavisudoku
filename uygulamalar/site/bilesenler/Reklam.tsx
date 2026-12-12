'use client';
import { useEffect, useRef } from 'react';
import { ADSENSE_ISTEMCI, REKLAM_SLOT, type ReklamYeri } from '../lib/icerik/reklam.ts';

type Bicim = 'yatay' | 'dikey' | 'kare';

/**
 * Reklam alanı. Yer önceden ayrılır (sayfa kaymaz), "Reklam" etiketi içerikle karışmasın diye görünür.
 * Oyun düğmelerinin yanına konmaz; çocuk sayfalarında (Mini 4×4/6×6, yazdırılabilir, sınıf sayfaları) kullanılmaz.
 * AdSense kimliği girilmediyse geliştirmede gri bir örnek kutu, yayında hiçbir şey görünmez.
 */
export function Reklam({ yer = 'icerik', bicim = 'yatay', className = '' }: { yer?: ReklamYeri; bicim?: Bicim; className?: string }) {
  const slot = REKLAM_SLOT[yer];
  const yuklendi = useRef(false);
  useEffect(() => {
    if (!ADSENSE_ISTEMCI || !slot || yuklendi.current) return;
    yuklendi.current = true;
    try {
      const w = window as unknown as { adsbygoogle: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch { /* reklam engelleyici */ }
  }, [slot]);

  if (!ADSENSE_ISTEMCI || !slot) {
    if (process.env.NODE_ENV === 'production') return null;
    return (
      <aside className={`reklam reklam-${bicim} ${className}`} aria-label="Reklam alanı">
        <span className="reklam-etiket">Reklam</span>
        <div className="reklam-ornek">Reklam alanı · {bicim}</div>
      </aside>
    );
  }
  return (
    <aside className={`reklam reklam-${bicim} ${className}`} aria-label="Reklam">
      <span className="reklam-etiket">Reklam</span>
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={ADSENSE_ISTEMCI} data-ad-slot={slot}
        data-ad-format={bicim === 'dikey' ? 'vertical' : bicim === 'kare' ? 'rectangle' : 'auto'} data-full-width-responsive="true" />
    </aside>
  );
}

/** Bölümler arasına konan geniş reklam bandı */
export function ReklamBolumu() {
  return <div className="reklam-bolum"><Reklam yer="icerik" bicim="yatay" /></div>;
}
