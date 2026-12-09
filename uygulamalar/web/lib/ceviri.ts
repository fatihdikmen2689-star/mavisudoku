/**
 * Çeviri yardımcıları. Sözlük nesne olarak kullanılır (t.menu.anaSayfa): yazım hatası derlemede yakalanır.
 * Sunucu bileşenleri: const t = sozluk(await istekDili()). İstemci bileşenleri: const { t } = useCeviri().
 */
import { tr, type Sozluk } from './sozluk/tr.ts';
import { VARSAYILAN_DIL, type Dil } from './dil.ts';

const SOZLUKLER: Partial<Record<Dil, Sozluk>> = { tr };

/** Dilin sözlüğü; henüz çevrilmemiş dil Türkçeye düşer */
export const sozluk = (dil: Dil): Sozluk => SOZLUKLER[dil] ?? SOZLUKLER[VARSAYILAN_DIL]!;

/** "{n} gün" → "3 gün" */
export const yerineKoy = (metin: string, d: Record<string, string | number>) =>
  metin.replace(/\{(\w+)\}/g, (tum, k: string) => (k in d ? String(d[k]) : tum));
