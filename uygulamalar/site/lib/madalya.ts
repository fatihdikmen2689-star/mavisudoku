/**
 * Mücadele madalyaları (istemci ve sunucu ortak). Oda karşılaşmalarında kazanılır, bir kez yazılır, hiç silinmez (y_kazanim, "madalya:...").
 * Galibiyet madalyaları toplam karşılaşma galibiyetine göredir; özel başarılar birer kez kazanılır.
 */
export interface Madalya { id: string; simge: string; ad: string; aciklama: string; /** Galibiyet madalyası eşiği; özel başarıda yok */ esik?: number }

export const GALIBIYET_MADALYALARI: readonly Madalya[] = [
  { id: 'bronz', simge: '🥉', ad: 'Bronz', aciklama: '10 karşılaşma kazan', esik: 10 },
  { id: 'gumus', simge: '🥈', ad: 'Gümüş', aciklama: '50 karşılaşma kazan', esik: 50 },
  { id: 'altin', simge: '🥇', ad: 'Altın', aciklama: '100 karşılaşma kazan', esik: 100 },
];

export const OZEL_BASARILAR: readonly Madalya[] = [
  { id: 'seri', simge: '🔥', ad: 'Galibiyet serisi', aciklama: '5 maçı üst üste kazan' },
  { id: 'hizli', simge: '⚡', ad: 'Hızlı galibiyet', aciklama: 'Bir maçı 5 dakikanın altında bitirip kazan' },
  { id: 'hatasiz', simge: '🎯', ad: 'Hatasız galibiyet', aciklama: 'Bir maçı hiç hata yapmadan kazan' },
  { id: 'kalabalik', simge: '👥', ad: 'Kalabalık masa', aciklama: '4 ya da daha fazla kişilik odada birinci ol' },
];

export const MADALYALAR: readonly Madalya[] = [...GALIBIYET_MADALYALARI, ...OZEL_BASARILAR];
export const madalyaBul = (id: string) => MADALYALAR.find((m) => m.id === id) ?? null;

/** Kazanılmış madalya kimliklerinden en yüksek galibiyet madalyası */
export function enYuksekMadalya(idler: readonly string[]): Madalya | null {
  for (let i = GALIBIYET_MADALYALARI.length - 1; i >= 0; i--) if (idler.includes(GALIBIYET_MADALYALARI[i].id)) return GALIBIYET_MADALYALARI[i];
  return null;
}

/** Sonraki galibiyet madalyasına kalan galibiyet (hepsi alındıysa null) */
export function sonrakiMadalya(galibiyet: number): { madalya: Madalya; kalan: number } | null {
  const m = GALIBIYET_MADALYALARI.find((x) => galibiyet < (x.esik ?? 0));
  return m ? { madalya: m, kalan: (m.esik ?? 0) - galibiyet } : null;
}
