/** Blog: sitedeki yazılar konu, okuma süresi ve kapak rengiyle */
import { TAKTIKLER, REHBERLER, type Taktik } from './icerik/taktikler.ts';

export type Konu = 'Rehber' | 'Teknik' | 'Çocuklar';
export interface Yazi { t: Taktik; konu: Konu; dakika: number; zemin: string; simge: string }

const ZEMIN = ['#EEF3FC', '#F5F5F7', '#EAF4EE', '#FFF4E5', '#F3EEFB'];
const SIMGE: Record<string, string> = {
  'sudoku-tarihi': '数', 'sudoku-ipuclari': '10', 'cocuklar-icin-sudoku': '4×4', 'sudoku-cozme-yontemleri': '1–9',
  'zor-sudoku-nasil-cozulur': '?', 'sudokuda-not-alma': '1 2\n3 ·', 'sudoku-faydalari': '+', 'sudoku-terimleri': 'Aa',
  'sudoku-nasil-oynanir': '9×9', 'tek-aday': '1', 'gizli-tekli': '5', 'isaretleme': '→', 'ciplak-cift': '2·7', 'x-wing': 'X',
};

const kelime = (t: Taktik) => [t.giris, ...t.bolumler.flatMap((b) => [...(b.paragraflar ?? []), ...(b.liste ?? []), b.not ?? ''])].join(' ').split(/\s+/).length;

export const YAZILAR: Yazi[] = [...REHBERLER, ...TAKTIKLER].map((t, i) => ({
  t,
  konu: t.slug === 'cocuklar-icin-sudoku' ? 'Çocuklar' : REHBERLER.includes(t) ? 'Rehber' : 'Teknik',
  dakika: Math.max(2, Math.round(kelime(t) / 180)),
  zemin: ZEMIN[i % ZEMIN.length],
  simge: SIMGE[t.slug] ?? '#',
}));

export const ONE_CIKAN = 'sudoku-tarihi';
export const KONULAR: Konu[] = ['Rehber', 'Teknik', 'Çocuklar'];
