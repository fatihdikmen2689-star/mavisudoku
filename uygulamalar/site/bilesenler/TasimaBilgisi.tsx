'use client';
import { Ç } from './Dil.tsx';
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
        <b><Ç>Puanların hesabına taşındı</Ç></b>
        <p><Ç>{eski}</Ç> <Ç>ile oynadığın</Ç> <Ç>{oyun}</Ç> <Ç>oyun ve</Ç> {puan.toLocaleString('tr-TR')} <Ç>puan artık burada.</Ç></p>
      </div>
      <button type="button" onClick={kapat} aria-label="Kapat">×</button>
    </div>
  );
}
