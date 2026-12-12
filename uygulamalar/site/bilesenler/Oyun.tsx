'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { duzen, ipucuPlani, kalinParcala, HATA_HAKKI, IPUCU_HAKKI, type SeviyeId, type IpucuPlani, type Boyut } from '@mavisudoku/motor';
import { SEVIYE, rastgeleNo } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import { kayitOku, kayitYaz, cozulduKaydet, istatistikOku, type OyunKaydi } from '../lib/kayit.ts';

export interface OyunProps {
  kimlik: string;
  baslik: string;
  seviye: SeviyeId;
  bulmaca: string;
  cozum: string;
  /** Günün sudokusu: seri sayılır */
  gunluk?: boolean;
}

type Hamle = { i: number; deger: number; not: number };

const rakamlar = (n: number) => Array.from({ length: n }, (_, k) => k + 1);
const bitVar = (m: number, v: number) => (m & (1 << v)) !== 0;

function Simge({ ad }: { ad: 'geri' | 'sil' | 'not' | 'ipucu' }) {
  const ortak = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (ad === 'geri') return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...ortak} d="M7 5 3 9l4 4" /><path {...ortak} d="M3 9h9a5 5 0 0 1 0 10h-2" /></svg>;
  if (ad === 'sil') return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...ortak} d="M7 4h10v12H7l-5-6z" /><path {...ortak} d="m10 8 4 4m0-4-4 4" /></svg>;
  if (ad === 'not') return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...ortak} d="M13.5 3.5 16.5 6.5 7 16H4v-3z" /><path {...ortak} d="m11.5 5.5 3 3" /></svg>;
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...ortak} d="M10 2.5a5.5 5.5 0 0 0-3 10.1V15h6v-2.4a5.5 5.5 0 0 0-3-10.1Z" /><path {...ortak} d="M8 17.5h4" /></svg>;
}

