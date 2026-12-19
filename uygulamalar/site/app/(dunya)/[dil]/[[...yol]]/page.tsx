import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ACIK_DILLER, DIL, acikDilMi } from '../../../../lib/dil/ayar.ts';
import { acikYazilar, dilYazilari, icerik } from '../../../../lib/dil/icerik.ts';
import { dilAlternatifleri, dilSayfalari, ortakMi, sayfaBul, yol, type Sayfa } from '../../../../lib/dil/yollar.ts';
import { Kurallar } from '../../_sayfalar/Kurallar.tsx';
import { Ogren, Yazi, Cocuk, yaziMetaVerisi } from '../../_sayfalar/Ogren.tsx';
import { Yasal } from '../../_sayfalar/Yasal.tsx';
import type { Icerik } from '../../../../lib/dil/icerik.ts';

/** Yabancı dillerin kendi içerikli sayfaları: kurallar, taktik yazıları, çocuklar, yasal. Türkçesiyle aynı sayfalar proxy.ts ile Türkçe rotadan çizilir. */
export const revalidate = 300;

type Parametre = { params: Promise<{ dil: string; yol?: string[] }> };

export function generateStaticParams() {
  return ACIK_DILLER.flatMap((dil) => dilSayfalari(dil, dilYazilari(dil)).filter((s) => !ortakMi(s)).map((s) => ({ dil, yol: yol(dil, s).split('/').slice(2) })));
}

async function coz(params: Parametre['params']) {
  const { dil, yol: parcalar = [] } = await params;
  if (!acikDilMi(dil)) return null;
  const c = icerik(dil);
  const s = c && sayfaBul(dil, parcalar.map((p) => decodeURIComponent(p)));
  if (!c || !s || ortakMi(s)) return null;
  if (s.tur === 'yazi' && !c.yazilar[s.id]) return null;
  return { dil, c, s };
}

type YerelSayfa = Exclude<Sayfa, { tur: 'ana' | 'seviye' | 'gunluk' | 'yazdir' | 'bulmaca' | 'ek' | 'pdf' | 'blog' }>;
function meta(c: Icerik, s: YerelSayfa): { title: string | { absolute: string }; description: string } {
  if (s.tur === 'yazi') return yaziMetaVerisi(c, s.id) as { title: string; description: string };
  return { title: c[s.tur].baslik, description: c[s.tur].aciklama };
}

export async function generateMetadata({ params }: Parametre): Promise<Metadata> {
  const r = await coz(params);
  if (!r) return {};
  const { dil, c, s } = r;
  const m = meta(c, s as YerelSayfa);
  const baslik = typeof m.title === 'string' ? m.title : m.title.absolute;
  return {
    ...m,
    alternates: { canonical: yol(dil, s), languages: dilAlternatifleri(s, acikYazilar()) },
    openGraph: { title: baslik, description: m.description, siteName: 'MaviSudoku', locale: DIL[dil].og, type: s.tur === 'yazi' || s.tur === 'cocuk' ? 'article' : 'website', url: yol(dil, s), images: [{ url: `/api/paylasim/${dil}`, width: 1200, height: 630, alt: baslik }] },
    twitter: { card: 'summary_large_image', images: [`/api/paylasim/${dil}`] },
  };
}

export default async function DilSayfasi({ params }: Parametre) {
  const r = await coz(params);
  if (!r) notFound();
  const { dil, c, s } = r;
  const p = { dil, c };
  switch (s.tur) {
    case 'kurallar': return <Kurallar {...p} />;
    case 'ogren': return <Ogren {...p} />;
    case 'yazi': return <Yazi {...p} id={s.id} />;
    case 'cocuk': return <Cocuk {...p} />;
    case 'gizlilik': case 'cerezler': return <Yasal {...p} tur={s.tur} />;
    default: notFound();
  }
}
