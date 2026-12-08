/**
 * Kayıtlı oyun süresinin onarımı.
 * Eski bir hata yüzünden (8 Aralık 2026'ya kadar) yarım bulmacaya dönüşte sayaç sunucudaki açılış zamanından
 * hesaplanıp 3600 sn'ye kırpılıyor ve bu süre cihaza kaydediliyordu; oyuncu 60:00'dan devam ediyordu.
 * Sürüm işareti (SURE_SURUMU) olmayan ve 3600 sn'ye ulaşmış kayıtlarda süre, hamle kaydından yeniden hesaplanır:
 * ardışık hamleler arasındaki süreler toplanır; "saat sıfırla" (-2) işaretinde ve 5 dakikadan uzun aralarda kesilir.
 */
export const SURE_SURUMU = 2;
const UZUN_ARA_MS = 5 * 60 * 1000;

export function kayitliSureyiOnar(gecen: number, hamleler: readonly (readonly [number, number, number])[] | undefined, surum: number | undefined): number {
  if (surum === SURE_SURUMU || gecen < 3600) return gecen;
  let toplam = 0;
  let onceki: number | null = null;
  for (const [t, i] of hamleler ?? []) {
    if (i === -2) { onceki = t; continue; }
    if (onceki !== null) { const f = t - onceki; if (f > 0 && f < UZUN_ARA_MS) toplam += f; }
    onceki = t;
  }
  return Math.round(toplam / 1000);
}