export function Oyun({ kimlik, baslik, seviye, bulmaca, cozum, gunluk = false }: OyunProps) {
  const router = useRouter();
  const n = Math.round(Math.sqrt(bulmaca.length)) as Boyut;
  const d = useMemo(() => duzen(n), [n]);
  const bas = useMemo(() => [...bulmaca].map(Number), [bulmaca]);
  const coz = useMemo(() => [...cozum].map(Number), [cozum]);
  const hataHakki = HATA_HAKKI[seviye];
  const ipucuHakki = IPUCU_HAKKI[seviye];

  const [girilen, setGirilen] = useState<number[]>(() => new Array(n * n).fill(0));
  const [notlar, setNotlar] = useState<number[]>(() => new Array(n * n).fill(0));
  const [secili, setSecili] = useState<number>(-1);
  const [notModu, setNotModu] = useState(false);
  const [hata, setHata] = useState(0);
  const [ipucu, setIpucu] = useState(0);
  const [sure, setSure] = useState(0);
  const [duraklat, setDuraklat] = useState(false);
  const [bitti, setBitti] = useState(false);
  const [hakBitti, setHakBitti] = useState(false);
  const [gecmis, setGecmis] = useState<Hamle[][]>([]);
  const [plan, setPlan] = useState<IpucuPlani | null>(null);
  const [adim, setAdim] = useState(0);
  const [yeni, setYeni] = useState<number>(-1);
  const [dalga, setDalga] = useState<Set<number>>(new Set());
  const [yuklendi, setYuklendi] = useState(false);
  const [enIyi, setEnIyi] = useState<number | null>(null);
  const diyalog = useRef<HTMLDialogElement>(null);

  // Kayıtlı oyunu yükle
  useEffect(() => {
    const k = kayitOku(kimlik);
    if (k && k.girilen.length === n * n) {
      setGirilen(k.girilen); setNotlar(k.notlar); setHata(k.hata); setIpucu(k.ipucu); setSure(k.sure); setBitti(k.bitti);
    }
    setEnIyi(istatistikOku().enIyi[seviye] ?? null);
    setYuklendi(true);
  }, [kimlik, n, seviye]);

  // Kaydet
  useEffect(() => {
    if (!yuklendi) return;
    const k: OyunKaydi = { girilen, notlar, hata, ipucu, sure, bitti, seviye, baslik, tarih: Date.now() };
    kayitYaz(kimlik, k);
  }, [yuklendi, kimlik, girilen, notlar, hata, ipucu, sure, bitti, seviye, baslik]);

  // Sayaç: sekme gizliyken, duraklatılınca ya da bitince durur
  useEffect(() => {
    if (!yuklendi || bitti || duraklat || hakBitti) return;
    const t = setInterval(() => { if (document.visibilityState === 'visible') setSure((s) => s + 1); }, 1000);
    return () => clearInterval(t);
  }, [yuklendi, bitti, duraklat, hakBitti]);

  const deger = (i: number) => bas[i] || girilen[i];
  const dogruMu = (i: number) => bas[i] !== 0 || girilen[i] === coz[i];
  const kalan = useMemo(() => bas.reduce((t, v, i) => t + (v || girilen[i] === coz[i] ? 0 : 1), 0), [bas, girilen, coz]);
  const adet = useMemo(() => {
    const a = new Array(n + 1).fill(0);
    for (let i = 0; i < n * n; i++) { const v = bas[i] || (girilen[i] === coz[i] ? girilen[i] : 0); if (v) a[v]++; }
    return a;
  }, [bas, girilen, coz, n]);

  const bitir = useCallback((sonSure: number) => {
    setBitti(true);
    setPlan(null);
    const st = cozulduKaydet({ seviye, sure: sonSure, gunluk, kimlik });
    setEnIyi(st.enIyi[seviye] ?? null);
    setTimeout(() => diyalog.current?.showModal(), 900);
  }, [seviye, gunluk, kimlik]);

  /** Birim tamamlanınca kısa bir dalga */
  const dalgaBaslat = (i: number, yeniGirilen: number[]) => {
    const tamam = new Set<number>();
    for (const b of [d.birimler[d.satirOf[i]], d.birimler[n + d.sutunOf[i]], d.birimler[2 * n + d.kutuOf[i]]]) {
      if (b.every((j) => (bas[j] || yeniGirilen[j]) === coz[j])) b.forEach((j) => tamam.add(j));
    }
    if (tamam.size) { setDalga(tamam); setTimeout(() => setDalga(new Set()), 800); }
  };

  const yaz = useCallback((v: number, i = secili, ipucuyla = false) => {
    if (i < 0 || bitti || duraklat || hakBitti || bas[i]) return;
    if (girilen[i] === coz[i]) return; // doğru rakam kilitli
    if (notModu && !ipucuyla) {
      if (girilen[i]) return;
      setGecmis((g) => [...g, [{ i, deger: girilen[i], not: notlar[i] }]]);
      setNotlar((ns) => { const k = ns.slice(); k[i] ^= 1 << v; return k; });
      return;
    }
    const hamleler: Hamle[] = [{ i, deger: girilen[i], not: notlar[i] }];
    const yeniGirilen = girilen.slice(); yeniGirilen[i] = v;
    const yeniNot = notlar.slice(); yeniNot[i] = 0;
    if (v === coz[i]) {
      // Komşulardaki bu rakamın notlarını sil
      for (const j of d.komsular[i]) if (bitVar(yeniNot[j], v)) { hamleler.push({ i: j, deger: girilen[j], not: notlar[j] }); yeniNot[j] &= ~(1 << v); }
    }
    setGecmis((g) => [...g, hamleler]);
    setGirilen(yeniGirilen);
    setNotlar(yeniNot);
    setYeni(i);
    if (v !== coz[i] && !ipucuyla) {
      const h = hata + 1;
      setHata(h);
      if (hataHakki !== null && h >= hataHakki) setHakBitti(true);
    } else {
      dalgaBaslat(i, yeniGirilen);
      const kalanYeni = bas.reduce((t, b, k) => t + (b || yeniGirilen[k] === coz[k] ? 0 : 1), 0);
      if (kalanYeni === 0) bitir(sure);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secili, bitti, duraklat, hakBitti, bas, girilen, coz, notModu, notlar, d, hata, hataHakki, sure, bitir]);

  const sil = useCallback(() => {
    const i = secili;
    if (i < 0 || bitti || bas[i] || girilen[i] === coz[i]) return;
    if (!girilen[i] && !notlar[i]) return;
    setGecmis((g) => [...g, [{ i, deger: girilen[i], not: notlar[i] }]]);
    setGirilen((gs) => { const k = gs.slice(); k[i] = 0; return k; });
    setNotlar((ns) => { const k = ns.slice(); k[i] = 0; return k; });
  }, [secili, bitti, bas, girilen, coz, notlar]);

  const geriAl = useCallback(() => {
    if (bitti || !gecmis.length) return;
    const son = gecmis[gecmis.length - 1];
    setGirilen((gs) => { const k = gs.slice(); for (const h of [...son].reverse()) k[h.i] = h.deger; return k; });
    setNotlar((ns) => { const k = ns.slice(); for (const h of [...son].reverse()) k[h.i] = h.not; return k; });
    setGecmis((g) => g.slice(0, -1));
    setSecili(son[0].i);
  }, [bitti, gecmis]);

  const ipucuIste = useCallback(() => {
    if (bitti || duraklat || hakBitti) return;
    if (plan) { setPlan(null); return; }
    if (ipucu >= ipucuHakki) return;
    const p = ipucuPlani(bas, girilen, coz, d, secili);
    if (!p) return;
    setPlan(p); setAdim(0); setSecili(-1);
  }, [bitti, duraklat, hakBitti, plan, ipucu, ipucuHakki, bas, girilen, coz, d, secili]);

  const ipucuIlerle = () => {
    if (!plan) return;
    if (adim < plan.adimlar.length - 1) { setAdim(adim + 1); return; }
    setIpucu((k) => k + 1);
    setSecili(plan.hucre);
    const p = plan;
    setPlan(null);
    yaz(p.rakam, p.hucre, true);
  };

  // Klavye
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); geriAl(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const v = Number(e.key);
      if (v >= 1 && v <= n) { e.preventDefault(); yaz(v); return; }
      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') { e.preventDefault(); sil(); return; }
      if (e.key === 'n' || e.key === 'N') { setNotModu((m) => !m); return; }
      if (e.key === 'h' || e.key === 'H') { ipucuIste(); return; }
      if (e.key === 'Escape') { setPlan(null); setSecili(-1); return; }
      const ok: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
      if (ok[e.key]) {
        e.preventDefault();
        setSecili((s) => {
          if (s < 0) return 0;
          const r = (Math.floor(s / n) + ok[e.key][0] + n) % n, c = ((s % n) + ok[e.key][1] + n) % n;
          return r * n + c;
        });
      }
    };
    window.addEventListener('keydown', tus);
    return () => window.removeEventListener('keydown', tus);
  }, [n, yaz, sil, geriAl, ipucuIste]);

  const bastanBasla = () => {
    setGirilen(new Array(n * n).fill(0)); setNotlar(new Array(n * n).fill(0));
    setHata(0); setIpucu(0); setSure(0); setBitti(false); setHakBitti(false); setGecmis([]); setPlan(null); setSecili(-1);
    diyalog.current?.close();
  };
  const yeniBulmaca = () => router.push(`/bulmaca/${rastgeleNo(seviye)}`);

  // Vurgular
  const sd = secili >= 0 ? deger(secili) : 0;
  const plAdim = plan?.adimlar[adim];
  const ipVurgu = new Set(plAdim?.vurgu ?? []);
  const ipEngel = new Set(plAdim?.engel ?? []);

  const sinif = (i: number) => {
    const r = d.satirOf[i], c = d.sutunOf[i];
    const k: string[] = ['hucre'];
    if ((c + 1) % d.kutuSutun === 0 && c < n - 1) k.push('sk');
    if ((r + 1) % d.kutuSatir === 0 && r < n - 1) k.push('ak');
    if (c === n - 1) k.push('sonS');
    if (r === n - 1) k.push('sonA');
    if (plan) {
      if (plAdim?.hedefGoster && i === plan.hucre) k.push('ipucu-hedef');
      if (ipEngel.has(i)) k.push('ipucu-engel'); else if (ipVurgu.has(i)) k.push('ipucu-vurgu');
    } else if (secili >= 0) {
      if (i === secili) k.push('secili');
      else if (sd && deger(i) === sd) k.push('ayni');
      else if (d.satirOf[i] === d.satirOf[secili] || d.sutunOf[i] === d.sutunOf[secili] || d.kutuOf[i] === d.kutuOf[secili]) k.push('bolge');
    }
    if (!bas[i] && girilen[i]) k.push(girilen[i] === coz[i] ? 'girilen' : 'yanlis');
    if (i === yeni) k.push('yeni');
    if (dalga.has(i)) k.push('dalga');
    return k.join(' ');
  };

  const etiket = (i: number) => {
    const v = deger(i);
    const yerAd = `${d.satirOf[i] + 1}. satır ${d.sutunOf[i] + 1}. sütun`;
    if (!v) return `${yerAd}, boş${notlar[i] ? `, notlar ${rakamlar(n).filter((x) => bitVar(notlar[i], x)).join(' ')}` : ''}`;
    return `${yerAd}, ${v}${bas[i] ? '' : dogruMu(i) ? '' : ', yanlış'}`;
  };

  const hataMetni = hataHakki === null ? String(hata) : `${hata} / ${hataHakki}`;
  const notRakamlari = n === 9 ? rakamlar(9) : rakamlar(n);

  const basBilgi = (
    <div className="oyun-bas">
      <div>
        <p className="kucuk">{SEVIYE[seviye].ad} · {baslik}</p>
        <p className="oyun-sure" aria-live="off">{sureMetni(sure)}</p>
      </div>
      {!bitti && <button type="button" className="dugme dugme-gri" onClick={() => setDuraklat((x) => !x)} style={{ padding: '10px 18px', fontSize: 15, fontWeight: 500 }}>{duraklat ? 'Devam' : 'Duraklat'}</button>}
    </div>
  );

  return (
    <div className="oyun">
      <div className="oyun-tahta">
        <div className="mobil-bas">{basBilgi}</div>
        <div className={`tahta${duraklat ? ' bulanik' : ''}`} data-n={n} style={{ ['--n' as string]: n }} role="grid" aria-label={`${baslik}, ${SEVIYE[seviye].ad}`}>
          {Array.from({ length: n * n }, (_, i) => (
            <button key={i} type="button" className={sinif(i)} onClick={() => { setPlan(null); setSecili(i); }} aria-label={etiket(i)} aria-pressed={i === secili} tabIndex={i === Math.max(secili, 0) ? 0 : -1}>
              {duraklat ? '' : deger(i) ? deger(i) : notlar[i] ? (
                <span className="notlar" aria-hidden="true">
                  {notRakamlari.map((x) => <span key={x} className={sd === x ? 'esles' : ''}>{bitVar(notlar[i], x) ? x : ''}</span>)}
                </span>
              ) : ''}
            </button>
          ))}
        </div>
        {duraklat && (
          <div className="perde">
            <p className="h3">Duraklatıldı</p>
            <p className="kucuk">{sureMetni(sure)} · {SEVIYE[seviye].ad}</p>
            <button type="button" className="dugme" onClick={() => setDuraklat(false)}>Devam et</button>
          </div>
        )}
        {hakBitti && !bitti && (
          <div className="perde" role="alertdialog" aria-labelledby="hak-baslik">
            <p className="h3" id="hak-baslik">{hataHakki} hata yaptın</p>
            <p className="orta-metin" style={{ fontSize: 17, maxWidth: 340 }}>Hata hakkın bitti. İstersen kaldığın yerden devam et ya da bulmacaya baştan başla.</p>
            <div className="dugmeler" style={{ justifyContent: 'center', gap: 12 }}>
              <button type="button" className="dugme" onClick={() => setHakBitti(false)}>Devam et</button>
              <button type="button" className="dugme dugme-gri" onClick={bastanBasla}>Baştan başla</button>
            </div>
          </div>
        )}
      </div>

      <div className="oyun-panel">
        {basBilgi}

        {plan && plAdim ? (
          <div className="ipucu-kutu" role="status">
            <b className="bas">{plAdim.baslik}</b>
            <p>{kalinParcala(plAdim.metin).map((p, k) => (p.kalin ? <strong key={k}>{p.metin}</strong> : <span key={k}>{p.metin}</span>))}</p>
            <div className="dugmeler">
              <button type="button" className="dugme" onClick={ipucuIlerle}>{adim < plan.adimlar.length - 1 ? 'Devam' : `${plan.rakam} yerleştir`}</button>
              <button type="button" className="dugme dugme-gri" onClick={() => setPlan(null)}>Kapat</button>
            </div>
          </div>
        ) : (
          <div className="tuslar" data-n={n}>
            {rakamlar(n).map((v) => (
              <button key={v} type="button" className="tus" onClick={() => yaz(v)} disabled={adet[v] >= n || bitti} aria-label={`${v}${notModu ? ' not' : ''}`}>
                {v}<small aria-hidden="true">{n - adet[v] > 0 ? n - adet[v] : ''}</small>
              </button>
            ))}
          </div>
        )}

        <div className="araclar">
          <button type="button" className="arac" onClick={geriAl} disabled={!gecmis.length || bitti}><Simge ad="geri" />Geri al</button>
          <button type="button" className="arac" onClick={sil} disabled={bitti}><Simge ad="sil" />Sil</button>
          <button type="button" className="arac" aria-pressed={notModu} onClick={() => setNotModu((m) => !m)} disabled={bitti}><Simge ad="not" />Not {notModu ? 'açık' : ''}</button>
          <button type="button" className="arac" onClick={ipucuIste} disabled={bitti || (ipucu >= ipucuHakki && !plan)}><Simge ad="ipucu" />İpucu <em>{ipucuHakki - ipucu}</em></button>
        </div>

        <dl className="oyun-durum">
          <div><dt>Kalan</dt><dd>{kalan}</dd></div>
          <div><dt>Hata</dt><dd>{hataMetni}</dd></div>
          <div><dt>En iyin</dt><dd>{sureMetni(enIyi)}</dd></div>
        </dl>

        <div className="dugmeler" style={{ gap: 20 }}>
          {gunluk ? <Link href={`/oyna/${seviye}`} className="bag" style={{ fontSize: 15 }}>Başka bir {SEVIYE[seviye].ad.toLocaleLowerCase('tr')} bulmaca</Link>
            : <button type="button" className="bag" onClick={yeniBulmaca} style={{ background: 'none', border: 0, padding: 0, color: 'var(--mavi)', cursor: 'pointer', fontSize: 15 }}>Yeni {SEVIYE[seviye].ad.toLocaleLowerCase('tr')} bulmaca</button>}
          <button type="button" onClick={bastanBasla} style={{ background: 'none', border: 0, padding: 0, color: 'var(--ikincil)', cursor: 'pointer', fontSize: 15 }}>Baştan başla</button>
        </div>
        <p className="kucuk" style={{ fontSize: 12 }}>Klavye: 1–{n} rakam, oklar hareket, N not, H ipucu, ⌫ sil, Ctrl+Z geri al. İlerlemen bu cihazda kaydedilir.</p>
      </div>

      <dialog ref={diyalog} className="diyalog" aria-labelledby="bitti-baslik">
        <p className="ust-baslik" style={{ marginBottom: 4 }}>{SEVIYE[seviye].ad} · {baslik}</p>
        <h2 id="bitti-baslik" className="h3" style={{ fontSize: 34 }}>Çözdün.</h2>
        <dl>
          <div><dt>Süre</dt><dd>{sureMetni(sure)}</dd></div>
          <div><dt>Hata</dt><dd>{hata}</dd></div>
          <div><dt>İpucu</dt><dd>{ipucu}</dd></div>
        </dl>
        {enIyi === sure && <p className="kucuk" style={{ marginBottom: 18 }}>Bu seviyedeki en iyi süren.</p>}
        <div className="dugmeler">
          <button type="button" className="dugme" onClick={() => { diyalog.current?.close(); yeniBulmaca(); }}>Yeni bulmaca</button>
          <button type="button" className="dugme dugme-gri" onClick={() => diyalog.current?.close()}>Kapat</button>
        </div>
      </dialog>
    </div>
  );
}
