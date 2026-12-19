/** Dillerin sözlükleri (yalnız sunucuda; istemciye o anki dilin sözlüğü DilSaglayici ile gider) */
import type { Dil } from '../ayar.ts';
import type { Sozluk } from '../cevir.ts';
import { EN } from './en.ts';
import { ES } from './es.ts';
import { PT } from './pt.ts';
import { IT } from './it.ts';
import { DE } from './de.ts';
import { FR } from './fr.ts';

const TUMU: Partial<Record<Dil, Sozluk>> = { en: EN, es: ES, pt: PT, it: IT, de: DE, fr: FR };
export const sozluk = (dil: Dil): Sozluk | null => TUMU[dil] ?? null;
