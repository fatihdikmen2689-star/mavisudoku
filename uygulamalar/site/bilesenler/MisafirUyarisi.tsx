'use client';
import { Ç, useDil } from './Dil.tsx';
import { useEffect, useState } from 'react';
import { GoogleG } from './GirisKarti.tsx';

/** Kaçıncı oyundan sonra çıkar; "Rumuzla devam et" denirse bu kadar oyun sonra yeniden hatırlatılır */
const ILK = 5;
const ARA = 10;
const ANAHTAR = 'ms:misafirUyari';

/**
 * Giriş yapmadan rumuzla oynayana sonuç penceresinde çıkan uyarı: "Puanların rumuzunla eşleşsin diye Google ile giriş yap."
 * Google ile girince bu cihazdaki oyunlar hesaba taşınır (sunucu/oyuncu.ts misafiriTasi).
 * acik: sonuç kaydedildikten sonra true olur (sayı ona göre okunur). Odada sonuç ayrıca gönderildiği için kısa gecikmeyle okunur.
 */
export function MisafirUyarisi({ acik, gecikme = 0 }: { acik: boolean; gecikme?: number }) {
  const dil = useDil();
  const [d, setD] = useState<{ oyun: number; rumuz: string } | null>(null);
  useEffect(() => {
    if (!acik) return;
    let iptal = false;
    const t = setTimeout(() => fetch('/api/misafir', { cache: 'no-store' }).then((x) => x.json()).then((x: { misafir: boolean; oyun: number; rumuz: string | null }) => {
      if (iptal || !x.misafir || !x.rumuz || x.oyun < ILK) return;
      let sonraki = ILK;
      try { sonraki = Number(localStorage.getItem(ANAHTAR)) || ILK; } catch { /* yok */ }
      if (x.oyun >= sonraki) setD({ oyun: x.oyun, rumuz: x.rumuz });
    }).catch(() => {}), gecikme);
    return () => { iptal = true; clearTimeout(t); };
  }, [acik, gecikme]);
  if (!d) return null;
  const devam = () => {
    try { localStorage.setItem(ANAHTAR, String(d.oyun + ARA)); } catch { /* yok */ }
    setD(null);
  };
  return (
    <div className="misafir-uyari" role="status">
      <div className="misafir-uyari-ust">
        <span className="misafir-uyari-simge" aria-hidden="true">🏅</span>
        <div><small><Ç>{d.oyun}</Ç> <Ç>oyun oynadın</Ç></small><b>{d.rumuz}</b></div>
      </div>
      <p><Ç>Puanların rumuzunla eşleşsin diye Google ile giriş yap.</Ç></p>
      <a href={dil === 'tr' ? '/api/google' : `/api/google?dil=${dil}`} className="misafir-uyari-google"><GoogleG /> <Ç>Google ile giriş yap</Ç></a>
      <button type="button" className="misafir-uyari-devam" onClick={devam}><Ç>Rumuzla devam et</Ç></button>
    </div>
  );
}
