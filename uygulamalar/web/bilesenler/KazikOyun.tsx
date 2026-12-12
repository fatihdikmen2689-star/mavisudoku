'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Kafes } from '@mavisudoku/motor';

/**
 * Kazık (killer) sudoku oyun alanı. Bulmaca sunucudan gelir; ilerleme (rakamlar, notlar, süre)
 * cihazda saklanır. Kurallar: klasik sudoku + kafes toplamları, kafeste rakam tekrar etmez.
 */
interface Durum { g: number[]; n: number[]; s: number; bitti: boolean }

const BIT = (d: number) => 1 << (d - 1);
const sureYaz = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function KazikOyun({ kafesler, verilen, cozum, anahtar }: { kafesler: Kafes[]; verilen: string; cozum: string; anahtar: string }) {
  const ver = useMemo(() => [...verilen].map(Number), [verilen]);
  const coz = useMemo(() => [...cozum].map(Number), [cozum]);
  const kafesOf = useMemo(() => {
    const k = new Array(81).fill(-1);
    kafesler.forEach((x, i) => x.hucreler.forEach((h) => (k[h] = i)));
    return k;
  }, [kafesler]);
  const bos = (): Durum => ({ g: ver.slice(), n: new Array(81).fill(0), s: 0, bitti: false });
  const [d, setD] = useState<Durum>(bos);
  const [secili, setSecili] = useState(-1);
  const [notModu, setNotModu] = useState(false);
  const yuklendi = useRef(false);
  const depo = `kazik:${anahtar}`;

  // Kayıtlı ilerlemeyi yükle
  useEffect(() => {
    try {
      const k = JSON.parse(localStorage.getItem(depo) ?? 'null') as Durum | null;
      if (k && Array.isArray(k.g) && k.g.length === 81 && k.g.every((v, i) => !ver[i] || v === ver[i])) setD(k);
      else setD(bos());
    } catch { setD(bos()); }
    yuklendi.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depo]);
  useEffect(() => { if (yuklendi.current) try { localStorage.setItem(depo, JSON.stringify(d)); } catch { /* depolama kapalı */ } }, [d, depo]);
  // Süre: sekme görünürken ve bulmaca bitmemişken işler
  useEffect(() => {
    if (d.bitti) return;
    const t = setInterval(() => { if (document.visibilityState === 'visible') setD((x) => (x.bitti ? x : { ...x, s: x.s + 1 })); }, 1000);
    return () => clearInterval(t);
  }, [d.bitti]);

  const cakisan = useMemo(() => {
    const c = new Set<number>();
    const birimler: number[][] = [];
    for (let i = 0; i < 9; i++) {
      birimler.push(Array.from({ length: 9 }, (_, k) => i * 9 + k), Array.from({ length: 9 }, (_, k) => k * 9 + i));
      const r0 = Math.floor(i / 3) * 3, c0 = (i % 3) * 3;
      birimler.push(Array.from({ length: 9 }, (_, k) => (r0 + Math.floor(k / 3)) * 9 + c0 + (k % 3)));
    }
    for (const k of kafesler) birimler.push(k.hucreler);
    for (const b of birimler) {
      const gor = new Map<number, number>();
      for (const h of b) {
        const v = d.g[h];
        if (!v) continue;
        if (gor.has(v)) { c.add(h); c.add(gor.get(v)!); } else gor.set(v, h);
      }
    }
    // Dolu kafesin toplamı tutmuyorsa ya da yarım kafes toplamı aştıysa
    for (const k of kafesler) {
      const t = k.hucreler.reduce((s, h) => s + d.g[h], 0);
      const dolu = k.hucreler.every((h) => d.g[h]);
      if ((dolu && t !== k.toplam) || t > k.toplam) k.hucreler.forEach((h) => d.g[h] && !ver[h] && c.add(h));
    }
    return c;
  }, [d.g, kafesler, ver]);

  const yaz = useCallback((v: number) => {
    if (secili < 0 || ver[secili] || d.bitti) return;
    setD((x) => {
      const g = x.g.slice(), n = x.n.slice();
      if (notModu && v) { if (!g[secili]) n[secili] ^= BIT(v); return { ...x, n }; }
      g[secili] = g[secili] === v ? 0 : v;
      if (v && g[secili]) {
        n[secili] = 0;
        // Aynı satır, sütun, kutu ve kafesteki notlardan bu rakamı sil
        const r = Math.floor(secili / 9), c = secili % 9, kb = Math.floor(r / 3) * 3, kc = Math.floor(c / 3) * 3;
        for (let i = 0; i < 81; i++) {
          const ri = Math.floor(i / 9), ci = i % 9;
          if (ri === r || ci === c || (Math.floor(ri / 3) * 3 === kb && Math.floor(ci / 3) * 3 === kc) || kafesOf[i] === kafesOf[secili]) n[i] &= ~BIT(v);
        }
      }
      const bitti = g.every((h, i) => h === coz[i]);
      return { ...x, g, n, bitti };
    });
  }, [secili, ver, d.bitti, notModu, kafesOf, coz]);

  const tusla = (e: React.KeyboardEvent) => {
    if (/^[1-9]$/.test(e.key)) { yaz(Number(e.key)); e.preventDefault(); return; }
    if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') { if (secili >= 0 && !ver[secili]) setD((x) => { const g = x.g.slice(), n = x.n.slice(); g[secili] = 0; n[secili] = 0; return { ...x, g, n }; }); e.preventDefault(); return; }
    if (e.key === 'n' || e.key === 'N') { setNotModu((m) => !m); return; }
    const ok = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[e.key as string];
    if (ok) { e.preventDefault(); setSecili((s) => { const y = (s < 0 ? 40 : s) + ok; return y < 0 || y > 80 ? s : y; }); }
  };

  const vurgu = useMemo(() => {
    const v = new Set<number>();
    if (secili < 0) return v;
    const r = Math.floor(secili / 9), c = secili % 9;
    for (let i = 0; i < 81; i++) {
      const ri = Math.floor(i / 9), ci = i % 9;
      if (ri === r || ci === c || (Math.floor(ri / 3) === Math.floor(r / 3) && Math.floor(ci / 3) === Math.floor(c / 3))) v.add(i);
    }
    return v;
  }, [secili]);
  const kalan = (r: number) => 9 - d.g.filter((v) => v === r).length;

  return (
    <div className="kz-oyun">
      <div className="kz-ust">
        <span className="kz-sure" aria-label="Geçen süre">⏱ {sureYaz(d.s)}</span>
        {d.bitti && <strong className="kz-tebrik" role="status">Tebrikler! {sureYaz(d.s)} sürede çözdün.</strong>}
      </div>
      <div className="tahta n9 kz-tahta" style={{ gridTemplateColumns: 'repeat(9, 1fr)' }} tabIndex={0} onKeyDown={tusla} aria-label="Kazık sudoku ızgarası: bir hücre seç ve rakam yaz">
        {d.g.map((v, i) => {
          const r = Math.floor(i / 9), c = i % 9, k = kafesOf[i];
          const ayri = (j: number) => kafesOf[j] !== k;
          const kenar = [r === 0 || ayri(i - 9), c === 8 || ayri(i + 1), r === 8 || ayri(i + 9), c === 0 || ayri(i - 1)];
          const ilk = kafesler[k].hucreler[0] === i;
          const sinif = ['hucre', 'kz-hucre', ver[i] ? 'verilen' : '',
            (c + 1) % 3 === 0 && c < 8 ? 'kalin-sag' : '', (r + 1) % 3 === 0 && r < 8 ? 'kalin-alt' : '',
            c === 8 ? 'son-sutun' : '', r === 8 ? 'son-satir' : '',
            cakisan.has(i) ? 'yanlis' : secili >= 0 && v && d.g[secili] === v ? 'ayni' : vurgu.has(i) ? 'bolge' : '',
            i === secili ? 'secili' : ''].filter(Boolean).join(' ');
          return (
            <button key={i} type="button" className={sinif} onClick={() => setSecili(i)}
              aria-label={`Satır ${r + 1}, sütun ${c + 1}${ilk ? `, kafes toplamı ${kafesler[k].toplam}` : ''}${v ? `: ${v}` : ', boş'}`}>
              <span className="kz-kafes" style={{ borderTopStyle: kenar[0] ? 'dashed' : 'none', borderRightStyle: kenar[1] ? 'dashed' : 'none', borderBottomStyle: kenar[2] ? 'dashed' : 'none', borderLeftStyle: kenar[3] ? 'dashed' : 'none', top: kenar[0] ? 3 : -1, right: kenar[1] ? 3 : -1, bottom: kenar[2] ? 3 : -1, left: kenar[3] ? 3 : -1 }} aria-hidden="true" />
              {ilk && <span className="kz-toplam" aria-hidden="true">{kafesler[k].toplam}</span>}
              {v ? <span className="d">{v}</span> : d.n[i] ? (
                <span className="notlar kz-notlar" aria-hidden="true" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  {Array.from({ length: 9 }, (_, x) => <span key={x}>{d.n[i] & BIT(x + 1) ? x + 1 : ''}</span>)}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      <div className="kz-kontrol">
        <div className="araclar">
          <button type="button" className={notModu ? 'acik' : ''} aria-pressed={notModu} onClick={() => setNotModu((m) => !m)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z" /><path d="M13 7l4 4" /></svg>Not {notModu ? 'açık' : 'kapalı'}
          </button>
          <button type="button" onClick={() => { if (secili >= 0 && !ver[secili]) setD((x) => { const g = x.g.slice(), n = x.n.slice(); g[secili] = 0; n[secili] = 0; return { ...x, g, n }; }); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6H9l-5 6 5 6h11z" /><path d="M12 10l4 4M16 10l-4 4" /></svg>Sil
          </button>
          <button type="button" onClick={() => { if (window.confirm('Bulmacayı baştan başlatmak istiyor musun?')) { setD(bos()); setSecili(-1); } }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.3" /><path d="M4 4v5h5" /></svg>Baştan
          </button>
        </div>
        <div className="rakamlar" style={{ ['--n' as string]: 9, ['--k' as string]: 3 } as React.CSSProperties} aria-label="Rakam tuşları">
          {Array.from({ length: 9 }, (_, x) => x + 1).map((r) => (
            <button key={r} type="button" className={`rakam${kalan(r) <= 0 ? ' bitti' : ''}`} onClick={() => yaz(r)} aria-label={`${r} yaz`}>
              <b>{r}</b>{kalan(r) > 0 && <small>{kalan(r)}</small>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
