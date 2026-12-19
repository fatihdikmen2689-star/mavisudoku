'use client';
/**
 * Başka sitelere eklenen günün sudokusu kutusu (/embed).
 * Sitedeki oyundan bağımsızdır: sonuç ve puan göndermez, sıralamaya yazmaz.
 * İlerleme yalnızca kutunun kendi anahtarıyla, bulunduğu tarayıcıda tutulur.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ekleMetni } from '../lib/dil/ekle.ts';
import type { Dil } from '../lib/dil/ayar.ts';
import { sureMetni } from '../lib/tarih.ts';

interface Kayit { d: string; sn: number; bitti: boolean }

const RENK = ['#AFCBF2', '#84B1EB', '#5895E2', '#2B7BDC', '#0066D6'];
function Logo() {
  return (
    <svg width="16" height="16" viewBox="0 0 66 66" aria-hidden="true">
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 23} y={r * 23} width="20" height="20" rx="5" fill={RENK[r + c]} />))}
    </svg>
  );
}

const oku = (k: string): Kayit | null => {
  try { const x = JSON.parse(localStorage.getItem(k) ?? 'null'); return x && typeof x.d === 'string' && x.d.length === 81 ? x : null; } catch { return null; }
};
const yaz = (k: string, v: Kayit) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* tarayıcı izin vermiyorsa ilerleme saklanmaz */ } };

export function GunlukKutu({ kimlik, no, seviyeAdi, bulmaca, cozum, dil, gunlukAdres, anaAdres }: {
  kimlik: string; no: number; seviyeAdi: string; bulmaca: string; cozum: string;
  dil: Dil; gunlukAdres: string; anaAdres: string;
}) {
  const m = ekleMetni(dil).kutu;
  const anahtar = `ms-kutu:${kimlik}`;
  const [d, setD] = useState(bulmaca);
  const [secili, setSecili] = useState<number | null>(null);
  const [sn, setSn] = useState(0);
  const [bitti, setBitti] = useState(false);
  const yuklendi = useRef(false);
  const tahta = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const k = oku(anahtar);
    if (k) { setD(k.d); setSn(k.sn); setBitti(k.bitti); }
    yuklendi.current = true;
  }, [anahtar]);

  // Süre yalnızca kutu görünürken ve oyun sürerken işler
  useEffect(() => {
    if (bitti) return;
    const t = setInterval(() => { if (document.visibilityState === 'visible') setSn((x) => x + 1); }, 1000);
    return () => clearInterval(t);
  }, [bitti]);

  useEffect(() => { if (yuklendi.current) yaz(anahtar, { d, sn, bitti }); }, [anahtar, d, sn, bitti]);

  const sabit = useMemo(() => [...bulmaca].map((c) => c !== '0'), [bulmaca]);

  const koy = useCallback((deger: string) => {
    if (bitti || secili == null || sabit[secili]) return;
    setD((eski) => {
      const yeni = eski.slice(0, secili) + deger + eski.slice(secili + 1);
      if (yeni === cozum) setBitti(true);
      return yeni;
    });
  }, [bitti, secili, sabit, cozum]);

  const tus = (e: React.KeyboardEvent) => {
    if (/^[1-9]$/.test(e.key)) { koy(e.key); e.preventDefault(); return; }
    if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') { koy('0'); e.preventDefault(); return; }
    const yon: Record<string, number> = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 };
    if (yon[e.key] != null) {
      const s = secili ?? 40;
      const r = Math.floor(s / 9), c = s % 9;
      const n = e.key === 'ArrowUp' ? ((r + 8) % 9) * 9 + c : e.key === 'ArrowDown' ? ((r + 1) % 9) * 9 + c : e.key === 'ArrowLeft' ? r * 9 + (c + 8) % 9 : r * 9 + (c + 1) % 9;
      setSecili(n);
      e.preventDefault();
    }
  };

  const sec = secili;
  const secR = sec == null ? -1 : Math.floor(sec / 9), secC = sec == null ? -1 : sec % 9;
  const secB = sec == null ? -1 : Math.floor(secR / 3) * 3 + Math.floor(secC / 3);
  const secDeger = sec == null ? '0' : d[sec];

  return (
    <div className="kutu">
      <div className="kutu-bas">
        <b>{m.baslik}</b>
        <span className="kutu-bilgi"><span>{seviyeAdi}</span> · <span>#{no}</span> · <span className="sayi">{sureMetni(sn)}</span></span>
      </div>

      <div ref={tahta} className="kutu-tahta" role="grid" tabIndex={0} onKeyDown={tus} aria-label={m.baslik}>
        {[...d].map((c, i) => {
          const r = Math.floor(i / 9), s = i % 9, b = Math.floor(r / 3) * 3 + Math.floor(s / 3);
          const sinif = [
            'h',
            sabit[i] ? 'sabit' : c !== '0' ? (c === cozum[i] ? 'girdi' : 'yanlis') : '',
            i === sec ? 'secili' : sec != null && (r === secR || s === secC || b === secB) ? 'bolge' : '',
            sec != null && i !== sec && c !== '0' && c === secDeger ? 'ayni' : '',
            s % 3 === 2 && s < 8 ? 'sk' : '', r % 3 === 2 && r < 8 ? 'ak' : '',
          ].filter(Boolean).join(' ');
          return (
            <button key={i} type="button" className={sinif} tabIndex={-1} role="gridcell"
              aria-label={m.hucre(r + 1, s + 1, c === '0' ? m.bos : c)} aria-selected={i === sec}
              onClick={() => { setSecili(i); tahta.current?.focus({ preventScroll: true }); }}>
              {c === '0' ? '' : c}
            </button>
          );
        })}
      </div>

      {bitti ? (
        <div className="kutu-bitti" role="status">
          <p>{m.cozdun(sureMetni(sn))}</p>
          <a className="kutu-dugme" href={gunlukAdres} target="_blank" rel="noopener">{m.sirala} ›</a>
        </div>
      ) : (
        <div className="kutu-tuslar">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => (
            <button key={n} type="button" onClick={() => koy(n)} className="sayi">{n}</button>
          ))}
          <button type="button" onClick={() => koy('0')} aria-label={m.sil} className="kutu-sil">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M9 5h11v14H9l-6-7z" /><path d="M12.5 9.5l5 5M17.5 9.5l-5 5" strokeLinecap="round" /></svg>
          </button>
        </div>
      )}

      <a className="kutu-alt" href={anaAdres} target="_blank" rel="noopener">
        <Logo /><span><b>MaviSudoku</b>.com</span><span className="kutu-alt-ok">{m.dahaFazla} ›</span>
      </a>
    </div>
  );
}
