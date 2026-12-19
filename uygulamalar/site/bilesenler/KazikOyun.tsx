'use client';
import { Ç, useÇ, useYerel } from './Dil.tsx';
import type { ReactNode } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Kafes } from '@mavisudoku/motor';
import { useRouter } from 'next/navigation';
import { sureMetni } from '../lib/tarih.ts';
import { Simge } from './Oyun.tsx';
import { kaydirIsaretle, isaretliyseKaydir } from '../lib/kaydir.ts';
import { istatistikOku, type Istatistik } from '../lib/kayit.ts';
import { SonucSeri } from './SonucSeri.tsx';
import { HataBildirDugme } from './HataBildir.tsx';

/** Kazık (killer) sudoku: klasik kurallar + kafes toplamları; kafeste rakam tekrar etmez. İlerleme cihazda saklanır. */
interface Durum { g: number[]; n: number[]; s: number; bitti: boolean; hata: number }

const bitVar = (m: number, v: number) => (m & (1 << v)) !== 0;

/** Aynı seviyede rastgele yeni bir kazık bulmacasının adresi */
const yeniAdres = (seviye: 'kolay' | 'zor') =>
  `/kazik-sudoku-oyna?${new URLSearchParams({ ...(seviye === 'kolay' ? { seviye } : {}), b: String(Math.floor(Math.random() * 2 ** 31) + 1) })}`;

