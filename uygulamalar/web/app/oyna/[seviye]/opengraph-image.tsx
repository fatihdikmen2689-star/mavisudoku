import { paylasimGorseli, PAYLASIM_BOYUTU } from '../../../sunucu/paylasim-gorseli.tsx';
import { SEVIYE_UI } from '../../../lib/bicim.ts';
import { seviyeMi } from '../../../sunucu/oyun.ts';

export const runtime = 'nodejs';
export const alt = 'MaviSudoku seviye bulmacası';
export const size = PAYLASIM_BOYUTU;
export const contentType = 'image/png';

const KOYU = new Set(['zor', 'uzman', 'usta', 'ekstrem']);

export default async function Image({ params }: { params: Promise<{ seviye: string }> }) {
  const { seviye } = await params;
  if (!seviyeMi(seviye)) return paylasimGorseli({ baslik: 'Ücretsiz online sudoku', alt: 'Her gün yeni bulmaca, 8 seviye.' });
  const ui = SEVIYE_UI[seviye];
  return paylasimGorseli({ rozet: `${ui.ad} seviye`, rozetRenk: KOYU.has(seviye) ? '#F28C28' : ui.renk, baslik: `${ui.ad} sudoku çöz`, alt: `${ui.aciklama} Ücretsiz, üyelik gerekmez.` });
}
