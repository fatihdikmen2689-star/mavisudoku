'use client';
import { useState } from 'react';

/** Oda sonucunu paylaş: telefonda paylaşım menüsü (Instagram hikâyesi, WhatsApp…), bilgisayarda görseli indir */
export function OdaPaylas({ kod, metin }: { kod: string; metin: string }) {
  const [bekle, setBekle] = useState(false);
  const paylas = async () => {
    setBekle(true);
    try {
      const blob = await fetch(`/api/oda/${kod}/hikaye`, { cache: 'no-store' }).then((r) => (r.ok ? r.blob() : null));
      if (!blob) return;
      const dosya = new File([blob], `mavisudoku-oda-${kod}.png`, { type: 'image/png' });
      const tam = `${metin} ${location.origin}/arkadasinla-sudoku-oyna`;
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
      <button type="button" className="dugme dugme-gri" onClick={paylas} disabled={bekle}>{bekle ? 'Hazırlanıyor…' : 'Sonucu paylaş'}</button>
      <a className="dugme dugme-gri" href={`https://wa.me/?text=${encodeURIComponent(`${metin} https://mavisudoku.com/arkadasinla-sudoku-oyna`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </>
  );
}
