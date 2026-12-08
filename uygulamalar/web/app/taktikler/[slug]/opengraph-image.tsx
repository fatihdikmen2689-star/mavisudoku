import { paylasimGorseli, PAYLASIM_BOYUTU } from '../../../sunucu/paylasim-gorseli.tsx';
import { taktikBul } from '../../../lib/taktikler.ts';

export const runtime = 'nodejs';
export const alt = 'MaviSudoku sudoku rehberi';
export const size = PAYLASIM_BOYUTU;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const t = taktikBul((await params).slug);
  return paylasimGorseli({ rozet: 'Sudoku rehberi', baslik: t?.baslik ?? 'Sudoku taktikleri', alt: t?.ozet ?? 'Kolaydan Ekstreme sudoku çözme teknikleri.' });
}
