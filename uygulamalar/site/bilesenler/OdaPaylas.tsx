'use client';
import { Ç, useÇ, useYerel } from './Dil.tsx';
import { useState } from 'react';

/** Oda sonucunu paylaş: telefonda paylaşım menüsü (Instagram hikâyesi, WhatsApp…), bilgisayarda görseli indir */
export function OdaPaylas({ kod, metin }: { kod: string; metin: string }) {
  const ç = useÇ();
  const yerel = useYerel();
  const [bekle, setBekle] = useState(false);
  const paylas = async () => {
    setBekle(true);
    try {
      const blob = await fetch(`/api/oda/${kod}/hikaye`, { cache: 'no-store' }).then((r) => (r.ok ? r.blob() : null));
      if (!blob) return;
      const dosya = new File([blob], `mavisudoku-oda-${kod}.png`, { type: 'image/png' });
      const tam = `${metin} ${location.origin}${yerel('/arkadasinla-sudoku-oyna')}`;
      if (navigator.canShare?.({ files: [dosya] })) {
        await navigator.share({ files: [dosya], text: tam }).catch(() => {});
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(dosya); a.download = dosya.name; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      }
    } finally { setBekle(false); }
  };
  return (
    <>
      <button type="button" className="dugme oda-beyaz" onClick={paylas} disabled={bekle}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13" /></svg>
        {bekle ? ç('Hazırlanıyor…') : <><span className="oda-genis"><Ç>Sonucu paylaş</Ç></span><span className="oda-dar"><Ç>Paylaş</Ç></span></>}
      </button>
      <a className="dugme dugme-wp" href={`https://wa.me/?text=${encodeURIComponent(`${metin} https://mavisudoku.com${yerel('/arkadasinla-sudoku-oyna')}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </>
  );
}
