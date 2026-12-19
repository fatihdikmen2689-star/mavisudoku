/**
 * Sayfa üst verisi her dilde: başlık ve açıklama o dilin arama kelimesiyle, canonical sayfanın kendi adresi,
 * hreflang bütün dilleri ve x-default'u (/en) karşılıklı gösterir. Türkçe sayfalar Türkçe metadata'yı verir.
 */
import type { Metadata } from 'next';
import { DIL } from '../lib/dil/ayar.ts';
import { icerik } from '../lib/dil/icerik.ts';
import { EK_META } from '../lib/dil/meta.ts';
import { dilAlternatifleri, trSayfaBul, yolu, type Sayfa } from '../lib/dil/yollar.ts';
import { cevirici } from '../lib/dil/cevir.ts';
import { sozluk } from '../lib/dil/sozluk/index.ts';
import { dilAl } from './dil.ts';

const metin = (x: Metadata['title']): string => (typeof x === 'string' ? x : x && typeof x === 'object' && 'absolute' in x ? String(x.absolute) : '');

export async function yerelMeta(m: Metadata, trYol: string): Promise<Metadata> {
  const dil = await dilAl();
  const s: Sayfa | null = trSayfaBul(trYol);
  const diller = s ? dilAlternatifleri(s) : {};
  const hreflang = Object.keys(diller).length ? { languages: diller } : {};
  if (dil === 'tr') return { ...m, alternates: { ...(m.alternates ?? {}), ...hreflang } };
  const ç = cevirici(sozluk(dil));
  const c = icerik(dil)!;
  let baslik = ç(metin(m.title)), aciklama = m.description ? ç(m.description) : undefined, mutlak = false;
  if (s?.tur === 'ana') { baslik = c.ana.baslik; aciklama = c.ana.aciklama; mutlak = true; }
  else if (s?.tur === 'seviye') { baslik = c.seviye[s.seviye].baslik; aciklama = c.seviye[s.seviye].aciklama; }
  else if (s?.tur === 'gunluk' || s?.tur === 'yazdir') { baslik = c[s.tur].baslik; aciklama = c[s.tur].aciklama; }
  else if (s?.tur === 'ek' && EK_META[dil][s.id]) { const [b, a] = EK_META[dil][s.id]!; baslik = b; if (a) aciklama = a; }
  const adres = s ? yolu(dil, s) ?? undefined : undefined;
  const tamBaslik = mutlak ? baslik : `${baslik} · MaviSudoku`;
  return {
    ...m,
    title: mutlak ? { absolute: baslik } : baslik,
    description: aciklama,
    keywords: undefined,
    alternates: { canonical: adres, ...hreflang },
    openGraph: { title: tamBaslik, description: aciklama, siteName: 'MaviSudoku', locale: DIL[dil].og, type: 'website', url: adres, images: [{ url: `/api/paylasim/${dil}`, width: 1200, height: 630, alt: tamBaslik }] },
    twitter: { card: 'summary_large_image', images: [`/api/paylasim/${dil}`] },
  };
}
