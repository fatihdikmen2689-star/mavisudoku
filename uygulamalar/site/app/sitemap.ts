import type { MetadataRoute } from 'next';
import { SEVIYE_SIRASI, oynaYolu } from '../lib/seviye.ts';
import { TAKTIKLER, REHBERLER } from '../lib/icerik/taktikler.ts';
import { BLOG_YAZILARI } from '../lib/icerik/blog-yazilari.ts';
import { PDF_SAYFALARI } from '../lib/icerik/pdf-sayfalari.ts';
import { SINIFLAR } from '../lib/icerik/siniflar.ts';

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const site = (process.env.SITE_URL ?? 'https://mavisudoku.com').replace(/\/$/, '');
  const simdi = new Date();
  const s = (yol: string, oncelik: number, siklik: 'daily' | 'weekly' | 'monthly' | 'yearly' = 'weekly') => ({ url: site + yol, lastModified: simdi, changeFrequency: siklik, priority: oncelik });
  return [
    s('/', 1, 'daily'),
    s('/gunluk-sudoku-oyna', 0.9, 'daily'),
    ...SEVIYE_SIRASI.map((v) => s(oynaYolu(v), 0.9, 'daily')),
    s('/sudoku-seviyeleri', 0.7),
    s('/kazik-sudoku-oyna', 0.8, 'daily'),
    s('/sudoku-cozucu', 0.8, 'monthly'),
    s('/sudoku-ornekleri', 0.7, 'daily'),
    s('/sudoku-kurallari', 0.7, 'monthly'),
    s('/sudoku-taktikleri', 0.7, 'monthly'),
    s('/sudoku-blog', 0.6, 'weekly'),
    s('/arkadasinla-sudoku-oyna', 0.7, 'monthly'),
    s('/sudoku-siralamasi', 0.6, 'daily'),
    ...[...TAKTIKLER, ...REHBERLER].map((t) => s(`/sudoku-taktikleri/${t.slug}`, 0.6, 'monthly')),
    ...BLOG_YAZILARI.map((y) => s(`/blog/${y.slug}`, 0.6, 'monthly')),
    s('/yazdirilabilir-sudoku', 0.8, 'daily'),
    ...PDF_SAYFALARI.map((p) => s(`/yazdirilabilir/${p.slug}`, 0.7, 'daily')),
    ...SINIFLAR.map((x) => s(`/${x.slug}`, 0.7, 'monthly')),
    s('/hakkimizda', 0.3, 'yearly'),
    s('/puanlama', 0.4, 'monthly'),
    s('/iletisim', 0.3, 'yearly'),
    s('/gizlilik', 0.2, 'yearly'),
    s('/cerezler', 0.2, 'yearly'),
    s('/kullanim-kosullari', 0.2, 'yearly'),
  ];
}
