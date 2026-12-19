'use client';
import { useDil } from './Dil.tsx';
/**
 * Çocuk modu (Mini 4×4 / 6×6) resim modu: 1–6 rakamlarının yerine meyveler.
 * Yalnızca görünüş; oyun yine rakamlarla çalışır (1 = elma, 2 = muz …).
 * Tercih bu cihazda saklanır, varsayılan rakam modudur.
 */
import { useCallback, useEffect, useState } from 'react';
import type { Dil } from '../lib/dil/ayar.ts';
import { kubiMetni } from '../lib/dil/kubi.ts';

/** Meyve adı (ekran okuyucu için), dile göre */
export const meyveAdi = (v: number, dil: Dil = 'tr'): string => kubiMetni(dil).meyveler[v] ?? String(v);

const ANAHTAR = 'mavisudoku:resim-modu';
const DENENDI = 'mavisudoku:resim-denendi';

/** Resim modu açık mı (cihazda saklanır). İlk çizimde her zaman kapalı: sunucu çıktısıyla aynı kalsın.
 *  Üçüncü değer: çocuk resim modunu bu cihazda hiç denedi mi (denemediyse Kübi tanıtır). İlk çizimde true. */
export function useResimModu(): [boolean, (v: boolean) => void, boolean] {
  const [acik, setAcik] = useState(false);
  const [denendi, setDenendi] = useState(true);
  useEffect(() => {
    try {
      const a = localStorage.getItem(ANAHTAR) === '1';
      setAcik(a);
      setDenendi(a || localStorage.getItem(DENENDI) === '1');
    } catch { /* gizli sekme vb. */ }
  }, []);
  const degistir = useCallback((v: boolean) => {
    setAcik(v);
    if (v) setDenendi(true);
    try {
      if (v) { localStorage.setItem(ANAHTAR, '1'); localStorage.setItem(DENENDI, '1'); } else localStorage.removeItem(ANAHTAR);
    } catch { /* yok */ }
  }, []);
  return [acik, degistir, denendi];
}

/** Tek renkli, gölgeli ve parlak düz çizim (degrade yok: aynı sayfada çok kez çizilir) */
export function Meyve({ v, className = 'meyve' }: { v: number; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {CIZIM[v] ?? null}
    </svg>
  );
}

const parla = 'rgba(255,255,255,.55)';

