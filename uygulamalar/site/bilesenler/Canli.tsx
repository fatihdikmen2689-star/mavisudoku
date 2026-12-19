'use client';
import { Ç } from './Dil.tsx';
import { useDil } from './Dil.tsx';
/** Sayfadaki küçük canlı parçalar: gece yarısına geri sayım, seri (giriş yapılmışsa hesaptan, değilse bu cihazdan) ve süreler */
import { useEffect, useState, type CSSProperties } from 'react';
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
export function GeriSayim({ dil: dilVerilen, kisa = false }: { dil?: Dil; kisa?: boolean }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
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
    return <b className="sayi">{arayuz(dil).gunlukBas.sure(sa, kalanDk)}</b>;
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

const ALEV = <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.6 2.2c.5 3.3-1.9 4.8-1.9 7.3 0 1.3.9 2.3 2.1 2.3 1.5 0 2.3-1.2 2.1-2.9 2.1 1.6 3.3 4 3.3 6.3A6.2 6.2 0 0 1 12 21.4 6.2 6.2 0 0 1 5.8 15c0-4.7 4.6-7.4 6.8-12.8z" /></svg>;

/** Günün sudokusu başlığındaki seri (bilgisayarda kutu, telefonda küçük hap). Yalnızca okur. */
export function GunlukSeriRozeti({ dil: dilVerilen }: { dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const g = arayuz(dil).gunlukBas;
  const s = useIstatistik();
  const h = useHesapSerisi();
  if (!s) return <div className="gunluk-karo-seri gunluk-karo-bekle" aria-hidden="true" />;
  const tz = DIL[dil].tz;
  const bugun = gunAnahtari(new Date(), tz), dun = gunAnahtari(new Date(Date.now() - 86400000), tz);
  const sonGun = h ? h.sonGun : s.sonGun;
  const seri = h ? h.simdi : s.sonGun && (s.sonGun === bugun || s.sonGun === dun) ? s.seri : 0;
  const bugunTamam = sonGun === bugun;
  const alt = bugunTamam ? g.bugunTamam : seri ? g.cozOlsun(seri + 1) : g.bugunCoz;
  return (
    <>
      <div className="gunluk-karo-seri">
        <span className="gunluk-karo-alev"><Ç>{ALEV}</Ç></span>
        <span><small><Ç>{alt}</Ç></small><b>{seri ? g.seri(seri) : g.basla}</b></span>
      </div>
      <span className="gunluk-karo-seri-hap"><Ç>{ALEV}</Ç>{seri ? g.hap(seri) : g.basla}</span>
    </>
  );
}

/** Günün sudokusu başlığındaki sayaç: kalan süre ve günün ilerleme çubuğu (telefonda hap içi dolar) */
export function GunlukSayac({ dil: dilVerilen }: { dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const g = arayuz(dil).gunlukBas;
  const tz = DIL[dil].tz;
  const [k, setK] = useState<number | null>(null);
  useEffect(() => {
    setK(kalanSaniye(tz));
    const t = setInterval(() => setK(kalanSaniye(tz)), 30000);
    return () => clearInterval(t);
  }, [tz]);
  const dolu = k == null ? '0%' : `${Math.round(((86400 - k) / 86400) * 1000) / 10}%`;
  return (
    <p className="gunluk-karo-sayac" aria-label={g.kalanEtiket} style={{ '--dolu': dolu } as CSSProperties}>
      <span className="gunluk-saat" aria-hidden="true" />
      <span><small><Ç>{g.yeniBulmacaya}</Ç></small><GeriSayim kisa dil={dil} /><span className="gunluk-karo-cubuk" aria-hidden="true"><i /></span></span>
    </p>
  );
}

/** Mavi banttaki seri / puan / en iyi değerleri (giriş yapılmışsa üçü de hesaptan, değilse bu cihazdan) */
export function KisiselDegerler({ dil: dilVerilen }: { dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const s = useIstatistik();
  const h = useHesapSerisi();
  const c = arayuz(dil).canli;
  const tz = DIL[dil].tz;
  const cihazEnIyi = s ? Object.values(s.enIyi).filter((x): x is number => typeof x === 'number') : [];
  const enIyi = h ? h.enIyi : cihazEnIyi.length ? Math.min(...cihazEnIyi) : null;
  const puan = h ? h.puan : s?.toplamPuan ?? 0;
  const seri = h ? h.simdi : s && s.sonGun && (s.sonGun === gunAnahtari(new Date(), tz) || s.sonGun === gunAnahtari(new Date(Date.now() - 86400000), tz)) ? s.seri : 0;
  return (
    <dl>
      <div><dt>{c.seri}</dt><dd>{s ? c.gun(seri) : '—'}</dd></div>
      <div><dt>{c.puan}</dt><dd>{s ? puan.toLocaleString(DIL[dil].yerel) : '—'}</dd></div>
      <div><dt><Ç>{c.enIyi}</Ç></dt><dd>{enIyi != null ? sureMetni(enIyi) : '—'}</dd></div>
    </dl>
  );
}

/** Son 7 günde çözülen günler */
export function HaftaTakvimi({ dil: dilVerilen }: { dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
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
      {gunler.map((g) => <span key={g.anahtar} className={cozulen.has(g.anahtar) ? 'dolu' : ''} title={g.anahtar}><Ç>{g.ad}</Ç></span>)}
    </div>
  );
}
