/** Blog yazılarındaki ızgara görselleri (sunucuda, tohumlu: her derlemede aynı) */
import { bulmacaUret } from '@mavisudoku/motor';
import { SEKILLER, TAM_IZGARA, satirHucreleri, type Sekil } from './icerik/sekiller.ts';
import type { GorselId } from './icerik/blog-yazilari.ts';

const bulmacadan = (s: string): Record<number, number> => Object.fromEntries([...s].flatMap((c, i) => (c !== '0' && c !== '.' ? [[i, Number(c)]] : [])));

export function blogGorseli(id: GorselId, aciklama?: string): Sekil {
  switch (id) {
    case 'kolayBulmaca': { const b = bulmacaUret('kolay', 2026121201); return { rakamlar: bulmacadan(b?.bulmaca ?? ''), aciklama: aciklama ?? '' }; }
    case 'ortaBulmaca': { const b = bulmacaUret('orta', 2026121202); return { rakamlar: bulmacadan(b?.bulmaca ?? ''), aciklama: aciklama ?? '' }; }
    case 'kurallar': return { rakamlar: Object.fromEntries(TAM_IZGARA.map((v, i) => [i, v])), bolge: satirHucreleri(4), aciklama: aciklama ?? '' };
    case 'tekAday': return { ...SEKILLER.tekAday, aciklama: aciklama ?? SEKILLER.tekAday.aciklama };
    case 'gizliTekli': return { ...SEKILLER.gizliTekli, aciklama: aciklama ?? SEKILLER.gizliTekli.aciklama };
  }
}
