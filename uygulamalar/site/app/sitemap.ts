import type { MetadataRoute } from 'next';
import { SEVIYE_SIRASI, oynaYolu } from '../lib/seviye.ts';
import { TAKTIKLER, REHBERLER } from '../lib/icerik/taktikler.ts';
import { BLOG_YAZILARI } from '../lib/icerik/blog-yazilari.ts';
import { PDF_SAYFALARI } from '../lib/icerik/pdf-sayfalari.ts';
import { SINIFLAR } from '../lib/icerik/siniflar.ts';
import { ACIK_DILLER } from '../lib/dil/ayar.ts';
import { acikYazilar, dilYazilari } from '../lib/dil/icerik.ts';
import { dilAlternatifleri, dilSayfalari, yol, type Sayfa } from '../lib/dil/yollar.ts';

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const site = (process.env.SITE_URL ?? 'https://mavisudoku.com').replace(/\/$/, '');
  const simdi = new Date();
  type Siklik = 'daily' | 'weekly' | 'monthly' | 'yearly';
  const yazilar = acikYazilar();
  /** hreflang: sayfanın diğer dillerdeki karşılıkları (Google site haritasında da okur) */
  const diller = (sayfa?: Sayfa) => {
    const a = sayfa ? dilAlternatifleri(sayfa, yazilar) : {};
    return Object.keys(a).length ? { alternates: { languages: Object.fromEntries(Object.entries(a).map(([k, v]) => [k, site + v])) } } : {};
  };
  const s = (adres: string, oncelik: number, siklik: Siklik = 'weekly', sayfa?: Sayfa) => ({ url: site + adres, lastModified: simdi, changeFrequency: siklik, priority: oncelik, ...diller(sayfa) });
  const trYazi = (slug: string): Sayfa => (slug === 'cocuklar-icin-sudoku' ? { tur: 'cocuk' } : { tur: 'yazi', id: slug });
  /** Yabancı dillerin sayfaları; öncelik Türkçe karşılığıyla aynı */
  const oncelik = (x: Sayfa): [number, Siklik] =>
    x.tur === 'ana' ? [1, 'daily'] : x.tur === 'seviye' || x.tur === 'gunluk' ? [0.9, 'daily'] : x.tur === 'yazdir' ? [0.8, 'daily'] : x.tur === 'pdf' ? [0.7, 'daily'] : x.tur === 'ek' ? (x.id === 'kazik' ? [0.8, 'daily'] : x.id === 'cozucu' ? [0.8, 'monthly'] : x.id === 'siralama' || x.id === 'ornekler' || x.id === 'kitap' ? [0.6, 'daily'] : ['hakkimizda', 'iletisim', 'kosullar'].includes(x.id) ? [0.3, 'yearly'] : [0.7, 'monthly']) : x.tur === 'gizlilik' || x.tur === 'cerezler' ? [0.2, 'yearly'] : x.tur === 'yazi' || x.tur === 'cocuk' ? [0.6, 'monthly'] : [0.7, 'monthly'];
  const yabanci = ACIK_DILLER.flatMap((d) => dilSayfalari(d, dilYazilari(d)).map((x) => s(yol(d, x), ...oncelik(x), x)));
  return [
    s('/', 1, 'daily', { tur: 'ana' }),
    s('/gunluk-sudoku-oyna', 0.9, 'daily', { tur: 'gunluk' }),
    ...SEVIYE_SIRASI.map((v) => s(oynaYolu(v), 0.9, 'daily', { tur: 'seviye', seviye: v })),
    s('/sudoku-seviyeleri', 0.7, 'weekly', { tur: 'ek', id: 'seviyeler' }),
    s('/kazik-sudoku-oyna', 0.8, 'daily', { tur: 'ek', id: 'kazik' }),
    s('/sudoku-cozucu', 0.8, 'monthly', { tur: 'ek', id: 'cozucu' }),
    s('/sudoku-ornekleri', 0.7, 'daily', { tur: 'ek', id: 'ornekler' }),
    s('/sudoku-kurallari', 0.7, 'monthly', { tur: 'kurallar' }),
    s('/sudoku-taktikleri', 0.7, 'monthly', { tur: 'ogren' }),
    s('/sudoku-blog', 0.6, 'weekly'),
    s('/arkadasinla-sudoku-oyna', 0.7, 'monthly', { tur: 'ek', id: 'arkadas' }),
    s('/sudoku-siralamasi', 0.6, 'daily', { tur: 'ek', id: 'siralama' }),
    ...[...TAKTIKLER, ...REHBERLER].map((t) => s(`/sudoku-taktikleri/${t.slug}`, 0.6, 'monthly', trYazi(t.slug))),
    ...BLOG_YAZILARI.map((y) => s(`/blog/${y.slug}`, 0.6, 'monthly')),
    s('/yazdirilabilir-sudoku', 0.8, 'daily', { tur: 'yazdir' }),
    ...PDF_SAYFALARI.map((p) => s(`/yazdirilabilir/${p.slug}`, 0.7, 'daily', { tur: 'pdf', slug: p.slug })),
    ...SINIFLAR.map((x) => s(`/${x.slug}`, 0.7, 'monthly')),
    s('/okul-oncesi-sudoku', 0.7, 'monthly'),
    s('/sudoku-kitabi', 0.7, 'daily', { tur: 'ek', id: 'kitap' }),
    s('/hakkimizda', 0.3, 'yearly', { tur: 'ek', id: 'hakkimizda' }),
    s('/puanlama', 0.4, 'monthly', { tur: 'ek', id: 'puanlama' }),
    s('/iletisim', 0.3, 'yearly', { tur: 'ek', id: 'iletisim' }),
    s('/gizlilik', 0.2, 'yearly', { tur: 'gizlilik' }),
    s('/cerezler', 0.2, 'yearly', { tur: 'cerezler' }),
    s('/kullanim-kosullari', 0.2, 'yearly', { tur: 'ek', id: 'kosullar' }),
    ...yabanci,
  ];
}
