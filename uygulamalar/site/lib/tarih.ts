/** Türkiye saatine göre tarih işleri: günün bulmacası her gece 00:00'da (TSİ) değişir */
import type { SeviyeId } from '@mavisudoku/motor';

const TZ = 'Europe/Istanbul';

/** "2026-12-12" */
export const gunAnahtari = (t = new Date(), tz = TZ): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);

const BASLANGIC = Date.UTC(2026, 3, 1); // 1 Nisan 2026 → 1. günün sudokusu

/** Günün sudokusunun sıra numarası */
export const gunNo = (anahtar = gunAnahtari()): number => {
  const [y, a, g] = anahtar.split('-').map(Number);
  return Math.round((Date.UTC(y, a - 1, g) - BASLANGIC) / 86_400_000) + 1;
};

/** Haftanın günü (0 pazar … 6 cumartesi) */
const haftaGunu = (anahtar: string) => {
  const [y, a, g] = anahtar.split('-').map(Number);
  return new Date(Date.UTC(y, a - 1, g)).getUTCDay();
};

/** Günlük seviye: hafta başı kolay, hafta sonu daha zor */
const GUNLUK_SEVIYE: SeviyeId[] = ['uzman', 'kolay', 'orta', 'orta', 'zor', 'zor', 'orta'];
export const gununSeviyesi = (anahtar = gunAnahtari()): SeviyeId => GUNLUK_SEVIYE[haftaGunu(anahtar)];

export const gununTohumu = (anahtar = gunAnahtari()): number => {
  let h = 2166136261;
  for (const c of 'gunluk:' + anahtar) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
};

export const uzunTarih = (anahtar = gunAnahtari(), yerel = 'tr-TR'): string => {
  const [y, a, g] = anahtar.split('-').map(Number);
  return new Intl.DateTimeFormat(yerel, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(Date.UTC(y, a - 1, g)));
};

export const sureMetni = (sn: number | null | undefined): string =>
  sn == null ? '—' : `${String(Math.floor(sn / 60)).padStart(2, '0')}:${String(sn % 60).padStart(2, '0')}`;

/** Pazartesi'den pazara günlük sudokunun seviyeleri (sayfalardaki tablo için) */
export const haftaninSeviyeleri = (): SeviyeId[] => [1, 2, 3, 4, 5, 6, 0].map((i) => GUNLUK_SEVIYE[i]);
