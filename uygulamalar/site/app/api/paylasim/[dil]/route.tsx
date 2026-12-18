import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ACIK_DILLER } from '../../../../lib/dil/ayar.ts';

/** Yabancı dillerin paylaşım görseli (Open Graph): /api/paylasim/es */
const size = { width: 1200, height: 630 };
export const dynamicParams = false;
export const generateStaticParams = () => ACIK_DILLER.map((dil) => ({ dil }));

const ORNEK = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';

/** Paylaşım görseli: beyaz zemin, başlık ve sudoku ızgarası */
const METIN: Record<string, { b: string; a: string }> = {
  es: { b: 'Solo tú y 81 casillas.', a: 'Sudoku online gratis. Un sudoku nuevo cada día.' },
  en: { b: 'Just you and 81 cells.', a: 'Free online sudoku. A new sudoku every day.' },
  pt: { b: 'Só você e 81 casas.', a: 'Sudoku online grátis. Um sudoku novo todo dia.' },
  it: { b: 'Solo tu e 81 caselle.', a: 'Sudoku online gratis. Un nuovo sudoku ogni giorno.' },
  de: { b: 'Nur du und 81 Felder.', a: 'Sudoku online kostenlos. Jeden Tag ein neues Sudoku.' },
  fr: { b: 'Vous et 81 cases.', a: 'Sudoku gratuit en ligne. Un nouveau sudoku chaque jour.' },
};

export async function GET(_: Request, { params }: { params: Promise<{ dil: string }> }) {
  const m = METIN[(await params).dil];
  if (!m) return new Response('Bulunamadı', { status: 404 });
  const klasor = join(process.cwd(), 'sunucu', 'yazitipi');
  const [kalin, orta] = await Promise.all([readFile(join(klasor, 'Inter-Bold.ttf')), readFile(join(klasor, 'Inter-Medium.ttf'))]);
  const h = 52;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#FFFFFF', fontFamily: 'Inter', padding: 72, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 560 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 30, fontWeight: 700, color: '#1D1D1F' }}>
            <svg width="44" height="44" viewBox="0 0 66 66">{[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 23} y={r * 23} width="20" height="20" rx="5" fill={['#AFCBF2', '#84B1EB', '#5895E2', '#2B7BDC', '#0066D6'][r + c]} />))}</svg>
            MaviSudoku
          </div>
          <div style={{ marginTop: 40, fontSize: 84, lineHeight: 1.02, fontWeight: 700, letterSpacing: -3, color: '#1D1D1F' }}>{m.b}</div>
          <div style={{ marginTop: 24, fontSize: 32, color: '#6E6E73', fontWeight: 500 }}>{m.a}</div>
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
