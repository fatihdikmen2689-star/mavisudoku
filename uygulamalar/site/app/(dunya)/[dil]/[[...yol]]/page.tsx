import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ACIK_DILLER, DIL, acikDilMi } from '../../../../lib/dil/ayar.ts';
import { acikYazilar, dilYazilari, icerik } from '../../../../lib/dil/icerik.ts';
import { dilAlternatifleri, dilSayfalari, sayfaBul, yol, type Sayfa } from '../../../../lib/dil/yollar.ts';
import { noSeviyesi } from '../../../../lib/seviye.ts';
import { Ana } from '../../_sayfalar/Ana.tsx';
import { Seviye, Bulmaca } from '../../_sayfalar/Seviye.tsx';
import { Gunluk } from '../../_sayfalar/Gunluk.tsx';
import { Kurallar } from '../../_sayfalar/Kurallar.tsx';
import { Ogren, Yazi, Cocuk, yaziMetaVerisi } from '../../_sayfalar/Ogren.tsx';
import { Yazdir } from '../../_sayfalar/Yazdir.tsx';
import { Yasal } from '../../_sayfalar/Yasal.tsx';
import type { Icerik } from '../../../../lib/dil/icerik.ts';
import { YasSayfasi } from '../../../../bilesenler/YasSayfasi.tsx';
import { yasMetni } from '../../../../lib/icerik/yas-sayfalari.ts';
import type { YabanciDil } from '../../../../lib/dil/ayar.ts';

/** Yabancı dillerin bütün sayfaları: /es, /es/sudoku-facil, /es/tecnicas-sudoku/x-wing … */
export const revalidate = 300;

type Parametre = { params: Promise<{ dil: string; yol?: string[] }> };

export function generateStaticParams() {
  return ACIK_DILLER.flatMap((dil) => dilSayfalari(dil, dilYazilari(dil)).map((s) => ({ dil, yol: yol(dil, s).split('/').slice(2) })));
}

async function coz(params: Parametre['params']) {
  const { dil, yol: parcalar = [] } = await params;
  if (!acikDilMi(dil)) return null;
  const c = icerik(dil);
  const s = c && sayfaBul(dil, parcalar.map((p) => decodeURIComponent(p)));
  if (!c || !s) return null;
  if (s.tur === 'yazi' && !c.yazilar[s.id]) return null;
  return { dil, c, s };
}

function meta(c: Icerik, s: Sayfa, dil: YabanciDil): { title: string | { absolute: string }; description: string } {
  switch (s.tur) {
    case 'ana': return { title: { absolute: c.ana.baslik }, description: c.ana.aciklama };
    case 'seviye': return { title: c.seviye[s.seviye].baslik, description: c.seviye[s.seviye].aciklama };
    case 'yazi': return yaziMetaVerisi(c, s.id) as { title: string; description: string };
    case 'bulmaca': return { title: c.bulmaca.baslik(s.no), description: c.bulmaca.aciklama };
    case 'yas': { const m = yasMetni(dil, s.yas); return { title: m.baslik, description: m.aciklama }; }
    default: return { title: c[s.tur].baslik, description: c[s.tur].aciklama };
  }
}

export async function generateMetadata({ params }: Parametre): Promise<Metadata> {
  const r = await coz(params);
  if (!r) return {};
  const { dil, c, s } = r;
  const m = meta(c, s, dil);
  const baslik = typeof m.title === 'string' ? m.title : m.title.absolute;
  if (s.tur === 'bulmaca') {
    return { ...m, robots: { index: false, follow: true }, alternates: { canonical: yol(dil, { tur: 'seviye', seviye: noSeviyesi(s.no) }) } };
  }
  return {
    ...m,
    alternates: { canonical: yol(dil, s), languages: dilAlternatifleri(s, acikYazilar()) },
    openGraph: { title: baslik, description: m.description, siteName: 'MaviSudoku', locale: DIL[dil].og, type: s.tur === 'yazi' || s.tur === 'cocuk' || s.tur === 'yas' ? 'article' : 'website', url: yol(dil, s), images: [{ url: `/api/paylasim/${dil}`, width: 1200, height: 630, alt: baslik }] },
    twitter: { card: 'summary_large_image', images: [`/api/paylasim/${dil}`] },
  };
}

export default async function DilSayfasi({ params }: Parametre) {
  const r = await coz(params);
  if (!r) notFound();
  const { dil, c, s } = r;
  const p = { dil, c };
  switch (s.tur) {
    case 'ana': return <Ana {...p} />;
    case 'seviye': return <Seviye {...p} seviye={s.seviye} />;
    case 'gunluk': return <Gunluk {...p} />;
    case 'kurallar': return <Kurallar {...p} />;
    case 'ogren': return <Ogren {...p} />;
    case 'yazi': return <Yazi {...p} id={s.id} />;
    case 'yazdir': return <Yazdir {...p} />;
    case 'cocuk': return <Cocuk {...p} />;
    case 'yas': return <YasSayfasi dil={dil} yas={s.yas} />;
    case 'gizlilik': case 'cerezler': return <Yasal {...p} tur={s.tur} />;
    case 'bulmaca': {
      const sayfa = <Bulmaca {...p} no={s.no} />;
      if (!sayfa) notFound();
      return sayfa;
    }
  }
}