export function KazikOyun({ kafesler, verilen, cozum, anahtar, baslik, seviye, yanKart }: { kafesler: Kafes[]; verilen: string; cozum: string; anahtar: string; baslik: string; seviye: 'kolay' | 'zor'; yanKart?: ReactNode }) {
  const ç = useÇ();
  const yerel = useYerel();
  const router = useRouter();
  const [duraklat, setDuraklat] = useState(false);
  const ver = useMemo(() => [...verilen].map(Number), [verilen]);
  const coz = useMemo(() => [...cozum].map(Number), [cozum]);
  const kafesOf = useMemo(() => {
    const k = new Array(81).fill(-1);
    kafesler.forEach((x, i) => x.hucreler.forEach((h) => (k[h] = i)));
    return k;
  }, [kafesler]);
  const toplamHucresi = useMemo(() => new Map(kafesler.map((k) => [Math.min(...k.hucreler), k.toplam])), [kafesler]);
  const bos = useCallback((): Durum => ({ g: ver.slice(), n: new Array(81).fill(0), s: 0, bitti: false, hata: 0 }), [ver]);
  const [d, setD] = useState<Durum>(bos);
  const [secili, setSecili] = useState(-1);
  const [notModu, setNotModu] = useState(false);
  const [gecmis, setGecmis] = useState<Durum[]>([]);
  const yuklendi = useRef(false);
  const diyalog = useRef<HTMLDialogElement>(null);
  const oyunKutu = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<Istatistik | null>(null);
  // Tür ya da seviye seçilerek gelindiyse tahtaya kaydır (yalnızca görünüş)
  useEffect(() => { isaretliyseKaydir(oyunKutu.current); setSt(istatistikOku()); }, [anahtar]);
  const depo = `ms:kazik:${anahtar}`;

  useEffect(() => {
    try {
      const k = JSON.parse(localStorage.getItem(depo) ?? 'null') as Durum | null;
      if (k?.bitti) {
        // Bu bulmaca daha önce çözülmüş: çözülü tahta yerine yeni bulmaca aç (kayıt silinmez, yazılmaz)
        setD(bos()); setGecmis([]);
        router.replace(yerel(yeniAdres(seviye)), { scroll: false });
        return;
      }
      setD(k && Array.isArray(k.g) && k.g.length === 81 ? { ...bos(), ...k } : bos());
    } catch { setD(bos()); }
    setGecmis([]);
    yuklendi.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depo, bos]);
  useEffect(() => { if (yuklendi.current) try { localStorage.setItem(depo, JSON.stringify(d)); } catch { /* kapalı */ } }, [d, depo]);
  useEffect(() => {
    if (d.bitti || duraklat) return;
    const t = setInterval(() => { if (document.visibilityState === 'visible') setD((x) => (x.bitti ? x : { ...x, s: x.s + 1 })); }, 1000);
    return () => clearInterval(t);
  }, [d.bitti, duraklat]);

  const koy = useCallback((v: number) => {
    const i = secili;
    if (i < 0 || d.bitti || ver[i] || d.g[i] === coz[i]) return;
    setGecmis((g) => [...g.slice(-80), d]);
    if (notModu) {
      if (d.g[i]) return;
      const n = d.n.slice(); n[i] ^= 1 << v;
      setD({ ...d, n });
      return;
    }
    const g = d.g.slice(); g[i] = v;
    const n = d.n.slice(); n[i] = 0;
    let hata = d.hata;
    if (v === coz[i]) {
      for (let j = 0; j < 81; j++) {
        if (j === i) continue;
        const ayni = Math.floor(j / 9) === Math.floor(i / 9) || j % 9 === i % 9 || (Math.floor(j / 27) === Math.floor(i / 27) && Math.floor((j % 9) / 3) === Math.floor((i % 9) / 3)) || kafesOf[j] === kafesOf[i];
        if (ayni) n[j] &= ~(1 << v);
      }
    } else hata++;
    const bitti = g.every((x, k) => x === coz[k]);
    setD({ ...d, g, n, hata, bitti });
    if (bitti) setTimeout(() => diyalog.current?.showModal(), 700);
  }, [secili, d, ver, coz, notModu, kafesOf]);

  const sil = useCallback(() => {
    const i = secili;
    if (i < 0 || d.bitti || ver[i] || d.g[i] === coz[i]) return;
    setGecmis((g) => [...g.slice(-80), d]);
    const g = d.g.slice(); g[i] = 0;
    const n = d.n.slice(); n[i] = 0;
    setD({ ...d, g, n });
  }, [secili, d, ver, coz]);

  const geriAl = useCallback(() => {
    if (!gecmis.length || d.bitti) return;
    const onceki = gecmis[gecmis.length - 1];
    setD({ ...onceki, s: d.s });
    setGecmis((g) => g.slice(0, -1));
  }, [gecmis, d]);

  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); geriAl(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const v = Number(e.key);
      if (v >= 1 && v <= 9) { e.preventDefault(); koy(v); return; }
      if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); sil(); return; }
      if (e.key === 'n' || e.key === 'N') { setNotModu((m) => !m); return; }
      const ok: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
      if (ok[e.key]) {
        e.preventDefault();
        setSecili((s) => (s < 0 ? 0 : ((Math.floor(s / 9) + ok[e.key][0] + 9) % 9) * 9 + ((s % 9) + ok[e.key][1] + 9) % 9));
      }
    };
    window.addEventListener('keydown', tus);
    return () => window.removeEventListener('keydown', tus);
  }, [koy, sil, geriAl]);

  const sd = secili >= 0 ? d.g[secili] : 0;
  const kalan = d.g.filter((x, k) => x !== coz[k]).length;
  const adet = useMemo(() => {
    const a = new Array(10).fill(0);
    d.g.forEach((v, k) => { if (v && v === coz[k]) a[v]++; });
    return a;
  }, [d.g, coz]);
  const yeniOyun = () => {
    kaydirIsaretle();
    router.push(yerel(yeniAdres(seviye)));
  };

  return (
    <div className="oyun" ref={oyunKutu}>
      <div className="oyun-tahta">
        <div className="bilgi-satir">
          <span className="bilgi-hata"><em><Ç>Hata</Ç></em> <b><Ç>{d.hata}</Ç></b></span>
          <span className="bilgi-puan"><em><Ç>Kafes</Ç></em> <b><Ç>{kafesler.length}</Ç></b></span>
          {d.bitti ? (
            <span className="bilgi-sure"><em className="bilgi-seviye"><Ç>Kazık ·</Ç> {seviye === 'kolay' ? 'Kolay' : 'Zor'} ·</em><em className="bilgi-sure-ad"><Ç>Süre</Ç></em> <b>{sureMetni(d.s)}</b></span>
          ) : (
            /* Normal oyun ekranındaki gibi: süre kutusunun tamamı mavi duraklat düğmesi */
            <button type="button" className="bilgi-sure durdur-kutu" onClick={() => setDuraklat((x) => !x)} aria-label={duraklat ? ç('Devam et') : 'Duraklat'} aria-pressed={duraklat}>
              {duraklat
                ? <svg className="durdur-simge" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="currentColor" /></svg>
                : <svg className="durdur-simge" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4v12M13 4v12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>}
              <em className="bilgi-seviye"><Ç>Kazık ·</Ç> {seviye === 'kolay' ? 'Kolay' : 'Zor'} ·</em><em className="bilgi-sure-ad"><Ç>Süre</Ç></em> <b aria-live="off">{sureMetni(d.s)}</b>
            </button>
          )}
        </div>
        <div className="tahta kazik" data-n={9} style={{ ['--n' as string]: 9 }} role="grid" aria-label={ç('Kazık sudoku {0}', baslik)}>
          {Array.from({ length: 81 }, (_, i) => {
            const r = Math.floor(i / 9), c = i % 9, k = kafesOf[i];
            const kenar = [r === 0 || kafesOf[i - 9] !== k ? 'u' : '', c === 8 || kafesOf[i + 1] !== k ? 's' : '', r === 8 || kafesOf[i + 9] !== k ? 'a' : '', c === 0 || kafesOf[i - 1] !== k ? 'l' : ''].filter(Boolean).join(' ');
            const sinif = ['hucre', c % 3 === 2 && c < 8 ? 'sk' : '', r % 3 === 2 && r < 8 ? 'ak' : '', c === 8 ? 'sonS' : '', r === 8 ? 'sonA' : '',
              i === secili ? 'secili' : secili >= 0 && sd && d.g[i] === sd ? 'ayni' : secili >= 0 && (kafesOf[secili] === k) ? 'bolge' : '',
              !ver[i] && d.g[i] ? (d.g[i] === coz[i] ? 'girilen' : 'yanlis') : ''].filter(Boolean).join(' ');
            const toplam = toplamHucresi.get(i);
            return (
              <button key={i} type="button" className={sinif} onClick={() => setSecili(i)} tabIndex={-1}
                aria-label={ç('{0}. satır {1}. sütun{2}{3}', r + 1, c + 1, toplam ? ç(', kafes toplamı {0}', toplam) : '', d.g[i] ? `, ${d.g[i]}` : ç(', boş'))}>
                <span className={`kafes ${kenar}`} aria-hidden="true" />
                {toplam !== undefined && <span className="kafes-toplam" aria-hidden="true">{toplam}</span>}
                {duraklat ? '' : d.g[i] ? d.g[i] : d.n[i] ? (
                  <span className="notlar" aria-hidden="true" style={{ inset: '12px 3px 3px' }}>
                    {Array.from({ length: 9 }, (_, x) => <span key={x}>{bitVar(d.n[i], x + 1) ? x + 1 : ''}</span>)}
                  </span>
                ) : ''}
              </button>
            );
          })}
        </div>
        {duraklat && (
          <div className="perde">
            <p className="h3"><Ç>Duraklatıldı</Ç></p>
            <button type="button" className="dugme" onClick={() => setDuraklat(false)}><Ç>Devam et</Ç></button>
          </div>
        )}
      </div>

      <div className="oyun-panel">
        <div className="araclar" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          <button type="button" className="arac" onClick={geriAl} disabled={!gecmis.length || d.bitti}><span className="arac-yuvar"><Simge ad="geri" /></span><Ç>Geri al</Ç></button>
          <button type="button" className="arac" onClick={sil} disabled={d.bitti}><span className="arac-yuvar"><Simge ad="sil" /></span><Ç>Sil</Ç></button>
          <button type="button" className="arac" aria-pressed={notModu} onClick={() => setNotModu((m) => !m)} disabled={d.bitti}><span className="arac-yuvar"><Simge ad="not" /><i className="rozet">{notModu ? ç('AÇIK') : ç('KAPALI')}</i></span><Ç>Not</Ç></button>
        </div>
        <div className="tuslar" data-n={9}>
          {Array.from({ length: 9 }, (_, k) => (
            <button key={k} type="button" className="tus" onClick={() => koy(k + 1)} disabled={d.bitti || adet[k + 1] >= 9}>
              {adet[k + 1] >= 9 ? <span className="tus-tamam" aria-hidden="true">✓</span> : k + 1}<small aria-hidden="true">{9 - adet[k + 1] > 0 ? 9 - adet[k + 1] : ''}</small>
            </button>
          ))}
        </div>
        <button type="button" className="dugme yeni-oyun" onClick={yeniOyun}><Ç>Yeni oyun</Ç></button>
        <div className="panel-alt">
          <span><Ç>Kalan</Ç> <b><Ç>{kalan}</Ç></b></span>
          <HataBildirDugme cesit="panel" />
        </div>
        <HataBildirDugme cesit="satir" />
        {yanKart && <div className="yan-kart"><Ç>{yanKart}</Ç></div>}
        <p className="kucuk klavye-notu" style={{ fontSize: 12 }}><Ç>İlerlemen bu cihazda kaydedilir.</Ç></p>
      </div>

      <dialog ref={diyalog} className="diyalog" aria-labelledby="kazik-bitti" onClose={yeniOyun}>
        <p className="ust-baslik" style={{ marginBottom: 4 }}><Ç>Kazık sudoku ·</Ç> <Ç>{baslik}</Ç></p>
        <p id="kazik-bitti" className="h3" style={{ fontSize: 34 }}><Ç>Çözdün.</Ç></p>
        <dl>
          <div><dt><Ç>Süre</Ç></dt><dd>{sureMetni(d.s)}</dd></div>
          <div><dt><Ç>Hata</Ç></dt><dd><Ç>{d.hata}</Ç></dd></div>
          <div><dt><Ç>Kafes</Ç></dt><dd><Ç>{kafesler.length}</Ç></dd></div>
        </dl>
        <SonucSeri st={st} gunluk={false} rozetGosterildi={false} kendinSor />
        <div className="dugmeler">
          <button type="button" className="dugme" autoFocus onClick={() => diyalog.current?.close()}><Ç>Sıradaki: Kazık</Ç> {seviye === 'kolay' ? 'Kolay' : 'Zor'} ›</button>
          <button type="button" className="dugme dugme-gri" onClick={() => diyalog.current?.close()}><Ç>Kapat</Ç></button>
        </div>
      </dialog>
    </div>
  );
}
