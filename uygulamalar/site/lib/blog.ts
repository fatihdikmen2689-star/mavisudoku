/** Blog: sitedeki yazılar konu, okuma süresi ve kapak rengiyle */
import { TAKTIKLER, REHBERLER, type Taktik } from './icerik/taktikler.ts';
import { BLOG_YAZILARI, fotoAdresi } from './icerik/blog-yazilari.ts';

export type Konu = 'Yazı' | 'Rehber' | 'Teknik' | 'Çocuklar';
export interface Yazi { t: Pick<Taktik, 'slug' | 'baslik' | 'ozet'>; konu: Konu; dakika: number; zemin: string; simge: string; adres: string; kapakResmi?: string }

const ZEMIN = ['#EEF3FC', '#F5F5F7', '#EAF4EE', '#FFF4E5', '#F3EEFB'];
const SIMGE: Record<string, string> = {
  'sudoku-tarihi': '数', 'sudoku-ipuclari': '10', 'cocuklar-icin-sudoku': '4×4', 'sudoku-cozme-yontemleri': '1–9',
  'zor-sudoku-nasil-cozulur': '?', 'sudokuda-not-alma': '1 2\n3 ·', 'sudoku-faydalari': '+', 'sudoku-terimleri': 'Aa',
  'sudoku-nasil-oynanir': '9×9', 'tek-aday': '1', 'gizli-tekli': '5', 'isaretleme': '→', 'ciplak-cift': '2·7', 'x-wing': 'X',
};

const kelime = (t: Pick<Taktik, 'giris' | 'bolumler'>) => [t.giris, ...t.bolumler.flatMap((b) => [...(b.paragraflar ?? []), ...(b.liste ?? []), b.not ?? ''])].join(' ').split(/\s+/).length;

const BLOG: Yazi[] = BLOG_YAZILARI.map((y) => ({
  t: y, konu: 'Yazı', dakika: Math.max(2, Math.round(kelime(y) / 180)), zemin: '#EEF3FC', simge: y.kapak, adres: `/blog/${y.slug}`, kapakResmi: fotoAdresi(y.foto, 1200, 630),
}));

const ESKI: Yazi[] = [...REHBERLER, ...TAKTIKLER].map((t, i) => ({
  t,
  konu: t.slug === 'cocuklar-icin-sudoku' ? 'Çocuklar' : REHBERLER.includes(t) ? 'Rehber' : 'Teknik',
  dakika: Math.max(2, Math.round(kelime(t) / 180)),
  zemin: ZEMIN[i % ZEMIN.length],
  simge: SIMGE[t.slug] ?? '#',
  adres: `/sudoku-taktikleri/${t.slug}`,
}));

export const YAZILAR: Yazi[] = [...BLOG, ...ESKI];

export const ONE_CIKAN = BLOG_YAZILARI[0]?.slug ?? 'sudoku-tarihi';
export const KONULAR: Konu[] = ['Yazı', 'Rehber', 'Teknik', 'Çocuklar'];
