'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

/** Yönetim işlem düğmesi: onay sorar (askıya almada neden ister), işlem sonrası sayfayı yeniler */
export function YonetimDugmesi({ islem, id, etiket, onay, neden = false, tehlikeli = false }: { islem: string; id: number; etiket: string; onay: string; neden?: boolean; tehlikeli?: boolean }) {
  const [bekle, setBekle] = useState(false);
  const router = useRouter();
  return (
    <button type="button" className={`yon-btn${tehlikeli ? ' tehlikeli' : ''}`} disabled={bekle} onClick={async () => {
      let n: string | null = '';
      if (neden) { n = window.prompt(`${onay}\nNeden? (kısa not, kayda geçer)`, ''); if (n === null) return; }
      else if (!window.confirm(onay)) return;
      setBekle(true);
      const r = await fetch('/api/yonetim', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem, id, neden: n }) });
      setBekle(false);
      if (!r.ok) { window.alert((await r.json().catch(() => ({}))).hata ?? 'İşlem yapılamadı.'); return; }
      router.refresh();
    }}>{bekle ? '…' : etiket}</button>
  );
}
