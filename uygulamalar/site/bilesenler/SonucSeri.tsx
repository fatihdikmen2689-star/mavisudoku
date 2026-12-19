'use client';
import { Ç, useÇ } from './Dil.tsx';
import { Bag as Link } from './Dil.tsx';
import { useEffect, useState } from 'react';
import { gunAnahtari } from '../lib/tarih.ts';
import type { Istatistik } from '../lib/kayit.ts';
import { hesapSerisi, type SeriOzeti } from '../lib/hesapSeri.ts';

const dun = () => gunAnahtari(new Date(Date.now() - 86400000));

/**
 * Sonuç penceresinde seri ve rozet kutucukları. Hiçbir şey yazmaz.
 * Giriş yapmış oyuncuda seri hesaptan gelir (her cihazda aynı); misafirde bu cihazdaki kayıttan.
 * hesap: sunucunun sonuç cevabındaki seri. kendinSor: sonuç sunucuya gitmiyorsa (ör. Kazık) seriyi kendisi sorar.
 */
export function SonucSeri({ st, gunluk, rozetGosterildi, hesap, kendinSor }: { st: Istatistik | null; gunluk: boolean; rozetGosterildi: boolean; hesap?: SeriOzeti | null; kendinSor?: boolean }) {
  const ç = useÇ();
  const [sorulan, setSorulan] = useState<SeriOzeti | null>(null);
  useEffect(() => { if (kendinSor) hesapSerisi().then(setSorulan); }, [kendinSor]);
  if (!st) return null;
  const h = hesap ?? sorulan;
  const sonGun = h ? h.sonGun : st.sonGun;
  const bugunTamam = sonGun === gunAnahtari();
  const seri = h ? h.simdi : st.sonGun && (bugunTamam || st.sonGun === dun()) ? st.seri : 0;
  const haftaRozeti = (h ? h.enUzun : st.enUzunSeri) >= 7;
  return (
    <div className="sonuc-kutular">
      <div className="sonuc-kutu sonuc-seri">
        <span className="sonuc-simge" aria-hidden="true">🔥</span>
        <b>{seri ? ç('{0} gün seri', seri) : ç('Seriye başla')}</b>
        {bugunTamam
          ? <span>{gunluk ? ç('Yarın yeni bulmaca, seri sürsün') : ç('Bugünün günlüğü tamam')}</span>
          : <Link href="/gunluk-sudoku-oyna">{seri ? ç('Günlükle sürdür ›') : ç('Günün sudokusu ›')}</Link>}
      </div>
      <div className="sonuc-kutu">
        <span className="sonuc-simge" aria-hidden="true">{haftaRozeti || rozetGosterildi ? '🧩' : '🏅'}</span>
        {haftaRozeti || rozetGosterildi
          ? <><b>{h ? h.cozulen : st.cozulen} bulmaca</b><span>{h ? ç('hesabında çözdün') : ç('bu cihazda çözdün')}</span></>
          : <><b><Ç>Bir hafta rozeti</Ç></b><span>{Math.min(seri, 7)} <Ç>/ 7 gün</Ç></span></>}
      </div>
    </div>
  );
}
