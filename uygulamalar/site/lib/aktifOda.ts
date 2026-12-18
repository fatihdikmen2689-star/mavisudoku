/** Bu tarayıcıda süren bir oda maçı olduğuna dair ipucu. Yalnızca sunucuya sormak gerekip gerekmediğini söyler;
 *  "Karşılaşmaya Dön" şeridi asıl kararı sunucudaki oda durumuna göre verir. */
const ANAHTAR = 'msd-aktif-oda';
const OMUR = 3 * 60 * 60 * 1000;

export function aktifOdaYaz(kod: string): void {
  try { localStorage.setItem(ANAHTAR, JSON.stringify({ kod, zaman: Date.now() })); } catch { /* gizli sekme vb. */ }
}

export function aktifOdaOku(): string | null {
  try {
    const v = JSON.parse(localStorage.getItem(ANAHTAR) ?? 'null') as { kod?: unknown; zaman?: unknown } | null;
    if (!v || typeof v.kod !== 'string' || typeof v.zaman !== 'number') return null;
    if (Date.now() - v.zaman > OMUR) { localStorage.removeItem(ANAHTAR); return null; }
    return v.kod;
  } catch { return null; }
}

/** kod verilirse yalnızca ipucu o odaya aitse siler */
export function aktifOdaSil(kod?: string): void {
  try { if (!kod || aktifOdaOku() === kod) localStorage.removeItem(ANAHTAR); } catch { /* yok */ }
}
