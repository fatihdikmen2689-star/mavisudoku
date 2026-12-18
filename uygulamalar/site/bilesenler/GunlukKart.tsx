import Link from 'next/link';
import { gununBulmacasi } from '../sunucu/bulmaca.ts';
import { SEVIYE } from '../lib/seviye.ts';
import { GeriSayim } from './Canli.tsx';
import { MiniIzgara } from './MiniIzgara.tsx';

/** Bilgisayarda rakam tuşlarının üstündeki boşlukta Günün sudokusu kartı. Telefonda gizli (orada başlığın altındaki bağlantı var). */
export function GunlukKart() {
  const gun = gununBulmacasi();
  return (
    <Link href="/gunluk-sudoku-oyna" className="gunluk-kart">
      <span className="gunluk-kart-yazi">
        <span className="gunluk-kart-ust"><span className="nabiz" />Günün sudokusu</span>
        <b className="gunluk-kart-bas">#{gun.no} · {SEVIYE[gun.seviye].ad}</b>
        <span className="gunluk-kart-m">Herkes aynı bulmaca. Yenisi <GeriSayim /> sonra.</span>
        <span className="gunluk-kart-dugme">Hemen çöz ›</span>
      </span>
      <span className="gunluk-kart-izgara" aria-hidden="true"><MiniIzgara bulmaca={gun.bulmaca} yaziBoyu="6px" /></span>
    </Link>
  );
}
