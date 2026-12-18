'use client';
/** Sayfadaki küçük canlı parçalar: gece yarısına geri sayım, seri (giriş yapılmışsa hesaptan, değilse bu cihazdan) ve süreler */
import { useEffect, useState } from 'react';
import { istatistikOku, type Istatistik } from '../lib/kayit.ts';
import { hesapSerisi, type SeriOzeti } from '../lib/hesapSeri.ts';
import { sureMetni, gunAnahtari } from '../lib/tarih.ts';

function kalanSaniye() {
  const s = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(new Date());
  const [h, m, sn] = s.split(':').map(Number);
  return 86400 - (h * 3600 + m * 60 + sn);
}
const iki = (x: number) => String(x).padStart(2, '0');

/** Yeni günün bulmacasına kalan süre (TSİ gece yarısı) */
export function GeriSayim() {
  const [k, setK] = useState<number | null>(null);
  useEffect(() => {
    setK(kalanSaniye());
    const t = setInterval(() => setK(kalanSaniye()), 1000);
    return () => clearInterval(t);
  }, []);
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
export function KisiselDegerler() {
  const s = useIstatistik();
  const h = useHesapSerisi();
  const enIyi = s ? Object.values(s.enIyi).filter((x): x is number => typeof x === 'number') : [];
  const seri = h ? h.simdi : s && s.sonGun && (s.sonGun === gunAnahtari() || s.sonGun === gunAnahtari(new Date(Date.now() - 86400000))) ? s.seri : 0;
  return (
    <dl>
      <div><dt>Seri</dt><dd>{s ? `${seri} gün` : '—'}</dd></div>
      <div><dt>Puan</dt><dd>{s ? (s.toplamPuan ?? 0).toLocaleString('tr-TR') : '—'}</dd></div>
      <div><dt>En iyi</dt><dd>{enIyi.length ? sureMetni(Math.min(...enIyi)) : '—'}</dd></div>
    </dl>
  );
}

/** Son 7 günde çözülen günler */
export function HaftaTakvimi() {
  const s = useIstatistik();
  const h = useHesapSerisi();
  const gunler = Array.from({ length: 7 }, (_, k) => {
    const t = new Date(Date.now() - (6 - k) * 86400000);
    const anahtar = gunAnahtari(t);
    const ad = new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', weekday: 'short' }).format(t).slice(0, 2);
    return { anahtar, ad };
  });
  const cozulen = new Set([...(s?.gunler ?? []), ...(h?.gunler ?? [])]);
  return (
    <div className="takvim suzul" aria-label="Son yedi gün">
      {gunler.map((g) => <span key={g.anahtar} className={cozulen.has(g.anahtar) ? 'dolu' : ''} title={g.anahtar}>{g.ad}</span>)}
    </div>
  );
}
