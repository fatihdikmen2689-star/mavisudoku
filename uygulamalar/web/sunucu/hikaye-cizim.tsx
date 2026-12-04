/** Instagram hikâyesi görsellerinin ortak parçaları (1080×1920) */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { webKoku } from './db.ts';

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
