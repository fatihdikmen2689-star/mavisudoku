'use client';
/** Sayfadaki küçük canlı parçalar: gece yarısına geri sayım, seri (giriş yapılmışsa hesaptan, değilse bu cihazdan) ve süreler */
import { useEffect, useState } from 'react';
import { istatistikOku, type Istatistik } from '../lib/kayit.ts';
import { hesapSerisi, type SeriOzeti } from '../lib/hesapSeri.ts';
import { sureMetni, gunAnahtari } from '../lib/tarih.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { DIL, type Dil } from '../lib/dil/ayar.ts';

function kalanSaniye(tz: string) {
  const s = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(new Date());
  const [h, m, sn] = s.split(':').map(Number);
  return 86400 - (h * 3600 + m * 60 + sn);
}
const iki = (x: number) => String(x).padStart(2, '0');

/** Yeni günün bulmacasına kalan süre (dilin saat diliminde gece yarısı; Türkçe için TSİ) */
export function GeriSayim({ dil = 'tr', kisa = false }: { dil?: Dil; kisa?: boolean }) {
  const tz = DIL[dil].tz;
  const [k, setK] = useState<number | null>(null);
  useEffect(() => {
    setK(kalanSaniye(tz));
    const t = setInterval(() => setK(kalanSaniye(tz)), 1000);
    return () => clearInterval(t);
  }, [tz]);
  if (kisa) {
    // Saniyesiz, okunaklı: "5 sa 12 dk" / "31 dk"
    if (k == null) return <b className="sayi">--</b>;
    const dk = Math.max(1, Math.ceil(k / 60)); const sa = Math.floor(dk / 60); const kalanDk = dk % 60;
    return <b className="sayi">{sa > 0 ? `${sa} sa${kalanDk ? ` ${kalanDk} dk` : ''}` : `${kalanDk} dk`}</b>;
  }
  if (k == null) return <b className="sayi">--:--:--</b>;
  return <b className="sayi" style={{ color: 'var(--metin)', fontWeight: 600 }}>{iki(Math.floor(k / 3600))}:{iki(Math.floor((k % 3600) / 60))}:{iki(k % 60)}</b>;
}

function useIstatistik() {
  const [s, setS] = useState<Istatistik | null>(null);
  useEffect(() => setS(istatistikOku()), []);
  return s;
}

/** Giriş yapmış oyuncunun hesaptaki serisi (misafirde null) */
function useHesapSerisi() {
  const [h, setH] = useState<SeriOzeti | null>(null);
  useEffect(() => { hesapSerisi().then(setH); }, []);
  return h;
}

/** Mavi banttaki seri / çözülen / en iyi değerleri */
export function KisiselDegerler({ dil = 'tr' }: { dil?: Dil }) {
  const s = useIstatistik();
  const h = useHesapSerisi();
  const c = arayuz(dil).canli;
  const tz = DIL[dil].tz;
  const enIyi = s ? Object.values(s.enIyi).filter((x): x is number => typeof x === 'number') : [];
  const seri = h ? h.simdi : s && s.sonGun && (s.sonGun === gunAnahtari(new Date(), tz) || s.sonGun === gunAnahtari(new Date(Date.now() - 86400000), tz)) ? s.seri : 0;
  return (
    <dl>
      <div><dt>{c.seri}</dt><dd>{s ? c.gun(seri) : '—'}</dd></div>
      <div><dt>{c.puan}</dt><dd>{s ? (s.toplamPuan ?? 0).toLocaleString(DIL[dil].yerel) : '—'}</dd></div>
      <div><dt>{c.enIyi}</dt><dd>{enIyi.length ? sureMetni(Math.min(...enIyi)) : '—'}</dd></div>
    </dl>
  );
}

/** Son 7 günde çözülen günler */
export function HaftaTakvimi({ dil = 'tr' }: { dil?: Dil }) {
  const s = useIstatistik();
  const h = useHesapSerisi();
  const { tz, yerel } = DIL[dil];
  const gunler = Array.from({ length: 7 }, (_, k) => {
    const t = new Date(Date.now() - (6 - k) * 86400000);
    const anahtar = gunAnahtari(t, tz);
    const ad = new Intl.DateTimeFormat(yerel, { timeZone: tz, weekday: 'short' }).format(t).slice(0, 2);
    return { anahtar, ad };
  });
  const cozulen = new Set([...(s?.gunler ?? []), ...(h?.gunler ?? [])]);
  return (
    <div className="takvim suzul" aria-label={arayuz(dil).canli.sonYedi}>
      {gunler.map((g) => <span key={g.anahtar} className={cozulen.has(g.anahtar) ? 'dolu' : ''} title={g.anahtar}>{g.ad}</span>)}
    </div>
  );
}
