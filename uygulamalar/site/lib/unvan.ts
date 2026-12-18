/**
 * Kalıcı unvanlar ve genel sıralama rozetleri (istemci ve sunucu ortak).
 * Eşikler toplam puana göredir. Bir bulmaca ortalama ~9.000 puan getirir (kolay 7.500, orta 9.750, zor 12.000 taban):
 * Çözücü ≈ 11, Usta ≈ 35, Uzman ≈ 90, Efsane ≈ 220 bulmaca. Bir kez kazanılan unvan kaybolmaz (y_kazanim).
 */
export interface Unvan { id: string; ad: string; esik: number; renk: string; simge: string }

export const UNVANLAR: readonly Unvan[] = [
  { id: 'caylak', ad: 'Çaylak', esik: 0, renk: '#6E6E73', simge: '🌱' },
  { id: 'cozucu', ad: 'Çözücü', esik: 100_000, renk: '#0E9F8A', simge: '🧩' },
  { id: 'usta', ad: 'Usta', esik: 300_000, renk: '#0066D6', simge: '🎯' },
  { id: 'uzman', ad: 'Uzman', esik: 800_000, renk: '#5B5FE0', simge: '🧠' },
  { id: 'efsane', ad: 'Efsane', esik: 2_000_000, renk: '#E0782B', simge: '👑' },
];

export const unvanSirasi = (id: string | null | undefined) => Math.max(0, UNVANLAR.findIndex((u) => u.id === id));

/** Puana göre unvan; enAz verilirse (daha önce kazanılan) ondan aşağı inmez */
export function unvanBul(puan: number, enAz?: string | null): Unvan {
  let i = 0;
  for (let k = 0; k < UNVANLAR.length; k++) if (puan >= UNVANLAR[k].esik) i = k;
  return UNVANLAR[Math.max(i, unvanSirasi(enAz))];
}

/** Sonraki unvana ilerleme (son unvanda sonraki yok) */
export function unvanIlerleme(puan: number, unvan: Unvan): { sonraki: Unvan | null; kalan: number; oran: number } {
  const i = unvanSirasi(unvan.id);
  const sonraki = UNVANLAR[i + 1] ?? null;
  if (!sonraki) return { sonraki: null, kalan: 0, oran: 1 };
  const bas = unvan.esik;
  return { sonraki, kalan: Math.max(0, sonraki.esik - puan), oran: Math.min(1, Math.max(0, (puan - bas) / (sonraki.esik - bas))) };
}

/** Genel sıralama rozeti (yalnızca "Tüm zamanlar" sıralamasındaki yere bağlı; günde bir kez hesaplanır) */
export interface SiraRozeti { id: string; ad: string; simge: string; renk: string }
export function siraRozeti(sira: number | null | undefined): SiraRozeti | null {
  if (!sira || sira < 1 || sira > 100) return null;
  if (sira === 1) return { id: 'altin', ad: 'Altın Şampiyon', simge: '🥇', renk: '#C99700' };
  if (sira === 2) return { id: 'gumus', ad: 'Gümüş Şampiyon', simge: '🥈', renk: '#8A8F98' };
  if (sira === 3) return { id: 'bronz', ad: 'Bronz Şampiyon', simge: '🥉', renk: '#B0683A' };
  if (sira <= 10) return { id: 'elit', ad: 'Elit', simge: '💎', renk: '#5B5FE0' };
  if (sira <= 50) return { id: 'yildiz', ad: 'Yıldız Lig', simge: '⭐', renk: '#0066D6' };
  return { id: 'ilk100', ad: 'İlk 100', simge: '🏅', renk: '#0E9F8A' };
}
