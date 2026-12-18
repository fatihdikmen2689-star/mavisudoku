/** Dile göre arayüz metinleri (istemci bileşenleri de kullanır) */
import type { Dil } from './ayar.ts';
import { TR, type Arayuz } from './arayuz/tr.ts';
import { ES } from './arayuz/es.ts';
import { EN } from './arayuz/en.ts';
import { PT } from './arayuz/pt.ts';
import { IT } from './arayuz/it.ts';
import { DE } from './arayuz/de.ts';
import { FR } from './arayuz/fr.ts';

export type { Arayuz };
const TUMU: Partial<Record<Dil, Arayuz>> = { tr: TR, es: ES, en: EN, pt: PT, it: IT, de: DE, fr: FR };
export const arayuz = (dil: Dil = 'tr'): Arayuz => TUMU[dil] ?? TR;
