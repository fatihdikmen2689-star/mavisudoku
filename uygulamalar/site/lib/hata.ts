/** Hata bildirimi konuları: formdaki çipler ve yönetim paneli aynı listeyi kullanır */
export const HATA_TURLERI = {
  oyun: 'Oyun / bulmaca',
  gorunum: 'Görünüm',
  hesap: 'Hesap / giriş',
  arkadas: 'Arkadaşla oyna',
  diger: 'Diğer',
} as const;
export type HataTuru = keyof typeof HATA_TURLERI;
export const hataTuruMu = (t: unknown): t is HataTuru => typeof t === 'string' && t in HATA_TURLERI;
export const HATA_EN_UZUN = 1000;
