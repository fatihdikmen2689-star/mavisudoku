'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Kafes } from '@mavisudoku/motor';
import { sureMetni } from '../lib/tarih.ts';

/** Kazık (killer) sudoku: klasik kurallar + kafes toplamları; kafeste rakam tekrar etmez. İlerleme cihazda saklanır. */
interface Durum { g: number[]; n: number[]; s: number; bitti: boolean; hata: number }

const bitVar = (m: number, v: number) => (m & (1 << v)) !== 0;

export function KazikOyun({ kafesler, verilen, cozum, anahtar, baslik }: { kafesler: Kafes[]; verilen: string; cozum: string; anahtar: string; baslik: string }) {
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
  const depo = `ms:kazik:${anahtar}`;

  useEffect(() => {
    try {
      const k = JSON.parse(localStorage.getItem(depo) ?? 'null') as Durum | null;
      setD(k && Array.isArray(k.g) && k.g.length === 81 ? { ...bos(), ...k } : bos());
    } catch { setD(bos()); }
    setGecmis([]);
    yuklendi.current = true;
  }, [depo, bos]);
  useEffect(() => { if (yuklendi.current) try { localStorage.setItem(depo, JSON.stringify(d)); } catch { /* kapalı */ } }, [d, depo]);
  useEffect(() => {
    if (d.bitti) return;
    const t = setInterval(() => { if (document.visibilityState === 'visible') setD((x) => (x.bitti ? x : { ...x, s: x.s + 1 })); }, 1000);
    return () => clearInterval(t);
  }, [d.bitti]);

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

  return (
    <div className="oyun">
      <div className="oyun-tahta">
        <div className="tahta kazik" data-n={9} style={{ ['--n' as string]: 9 }} role="grid" aria-label={`Kazık sudoku ${baslik}`}>
          {Array.from({ length: 81 }, (_, i) => {
            const r = Math.floor(i / 9), c = i % 9, k = kafesOf[i];
            const kenar = [r === 0 || kafesOf[i - 9] !== k ? 'u' : '', c === 8 || kafesOf[i + 1] !== k ? 's' : '', r === 8 || kafesOf[i + 9] !== k ? 'a' : '', c === 0 || kafesOf[i - 1] !== k ? 'l' : ''].filter(Boolean).join(' ');
            const sinif = ['hucre', c % 3 === 2 && c < 8 ? 'sk' : '', r % 3 === 2 && r < 8 ? 'ak' : '', c === 8 ? 'sonS' : '', r === 8 ? 'sonA' : '',
              i === secili ? 'secili' : secili >= 0 && sd && d.g[i] === sd ? 'ayni' : secili >= 0 && (kafesOf[secili] === k) ? 'bolge' : '',
              !ver[i] && d.g[i] ? (d.g[i] === coz[i] ? 'girilen' : 'yanlis') : ''].filter(Boolean).join(' ');
            const toplam = toplamHucresi.get(i);
            return (
              <button key={i} type="button" className={sinif} onClick={() => setSecili(i)} tabIndex={-1}
                aria-label={`${r + 1}. satır ${c + 1}. sütun${toplam ? `, kafes toplamı ${toplam}` : ''}${d.g[i] ? `, ${d.g[i]}` : ', boş'}`}>
                <span className={`kafes ${kenar}`} aria-hidden="true" />
                {toplam !== undefined && <span className="kafes-toplam" aria-hidden="true">{toplam}</span>}
                {d.g[i] ? d.g[i] : d.n[i] ? (
                  <span className="notlar" aria-hidden="true" style={{ inset: '12px 3px 3px' }}>
                    {Array.from({ length: 9 }, (_, x) => <span key={x}>{bitVar(d.n[i], x + 1) ? x + 1 : ''}</span>)}
                  </span>
                ) : ''}
              </button>
            );
          })}
        </div>
      </div>
      <div className="oyun-panel">
        <div className="oyun-bas">
          <div>
            <p className="kucuk">Kazık sudoku · {baslik}</p>
            <p className="oyun-sure">{sureMetni(d.s)}</p>
          </div>
        </div>
        <div className="tuslar" data-n={9}>
          {Array.from({ length: 9 }, (_, k) => <button key={k} type="button" className="tus" onClick={() => koy(k + 1)} disabled={d.bitti}>{k + 1}</button>)}
        </div>
        <div className="dugmeler" style={{ gap: 8 }}>
          <button type="button" className="dugme dugme-gri" style={{ padding: '9px 16px', fontSize: 15 }} onClick={geriAl} disabled={!gecmis.length || d.bitti}>Geri al</button>
          <button type="button" className="dugme dugme-gri" style={{ padding: '9px 16px', fontSize: 15 }} onClick={sil} disabled={d.bitti}>Sil</button>
          <button type="button" className={`dugme ${notModu ? 'dugme-koyu' : 'dugme-gri'}`} style={{ padding: '9px 16px', fontSize: 15 }} aria-pressed={notModu} onClick={() => setNotModu((m) => !m)}>Not {notModu ? 'açık' : ''}</button>
        </div>
        <dl className="oyun-durum">
          <div><dt>Kalan</dt><dd>{kalan}</dd></div>
          <div><dt>Hata</dt><dd>{d.hata}</dd></div>
          <div><dt>Kafes</dt><dd>{kafesler.length}</dd></div>
        </dl>
        <button type="button" onClick={() => { setD(bos()); setGecmis([]); }} style={{ alignSelf: 'flex-start', background: 'none', border: 0, padding: 0, color: 'var(--ikincil)', cursor: 'pointer', fontSize: 15 }}>Baştan başla</button>
      </div>
      <dialog ref={diyalog} className="diyalog" aria-labelledby="kazik-bitti">
        <p className="ust-baslik" style={{ marginBottom: 4 }}>Kazık sudoku · {baslik}</p>
        <h2 id="kazik-bitti" className="h3" style={{ fontSize: 34 }}>Çözdün.</h2>
        <dl>
          <div><dt>Süre</dt><dd>{sureMetni(d.s)}</dd></div>
          <div><dt>Hata</dt><dd>{d.hata}</dd></div>
          <div><dt>Kafes</dt><dd>{kafesler.length}</dd></div>
        </dl>
        <div className="dugmeler"><button type="button" className="dugme" onClick={() => diyalog.current?.close()}>Kapat</button></div>
      </dialog>
    </div>
  );
}