const CIZIM: Record<number, React.ReactNode> = {
  // Elma: kırmızı, sap ve yaprak
  1: (
    <>
      <path d="M32 18c-5-4-13-4-18 1-6 6-6 17-1 26 4 8 10 13 15 12 2 0 3-1 4-1s2 1 4 1c5 1 11-4 15-12 5-9 5-20-1-26-5-5-13-5-18-1Z" fill="#E8343A" />
      <path d="M50 45c-4 8-10 13-15 12-2 0-3-1-3-1s-1 1-4 1c-5 1-11-4-15-12 6 5 13 7 19 7s13-2 18-7Z" fill="#B81F2B" />
      <ellipse cx="21" cy="28" rx="4" ry="7" transform="rotate(20 21 28)" fill={parla} />
      <path d="M32 19c0-5 1-9 4-12" stroke="#6B3F1F" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M35 12c4-5 11-6 15-4-2 5-9 8-15 4Z" fill="#3FAF4A" />
    </>
  ),
  // Muz: sarı hilal, kahverengi uçlar
  2: (
    <>
      <path d="M12 20c-2 14 6 30 22 33 9 2 17-1 21-6-12 3-26-2-33-12-4-5-6-10-6-14Z" fill="#FFD233" />
      <path d="M55 47c-4 5-12 8-21 6-9-2-15-7-19-14 7 7 16 11 26 11 5 0 10-1 14-3Z" fill="#E9A800" />
      <path d="M17 24c1 6 5 12 10 16" stroke={parla} strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M10 14l2 7 4-1-2-7Z" fill="#6B4A1F" />
      <circle cx="55.5" cy="46.5" r="2.6" fill="#5A3A17" />
    </>
  ),
  // Üzüm: mor salkım
  3: (
    <>
      <path d="M32 14c0-4 2-7 5-9" stroke="#6B3F1F" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M34 11c5-4 12-3 15 0-4 4-10 5-15 0Z" fill="#3FAF4A" />
      {[[22, 20], [32, 18], [42, 20], [17, 30], [27, 29], [37, 29], [47, 30], [22, 39], [32, 39], [42, 39], [27, 48], [37, 48], [32, 57]].map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="6.4" fill="#7E3FB4" />
          <path d={`M${x - 6} ${y + 1}a6.4 6.4 0 0 0 12 0`} fill="#5E2A8C" />
          <circle cx={x - 2.2} cy={y - 2.4} r="1.8" fill={parla} />
        </g>
      ))}
    </>
  ),
  // Portakal: turuncu, kabuk noktaları ve yaprak
  4: (
    <>
      <circle cx="32" cy="36" r="22" fill="#FF8A1F" />
      <path d="M54 36a22 22 0 0 1-44 0c4 9 12 14 22 14s18-5 22-14Z" fill="#E86A00" />
      <ellipse cx="23" cy="27" rx="5" ry="7.5" transform="rotate(30 23 27)" fill={parla} />
      {[[38, 26], [44, 34], [36, 40], [28, 44], [42, 44], [20, 38]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.2" fill="#E86A00" />)}
      <circle cx="32" cy="14.5" r="2.4" fill="#5B8F2A" />
      <path d="M33 14c3-6 10-8 15-6-2 6-9 9-15 6Z" fill="#3FAF4A" />
    </>
  ),
  // Armut: yeşil, sap
  5: (
    <>
      <path d="M32 12c-6 0-8 6-9 12-1 5-8 9-9 18-1 9 7 16 18 16s19-7 18-16c-1-9-8-13-9-18-1-6-3-12-9-12Z" fill="#9BCB3C" />
      <path d="M50 42c1 9-7 16-18 16s-19-7-18-16c3 6 10 10 18 10s15-4 18-10Z" fill="#6FA324" />
      <ellipse cx="22.5" cy="38" rx="3.6" ry="7" transform="rotate(15 22.5 38)" fill={parla} />
      <path d="M32 13c0-4 1-7 3-9" stroke="#6B3F1F" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M34 9c4-4 10-4 13-2-3 4-8 6-13 2Z" fill="#3FAF4A" />
    </>
  ),
  // Çilek: pembemsi kırmızı, sarı çekirdekler, yeşil taç
  6: (
    <>
      <path d="M32 59c-9-4-20-16-20-30 0-6 5-10 11-10 4 0 7 2 9 2s5-2 9-2c6 0 11 4 11 10 0 14-11 26-20 30Z" fill="#FF3F6C" />
      <path d="M52 30c-1 13-11 25-20 29-9-4-19-16-20-29 4 10 12 17 20 17s16-7 20-17Z" fill="#D9234F" />
      <ellipse cx="21" cy="30" rx="3.4" ry="6" transform="rotate(20 21 30)" fill={parla} />
      {[[26, 28], [38, 28], [32, 35], [24, 39], [40, 39], [32, 45], [28, 51], [36, 51]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx="1.3" ry="1.9" fill="#FFE07A" />)}
      <path d="M32 22l-6-8 6 3 1-9 3 9 7-3-5 8 9 1-9 4H24l-9-4Z" fill="#3FAF4A" />
    </>
  ),
};

/** Rakam / resim seçici: iki parçalı küçük anahtar */
/** Üç küçük meyve üst üste: "meyveli oyun" olduğu ilk bakışta anlaşılsın */
function MeyveDemeti() {
  return (
    <span className="mod-demet" aria-hidden="true">
      <Meyve v={1} className="mod-meyve" /><Meyve v={2} className="mod-meyve" /><Meyve v={3} className="mod-meyve" />
    </span>
  );
}

/** Rakam / meyve görünümü düğmesi. tek: telefon şeridi (dar). parla: meyveli oyun henüz denenmediyse birkaç kez hafifçe parlar. */
export function ModSecici({ resim, degistir, tek = false, dil: dilVerilen, parla = false }: { resim: boolean; degistir: (v: boolean) => void; tek?: boolean; dil?: Dil; parla?: boolean }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const m = kubiMetni(dil);
  const tam = resim ? m.rakamlarlaOyna : m.resimlerleOyna;
  return (
    <button type="button" className={`${tek ? 'mod-tek' : 'mod-dugme'}${parla && !resim ? ' mod-parla' : ''}`} onClick={() => degistir(!resim)} title={tam} aria-label={tam}>
      {resim ? <span className="mod-rakam" aria-hidden="true">123</span> : <MeyveDemeti />}
      <span className="mod-yazi" aria-hidden="true">{resim ? m.rakamlaOyna : m.meyveliOyna}</span>
    </button>
  );
}
