/** Instagram hikâyesi görsellerinin ortak parçaları (1080×1920) */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { webKoku } from './db.ts';
import { Maskot } from '../bilesenler/Maskot.tsx';

let fontlar: { orta: Buffer; kalin: Buffer } | null = null;
export function fontlariYukle() {
  if (!fontlar) {
    const k = join(webKoku(), 'sunucu', 'yazitipi');
    fontlar = { orta: readFileSync(/*turbopackIgnore: true*/ join(k, 'Inter-Medium.ttf')), kalin: readFileSync(/*turbopackIgnore: true*/ join(k, 'Inter-Bold.ttf')) };
  }
  return fontlar;
}

export const L = '#0B2545', L2 = '#16365F', M = '#2F7BF5', MA = '#7FB2FF', T = '#F28C28';

export function Izgara({ bulmaca, boyut }: { bulmaca: string; boyut: number }) {
  const n = Math.round(Math.sqrt(bulmaca.length));
  const kS = n === 9 ? 3 : 2, kW = n === 4 ? 2 : 3;
  const h = Math.floor((boyut - 8) / n);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', background: '#123056', border: `4px solid ${MA}`, borderRadius: 22, overflow: 'hidden' }}>
      {Array.from({ length: n }, (_, r) => (
        <div key={r} style={{ display: 'flex' }}>
          {Array.from({ length: n }, (_, c) => {
            const v = bulmaca[r * n + c];
            return (
              <div key={c} style={{
                width: h, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRight: c === n - 1 ? '0' : `${(c + 1) % kW === 0 ? 4 : 1.5}px solid ${(c + 1) % kW === 0 ? MA : '#2D4E7C'}`,
                borderBottom: r === n - 1 ? '0' : `${(r + 1) % kS === 0 ? 4 : 1.5}px solid ${(r + 1) % kS === 0 ? MA : '#2D4E7C'}`,
                color: '#fff', fontSize: h * 0.56, fontWeight: 700,
              }}>{v !== '0' ? v : ''}</div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function Kutu({ ust, deger, alt, renk = '#fff' }: { ust: string; deger: string; alt?: string; renk?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, background: L2, borderRadius: 28, padding: '24px 28px', gap: 4 }}>
      <div style={{ display: 'flex', color: '#9CC1F5', fontSize: 28, fontWeight: 500 }}>{ust}</div>
      <div style={{ display: 'flex', color: renk, fontSize: 54, fontWeight: 700 }}>{deger}</div>
      {alt && <div style={{ display: 'flex', color: '#C9DBF5', fontSize: 24, fontWeight: 500 }}>{alt}</div>}
    </div>
  );
}

/** Seviye renginin üstünde okunur yazı rengi (açık renklerde lacivert) */
export function yaziRengi(hex: string): string {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? L : '#fff';
}

export function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
      <div style={{ width: 84, height: 84, borderRadius: 22, background: M, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 48, fontWeight: 700 }}>9</div>
      <div style={{ display: 'flex', fontSize: 60, fontWeight: 700, color: '#fff' }}>Mavi<span style={{ color: MA }}>Sudoku</span></div>
    </div>
  );
}

export const siteAdi = () => (process.env.SITE_URL ?? 'https://mavisudoku.com').replace(/^https?:\/\//, '').replace(/\/$/, '');
export const fontListesi = () => { const f = fontlariYukle(); return [{ name: 'Inter', data: f.orta, weight: 500 as const, style: 'normal' as const }, { name: 'Inter', data: f.kalin, weight: 700 as const, style: 'normal' as const }]; };

/** Büyük kupa (SVG) */
export function BuyukKupa({ boyut = 240 }: { boyut?: number }) {
  return (
    <svg width={boyut} height={boyut * 1.15} viewBox="0 0 120 138">
      <path d="M26 14h68v26c0 22-15 38-34 38S26 62 26 40Z" fill="#FFC24B" />
      <path d="M26 14h68v8H26Z" fill="#FFD77A" />
      <path d="M26 24H12c0 18 8 27 18 29M94 24h14c0 18-8 27-18 29" stroke="#F2A61E" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M40 28 Q42 52 56 64" stroke="#FFF1C9" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".8" />
      <rect x="52" y="76" width="16" height="22" fill="#F2A61E" />
      <rect x="34" y="96" width="52" height="14" rx="5" fill="#FFC24B" />
      <rect x="28" y="108" width="64" height="20" rx="6" fill="#16365F" />
      <path d="M60 34l5 10 11 1.5-8 7.5 2 11-10-5.5-10 5.5 2-11-8-7.5 11-1.5Z" fill="#FFF3D1" />
    </svg>
  );
}

/** Kupaya yaslanmış, güneş gözlüklü, el sallayan havalı Kare: büyük kupa, parıltı ve hareket çizgileri */
export const VIDEO_KARE = 8;
/**
 * Kupaya yaslanmış, güneş gözlüklü Kare oyun havası oynar: kaşıklar elinde, kollarını sırayla kaldırır,
 * omuz atıp sallanır, çevresinde notalar uçuşur. kare: video pozu (0..VIDEO_KARE-1); 0 durağan görsel içindir.
 */
export function HavaliMaskot({ boyut = 260, aksesuar = 'gozluk', kare = 0 }: { boyut?: number; aksesuar?: 'gozluk' | 'tac'; kare?: number }) {
  const vurus = kare % 2; // her vuruşta kol değişir
  const kol = vurus === 0 ? 'sag' : 'sol';
  const don = [-10, 4, -4, 10, -10, 4, -4, 10][kare % 8];
  const zipla = vurus === 0 ? 0 : -boyut * 0.06;
  const kay = [0, 6, 0, -6, 0, 6, 0, -6][kare % 8] * (boyut / 260);
  const nota = (x: number, y: number, b: number, renk: string, k: string) => (
    <svg key={k} width={b} height={b * 1.3} viewBox="0 0 20 26" style={{ position: 'absolute', left: x, top: y }}>
      <path d="M7 20 V4 L18 1 V16" stroke={renk} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <ellipse cx="4.5" cy="20.5" rx="4.5" ry="3.6" fill={renk} /><ellipse cx="15.5" cy="16.5" rx="4.5" ry="3.6" fill={renk} />
    </svg>
  );
  const notalar = [[-0.12, -0.05, '#FFC24B'], [0.85, -0.12, '#7FB2FF'], [0.95, 0.35, '#FF6B8B']] as const;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end' }}>
      <BuyukKupa boyut={boyut * 1.05} />
      <div style={{ display: 'flex', position: 'relative', transform: `translate(${kay.toFixed(1)}px, ${zipla.toFixed(1)}px) rotate(${don}deg)`, marginLeft: -boyut * 0.3, marginBottom: -boyut * 0.02 }}>
        {Maskot({ hal: 'mutlu', aksesuar, boyut, kol, kasik: true })}
        {notalar.map(([x, y, r], i) => nota(boyut * x + (vurus ? 4 : -4) * (i + 1), boyut * y + ((kare + i) % 3) * -6, boyut * (i === 1 ? 0.16 : 0.12), r, 'n' + i))}
      </div>
    </div>
  );
}

/** Hikâye zemini: ışıltılı degrade, hafif sudoku deseni ve konfeti. Kök öğe position: relative olmalı. */
export const ZEMIN_RENGI = 'linear-gradient(160deg, #0E2B55 0%, #0B2545 45%, #10305E 100%)';
export function Zemin() {
  const konfeti: [number, number, string, number, 'k' | 'd'][] = [
    [90, 150, '#FFC24B', 18, 'k'], [960, 210, '#7FB2FF', 14, 'd'], [180, 520, '#F28C28', 12, 'd'], [930, 600, '#FF6B8B', 16, 'k'],
    [70, 900, '#7FB2FF', 12, 'k'], [1000, 980, '#FFC24B', 14, 'd'], [140, 1350, '#FF6B8B', 12, 'd'], [950, 1420, '#7FB2FF', 18, 'k'],
    [520, 120, '#6FE3A2', 10, 'd'], [600, 1800, '#FFC24B', 14, 'k'], [300, 1760, '#7FB2FF', 10, 'd'], [820, 1760, '#F28C28', 12, 'd'],
  ];
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: 1080, height: 1920, display: 'flex' }}>
      <div style={{ position: 'absolute', top: -300, left: -260, width: 900, height: 900, borderRadius: 450, background: 'radial-gradient(circle, rgba(47,123,245,.42) 0%, rgba(47,123,245,0) 70%)', display: 'flex' }} />
      <div style={{ position: 'absolute', top: 1100, left: 480, width: 1000, height: 1000, borderRadius: 500, background: 'radial-gradient(circle, rgba(242,140,40,.22) 0%, rgba(242,140,40,0) 70%)', display: 'flex' }} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', top: 0, left: 0 }}>
        <g transform="rotate(-12 540 960)" opacity="0.07" stroke="#9CC1F5" fill="none">
          {Array.from({ length: 19 }, (_, i) => <path key={'d' + i} d={`M${-400 + i * 120} -400 V2400`} strokeWidth={i % 3 === 0 ? 5 : 1.5} />)}
          {Array.from({ length: 28 }, (_, i) => <path key={'y' + i} d={`M-400 ${-400 + i * 120} H1600`} strokeWidth={i % 3 === 0 ? 5 : 1.5} />)}
        </g>
        {konfeti.map(([x, y, r, b, t], i) => t === 'k'
          ? <rect key={i} x={x} y={y} width={b} height={b * 0.45} rx="2" fill={r} transform={`rotate(${(i * 37) % 90 - 45} ${x} ${y})`} />
          : <circle key={i} cx={x} cy={y} r={b / 2} fill={r} />)}
      </svg>
    </div>
  );
}
