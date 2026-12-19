import type { MetadataRoute } from 'next';
import { SEVIYE_SIRASI, oynaYolu } from '../lib/seviye.ts';
import { TAKTIKLER, REHBERLER } from '../lib/icerik/taktikler.ts';
import { BLOG_YAZILARI } from '../lib/icerik/blog-yazilari.ts';
import { PDF_SAYFALARI } from '../lib/icerik/pdf-sayfalari.ts';
import { SINIFLAR } from '../lib/icerik/siniflar.ts';
import { ACIK_DILLER } from '../lib/dil/ayar.ts';
import { acikYazilar, dilYazilari } from '../lib/dil/icerik.ts';
import { dilAlternatifleri, dilSayfalari, yol, yolu, type Sayfa } from '../lib/dil/yollar.ts';
import { sonDegisiklik, dilKaynaklari } from '../lib/icerik/tarih.ts';

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const site = (process.env.SITE_URL ?? 'https://mavisudoku.com').replace(/\/$/, '');
  type Siklik = 'daily' | 'weekly' | 'monthly' | 'yearly';
  const yazilar = acikYazilar();
  /** hreflang: sayfanın diğer dillerdeki karşılıkları (Google site haritasında da okur) */
  const diller = (sayfa?: Sayfa) => {
    const a = sayfa ? dilAlternatifleri(sayfa, yazilar) : {};
    return Object.keys(a).length ? { alternates: { languages: Object.fromEntries(Object.entries(a).map(([k, v]) => [k, site + v])) } } : {};
  };
  /** lastmod: sayfanın kaynak dosyalarının son içerik değişikliği; bilinmiyorsa hiç yazılmaz */
  const tarih = (t?: string) => (t ? { lastModified: t } : {});
  /** Türkçe sayfanın kaynağı: app/(tr) altındaki klasörü + verilen içerik dosyaları */
  const trTarih = (adres: string, ...ek: string[]) => sonDegisiklik(adres === '/' ? 'app/(tr)/page.tsx' : `app/(tr)/${adres.split('/')[1]}`, ...ek.map((x) => `lib/icerik/${x}.ts`));
  const s = (adres: string, oncelik: number, siklik: Siklik = 'weekly', sayfa?: Sayfa, son: string | undefined = trTarih(adres)) => ({ url: site + adres, ...tarih(son), changeFrequency: siklik, priority: oncelik, ...diller(sayfa) });
  const yasal = (adres: string) => sonDegisiklik(`app/(tr)${adres}`, 'lib/icerik/yasal.ts', 'bilesenler/YasalSayfa.tsx');
  const trYazi = (slug: string): Sayfa => (slug === 'cocuklar-icin-sudoku' ? { tur: 'cocuk' } : { tur: 'yazi', id: slug });
  /** Yabancı dillerin sayfaları; öncelik Türkçe karşılığıyla aynı */
  const oncelik = (x: Sayfa): [number, Siklik] =>
    x.tur === 'ana' ? [1, 'daily'] : x.tur === 'seviye' || x.tur === 'gunluk' ? [0.9, 'daily'] : x.tur === 'yazdir' ? [0.8, 'daily'] : x.tur === 'pdf' ? [0.7, 'daily'] : x.tur === 'blog' ? [0.6, 'monthly'] : x.tur === 'ek' ? (x.id === 'kazik' ? [0.8, 'daily'] : x.id === 'cozucu' ? [0.8, 'monthly'] : x.id === 'siralama' || x.id === 'ornekler' || x.id === 'kitap' ? [0.6, 'daily'] : x.id === 'ekle' ? [0.5, 'monthly'] : ['hakkimizda', 'iletisim', 'kosullar'].includes(x.id) ? [0.3, 'yearly'] : [0.7, 'monthly']) : x.tur === 'gizlilik' || x.tur === 'cerezler' ? [0.2, 'yearly'] : x.tur === 'yazi' || x.tur === 'cocuk' ? [0.6, 'monthly'] : [0.7, 'monthly'];
  const yabanci = ACIK_DILLER.flatMap((d) => dilSayfalari(d, dilYazilari(d)).map((x) => s(yol(d, x), ...oncelik(x), x, sonDegisiklik(...dilKaynaklari(d, x.tur, yolu('tr', x))))));
  return [
    s('/', 1, 'daily', { tur: 'ana' }, trTarih('/', 'seo')),
    s('/gunluk-sudoku-oyna', 0.9, 'daily', { tur: 'gunluk' }),
    ...SEVIYE_SIRASI.map((v) => s(oynaYolu(v), 0.9, 'daily', { tur: 'seviye', seviye: v }, sonDegisiklik(`app/(tr)${oynaYolu(v)}`, 'app/(tr)/_seviye', 'lib/icerik/seo.ts'))),
    s('/sudoku-seviyeleri', 0.7, 'weekly', { tur: 'ek', id: 'seviyeler' }),
    s('/kazik-sudoku-oyna', 0.8, 'daily', { tur: 'ek', id: 'kazik' }),
    s('/sudoku-cozucu', 0.8, 'monthly', { tur: 'ek', id: 'cozucu' }),
    s('/sudoku-ornekleri', 0.7, 'daily', { tur: 'ek', id: 'ornekler' }),
    s('/sudoku-kurallari', 0.7, 'monthly', { tur: 'kurallar' }),
    s('/sudoku-taktikleri', 0.7, 'monthly', { tur: 'ogren' }, trTarih('/sudoku-taktikleri', 'taktikler', 'rehberler')),
    s('/sudoku-blog', 0.6, 'weekly', { tur: 'ek', id: 'blog' }, trTarih('/sudoku-blog', 'blog-yazilari')),
    s('/arkadasinla-sudoku-oyna', 0.7, 'monthly', { tur: 'ek', id: 'arkadas' }),
    s('/sudoku-siralamasi', 0.6, 'daily', { tur: 'ek', id: 'siralama' }),
    ...TAKTIKLER.map((t) => s(`/sudoku-taktikleri/${t.slug}`, 0.6, 'monthly', trYazi(t.slug), trTarih('/sudoku-taktikleri', 'taktikler'))),
    ...REHBERLER.map((t) => s(`/sudoku-taktikleri/${t.slug}`, 0.6, 'monthly', trYazi(t.slug), trTarih('/sudoku-taktikleri', 'rehberler'))),
    ...BLOG_YAZILARI.map((y) => s(`/blog/${y.slug}`, 0.6, 'monthly', { tur: 'blog', slug: y.slug }, y.tarih)),
    s('/yazdirilabilir-sudoku', 0.8, 'daily', { tur: 'yazdir' }, trTarih('/yazdirilabilir-sudoku', 'pdf-sayfalari')),
    ...PDF_SAYFALARI.map((p) => s(`/yazdirilabilir/${p.slug}`, 0.7, 'daily', { tur: 'pdf', slug: p.slug }, trTarih('/yazdirilabilir', 'pdf-sayfalari'))),
    ...SINIFLAR.map((x) => s(`/${x.slug}`, 0.7, 'monthly', { tur: 'ek', id: `sinif${x.no}` as const }, sonDegisiklik(`app/(tr)/${x.slug}`, 'lib/icerik/siniflar.ts', 'bilesenler/SinifSayfasi.tsx'))),
    s('/okul-oncesi-sudoku', 0.7, 'monthly', { tur: 'ek', id: 'okul' }),
    s('/sudoku-kitabi', 0.7, 'daily', { tur: 'ek', id: 'kitap' }),
    s('/sitene-sudoku-ekle', 0.5, 'monthly', { tur: 'ek', id: 'ekle' }),
    s('/hakkimizda', 0.3, 'yearly', { tur: 'ek', id: 'hakkimizda' }),
    s('/puanlama', 0.4, 'monthly', { tur: 'ek', id: 'puanlama' }),
    s('/iletisim', 0.3, 'yearly', { tur: 'ek', id: 'iletisim' }),
    s('/gizlilik', 0.2, 'yearly', { tur: 'gizlilik' }, yasal('/gizlilik')),
    s('/cerezler', 0.2, 'yearly', { tur: 'cerezler' }, yasal('/cerezler')),
    s('/kullanim-kosullari', 0.2, 'yearly', { tur: 'ek', id: 'kosullar' }, yasal('/kullanim-kosullari')),
    ...yabanci,
  ];
}
