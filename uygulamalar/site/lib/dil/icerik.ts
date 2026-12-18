/** Yabancı dillerin sayfa içerikleri */
import { ACIK_DILLER, type YabanciDil } from './ayar.ts';
import type { Icerik } from './icerik/tip.ts';
import { ES_ICERIK } from './icerik/es.ts';

export type { Icerik };
const TUMU: Partial<Record<YabanciDil, Icerik>> = { es: ES_ICERIK };
export const icerik = (dil: YabanciDil): Icerik | null => TUMU[dil] ?? null;
/** Bu dilde çevrilmiş yazı kimlikleri (hreflang ve site haritası için) */
export const dilYazilari = (dil: YabanciDil): string[] => Object.keys(TUMU[dil]?.yazilar ?? {});
/** Açık dillerin çevrilmiş yazıları (hreflang'da yalnız çevrilen yazılar eşleşsin) */
export const acikYazilar = (): Partial<Record<YabanciDil, string[]>> => Object.fromEntries(ACIK_DILLER.map((d) => [d, dilYazilari(d)]));
