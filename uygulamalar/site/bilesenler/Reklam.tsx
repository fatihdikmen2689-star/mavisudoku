'use client';
import { Ç } from './Dil.tsx';
import { useDil } from './Dil.tsx';
import type React from 'react';
import { useEffect, useRef } from 'react';
import { ADSENSE_ISTEMCI, REKLAM_SLOT, type ReklamYeri } from '../lib/icerik/reklam.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import type { Dil } from '../lib/dil/ayar.ts';

type Bicim = 'yatay' | 'dikey' | 'kare';

/**
 * Reklam alanı. Yer önceden ayrılır (sayfa kaymaz), "Reklam" etiketi içerikle karışmasın diye görünür.
 * Oyun düğmelerinin yanına konmaz; çocuk sayfalarında (Mini 4×4/6×6, yazdırılabilir, sınıf sayfaları) kullanılmaz.
 * AdSense kimliği girilmediyse geliştirmede gri bir örnek kutu, yayında hiçbir şey görünmez.
 */
export function Reklam({ yer = 'icerik', bicim = 'yatay', className = '', dis, dil: dilVerilen }: { yer?: ReklamYeri; bicim?: Bicim; className?: string; dis?: React.CSSProperties; dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const ic = ReklamIc({ yer, bicim, className, dil });
  if (!ic) return null;
  return dis ? <div className="reklam-dis" style={dis}><Ç>{ic}</Ç></div> : ic;
}

function ReklamIc({ yer, bicim, className, dil }: { yer: ReklamYeri; bicim: Bicim; className: string; dil: Dil }) {
  const m = arayuz(dil).reklam;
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
      <aside className={`reklam reklam-${bicim} ${className}`} aria-label={m.alan}>
        <span className="reklam-etiket"><Ç>{m.etiket}</Ç></span>
        <div className="reklam-ornek"><Ç>{m.alan}</Ç> · <Ç>{bicim}</Ç></div>
      </aside>
    );
  }
  return (
    <aside className={`reklam reklam-${bicim} ${className}`} aria-label={m.etiket}>
      <span className="reklam-etiket"><Ç>{m.etiket}</Ç></span>
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={ADSENSE_ISTEMCI} data-ad-slot={slot}
        data-ad-format={bicim === 'dikey' ? 'vertical' : bicim === 'kare' ? 'rectangle' : 'auto'} data-full-width-responsive="true" />
    </aside>
  );
}

/** Bölümler arasına konan geniş reklam bandı */
export function ReklamBolumu({ dil: dilVerilen }: { dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  // Reklam kimliği yoksa yayında bant da gizlenir; yoksa sayfada boş bir aralık kalıyordu
  if ((!ADSENSE_ISTEMCI || !REKLAM_SLOT.icerik) && process.env.NODE_ENV === 'production') return null;
  return <div className="reklam-bolum"><Reklam yer="icerik" bicim="yatay" dil={dil} /></div>;
}
