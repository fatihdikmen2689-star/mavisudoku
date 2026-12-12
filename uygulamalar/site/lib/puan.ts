/**
 * Puan ve haklar. Seviyeler arası uçurum az: her seviye bir öncekinden yaklaşık %25 fazla puan verir.
 * Puan = taban × süre çarpanı − hata cezası − ipucu cezası (en az tabanın %20'si).
 */
import type { SeviyeId } from '@mavisudoku/motor';

export const TABAN: Record<SeviyeId, number> = { mini4: 50, mini6: 70, kolay: 100, orta: 130, zor: 160, uzman: 200, usta: 240, ekstrem: 280 };
/** Ortalama bir oyuncunun hedef süresi (sn); bunun altında bitirene bonus */
export const HEDEF_SURE: Record<SeviyeId, number> = { mini4: 90, mini6: 240, kolay: 360, orta: 600, zor: 900, uzman: 1320, usta: 1800, ekstrem: 2400 };

export const cocukMu = (s: SeviyeId) => s === 'mini4' || s === 'mini6';
/** Ücretsiz haklar: mini seviyelerde 5, diğerlerinde 3. Sonrası reklamla. */
export const HATA_HAKKI = (s: SeviyeId) => (cocukMu(s) ? 5 : 3);
export const IPUCU_HAKKI = (s: SeviyeId) => (cocukMu(s) ? 5 : 3);

export function sureCarpani(seviye: SeviyeId, sure: number): number {
  return Math.min(1.5, Math.max(0.6, HEDEF_SURE[seviye] / Math.max(1, sure)));
}

export function puanHesapla(seviye: SeviyeId, sure: number, hata: number, ipucu: number): number {
  const t = TABAN[seviye];
  const ham = t * sureCarpani(seviye, sure) - hata * t * 0.08 - ipucu * t * 0.12;
  return Math.round(Math.max(t * 0.2, ham));
}
