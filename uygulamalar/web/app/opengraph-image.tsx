import { paylasimGorseli, PAYLASIM_BOYUTU } from '../sunucu/paylasim-gorseli.tsx';

export const runtime = 'nodejs';
export const alt = 'MaviSudoku: ücretsiz online sudoku';
export const size = PAYLASIM_BOYUTU;
export const contentType = 'image/png';

export default function Image() {
  return paylasimGorseli({ baslik: 'Ücretsiz online sudoku', alt: 'Her gün yeni bulmaca, 8 seviye, arkadaşlarınla canlı mücadele. Üyelik gerekmez.' });
}
