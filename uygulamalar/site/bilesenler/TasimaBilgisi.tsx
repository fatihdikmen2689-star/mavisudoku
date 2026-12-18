'use client';
import { useState } from 'react';

/** Google ile girişten sonra profilin üstünde bir kez: misafir rumuzla oynanan oyunlar hesaba geçti */
export function TasimaBilgisi({ oyun, puan, eski }: { oyun: number; puan: number; eski: string }) {
  const [acik, setAcik] = useState(oyun > 0);
  if (!acik) return null;
  const kapat = () => { setAcik(false); history.replaceState(null, '', '/profil'); };
  return (
    <div className="tasima-bilgi" role="status">
      <span className="tasima-bilgi-tik" aria-hidden="true">✓</span>
      <div>
        <b>Puanların hesabına taşındı</b>
        <p>{eski} ile oynadığın {oyun} oyun ve {puan.toLocaleString('tr-TR')} puan artık burada.</p>
      </div>
      <button type="button" onClick={kapat} aria-label="Kapat">×</button>
    </div>
  );
}
