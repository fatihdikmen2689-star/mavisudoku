'use client';
import { useState } from 'react';

/** "Sitene ekle" sayfasındaki kod kutusu ve kopyalama düğmesi */
export function KodKopyala({ kod, kopyala, kopyalandi, etiket }: { kod: string; kopyala: string; kopyalandi: string; etiket: string }) {
  const [tamam, setTamam] = useState(false);
  const kopyalaTikla = async () => {
    try {
      await navigator.clipboard.writeText(kod);
    } catch {
      // Pano izni yoksa metni seçili bırak; kullanıcı kendisi kopyalar
      const alan = document.getElementById('ekle-kod') as HTMLTextAreaElement | null;
      alan?.select();
      return;
    }
    setTamam(true);
    setTimeout(() => setTamam(false), 2200);
  };
  return (
    <div className="ekle-kod">
      <textarea id="ekle-kod" readOnly value={kod} aria-label={etiket} spellCheck={false} rows={11} onFocus={(e) => e.currentTarget.select()} />
      <button type="button" className="dugme" onClick={kopyalaTikla} aria-live="polite">
        {tamam ? <>✓ {kopyalandi}</> : kopyala}
      </button>
    </div>
  );
}
