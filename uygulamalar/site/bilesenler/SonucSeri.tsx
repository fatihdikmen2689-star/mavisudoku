'use client';
import Link from 'next/link';
import { gunAnahtari } from '../lib/tarih.ts';
import type { Istatistik } from '../lib/kayit.ts';

const dun = () => new Date(Date.now() - 86400000).toISOString().slice(0, 10);

/** Sonuç penceresinde seri ve rozet kutucukları. Yalnızca bu cihazdaki istatistiği okur, hiçbir şey yazmaz. */
export function SonucSeri({ st, gunluk, rozetGosterildi }: { st: Istatistik | null; gunluk: boolean; rozetGosterildi: boolean }) {
  if (!st) return null;
  const bugunTamam = st.sonGun === gunAnahtari();
  const seri = st.sonGun && (bugunTamam || st.sonGun === dun()) ? st.seri : 0;
  const haftaRozeti = st.enUzunSeri >= 7;
  return (
    <div className="sonuc-kutular">
      <div className="sonuc-kutu sonuc-seri">
        <span className="sonuc-simge" aria-hidden="true">🔥</span>
        <b>{seri ? `${seri} gün seri` : 'Seriye başla'}</b>
        {bugunTamam
          ? <span>{gunluk ? 'Yarın yeni bulmaca, seri sürsün' : 'Bugünün günlüğü tamam'}</span>
          : <Link href="/gunluk-sudoku-oyna">{seri ? 'Günlükle sürdür ›' : 'Günün sudokusu ›'}</Link>}
      </div>
      <div className="sonuc-kutu">
        <span className="sonuc-simge" aria-hidden="true">{haftaRozeti || rozetGosterildi ? '🧩' : '🏅'}</span>
        {haftaRozeti || rozetGosterildi
          ? <><b>{st.cozulen} bulmaca</b><span>bu cihazda çözdün</span></>
          : <><b>Bir hafta rozeti</b><span>{Math.min(seri, 7)} / 7 gün</span></>}
      </div>
    </div>
  );
}
