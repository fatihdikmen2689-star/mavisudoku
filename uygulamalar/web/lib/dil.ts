/**
 * Çoklu dil altyapısı.
 * - Türkçe varsayılan dildir ve adresleri değişmez (/oyna/kolay).
 * - Diğer diller alt klasörde yayınlanır (/de/oyna/kolay, /en/oyna/kolay). Bir dil, sözlüğü tamamlanıp
 *   ETKIN_DILLER'e eklenene kadar sitede görünmez ve Google'a bildirilmez.
 * - Google'a her sayfanın diğer dillerdeki karşılığı hreflang ile bildirilir (dilBaglantilari).
 */
export const TUM_DILLER = ['tr', 'de', 'en'] as const;
export type Dil = (typeof TUM_DILLER)[number];
export const VARSAYILAN_DIL: Dil = 'tr';
/** Yayında olan diller. Yeni dil: sözlüğü tamamla, buraya ekle. */
export const ETKIN_DILLER: readonly Dil[] = ['tr'];

export const DIL_BILGISI: Record<Dil, { yerel: string; ad: string; og: string }> = {
  tr: { yerel: 'tr-TR', ad: 'Türkçe', og: 'tr_TR' },
  de: { yerel: 'de-DE', ad: 'Deutsch', og: 'de_DE' },
  en: { yerel: 'en-US', ad: 'English', og: 'en_US' },
};

export const dilMi = (x: unknown): x is Dil => typeof x === 'string' && (TUM_DILLER as readonly string[]).includes(x);
export const etkinMi = (d: Dil) => ETKIN_DILLER.includes(d);

/** Adresin dili: "/de/…" etkin bir dilse o, değilse varsayılan */
export function yolDili(yol: string): Dil {
  const ilk = yol.split('/')[1];
  return dilMi(ilk) && ilk !== VARSAYILAN_DIL && etkinMi(ilk) ? ilk : VARSAYILAN_DIL;
}

/** Dil öneki olmadan yol: "/de/oyna/kolay" → "/oyna/kolay" */
export function yalinYol(yol: string): string {
  const ilk = yol.split('/')[1];
  if (!dilMi(ilk) || ilk === VARSAYILAN_DIL) return yol || '/';
  const kalan = yol.slice(ilk.length + 1);
  return kalan.startsWith('/') ? kalan : `/${kalan}`;
}

/** Bir yolun verilen dildeki adresi: Türkçe öneksiz, diğerleri /dil/… */
export function dilliYol(dil: Dil, yol: string): string {
  const y = yalinYol(yol.startsWith('/') ? yol : `/${yol}`);
  if (dil === VARSAYILAN_DIL) return y;
  return y === '/' ? `/${dil}` : `/${dil}${y}`;
}

/**
 * Sayfanın kanonik adresi ve diğer dillerdeki karşılıkları (Next.js metadata.alternates).
 * Yalnızca etkin diller listelenir; tek dil varken yalnız kanonik + x-default çıkar.
 */
export function dilBaglantilari(yol: string, dil: Dil = VARSAYILAN_DIL): { canonical: string; languages?: Record<string, string> } {
  const kanonik = dilliYol(dil, yol);
  if (ETKIN_DILLER.length < 2) return { canonical: kanonik };
  const languages: Record<string, string> = {};
  for (const d of ETKIN_DILLER) languages[DIL_BILGISI[d].yerel] = dilliYol(d, yol);
  languages['x-default'] = dilliYol(VARSAYILAN_DIL, yol);
  return { canonical: kanonik, languages };
}
