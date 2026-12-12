import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'MaviSudoku: ücretsiz online sudoku';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const ORNEK = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';

/** Paylaşım görseli: beyaz zemin, başlık ve sudoku ızgarası */
export default async function Gorsel() {
  const klasor = join(process.cwd(), 'sunucu', 'yazitipi');
  const [kalin, orta] = await Promise.all([readFile(join(klasor, 'Inter-Bold.ttf')), readFile(join(klasor, 'Inter-Medium.ttf'))]);
  const h = 52;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#FFFFFF', fontFamily: 'Inter', padding: 72, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 560 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 30, fontWeight: 700, color: '#1D1D1F' }}>
            <svg width="40" height="40" viewBox="0 0 20 20"><rect x="1" y="1" width="18" height="18" rx="5" fill="none" stroke="#0066D6" strokeWidth="2" /><path d="M7 1v18M13 1v18M1 7h18M1 13h18" stroke="#0066D6" strokeWidth="1.2" /></svg>
            MaviSudoku
          </div>
          <div style={{ marginTop: 40, fontSize: 84, lineHeight: 1.02, fontWeight: 700, letterSpacing: -3, color: '#1D1D1F' }}>Sadece sen ve 81 kare.</div>
          <div style={{ marginTop: 24, fontSize: 32, color: '#6E6E73', fontWeight: 500 }}>Ücretsiz online sudoku. Her gün yeni bulmaca.</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', width: h * 9 + 6, height: h * 9 + 6, border: '3px solid #1D1D1F', borderRadius: 22, overflow: 'hidden' }}>
          {[...ORNEK].map((c, i) => {
            const r = Math.floor(i / 9), s = i % 9;
            return (
              <div key={i} style={{ width: h, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 500, color: '#1D1D1F',
                borderRight: s === 8 ? 'none' : s % 3 === 2 ? '3px solid #1D1D1F' : '1px solid #E5E5EA',
                borderBottom: r === 8 ? 'none' : r % 3 === 2 ? '3px solid #1D1D1F' : '1px solid #E5E5EA',
                background: r === 4 || s === 4 ? '#F2F6FD' : '#FFFFFF' }}>{c === '0' ? '' : c}</div>
            );
          })}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Inter', data: kalin, weight: 700 }, { name: 'Inter', data: orta, weight: 500 }] },
  );
}
