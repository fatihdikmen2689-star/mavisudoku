/** Dillerin sözlükleri: Türkçe metin → çeviri, dil başına bir JSON (yalnız sunucuda; istemciye o anki dilin sözlüğü DilSaglayici ile gider) */
import type { Dil } from '../ayar.ts';
import type { Sozluk } from '../cevir.ts';
import EN from './en.json' with { type: 'json' };
import ES from './es.json' with { type: 'json' };
import PT from './pt.json' with { type: 'json' };
import IT from './it.json' with { type: 'json' };
import DE from './de.json' with { type: 'json' };
import FR from './fr.json' with { type: 'json' };

const TUMU: Partial<Record<Dil, Sozluk>> = { en: EN, es: ES, pt: PT, it: IT, de: DE, fr: FR };
export const sozluk = (dil: Dil): Sozluk | null => TUMU[dil] ?? null;
