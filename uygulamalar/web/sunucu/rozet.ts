/**
 * Rozetler: oyuncunun kayıtlarından her seferinde hesaplanır (ayrı tablo yok, geri alınamaz şekilde "kazanılır"
 * çünkü dayandıkları kayıtlar silinmez). Yalnızca üyeler.
 */
import type { Veritabani } from './db.ts';
import { SEVIYE_SIRASI } from '@mavisudoku/motor';
import { galibiyetSayisi, sampiyonluklar } from './mucadele.ts';

export interface RozetTanimi { id: string; ad: string; aciklama: string; simge: string; hedef: number; olcu: keyof Istatistik }
export interface Rozet extends RozetTanimi { deger: number; kazanildi: boolean }

interface Istatistik { cozulen: number; enUzunSeri: number; hatasiz: number; hizliKolay: number; seviyeSayisi: number; ekstrem: number; galibiyet: number; sampiyonluk: number }

export const ROZETLER: RozetTanimi[] = [
  { id: 'ilk-adim', ad: 'İlk adım', aciklama: 'İlk bulmacanı çöz', simge: '🌱', hedef: 1, olcu: 'cozulen' },
  { id: 'on-bulmaca', ad: 'Isınıyorum', aciklama: '10 bulmaca çöz', simge: '🧩', hedef: 10, olcu: 'cozulen' },
  { id: 'yuz-bulmaca', ad: 'Sudoku kurdu', aciklama: '100 bulmaca çöz', simge: '💯', hedef: 100, olcu: 'cozulen' },
  { id: 'seri-3', ad: 'Alev aldı', aciklama: '3 gün üst üste çöz', simge: '🔥', hedef: 3, olcu: 'enUzunSeri' },
  { id: 'seri-7', ad: 'Bir hafta', aciklama: '7 gün üst üste çöz', simge: '⚡', hedef: 7, olcu: 'enUzunSeri' },
  { id: 'seri-30', ad: 'Bir ay', aciklama: '30 gün üst üste çöz', simge: '🌟', hedef: 30, olcu: 'enUzunSeri' },
  { id: 'hatasiz', ad: 'Kusursuz', aciklama: 'Hatasız ve ipuçsuz 10 bulmaca çöz', simge: '🎯', hedef: 10, olcu: 'hatasiz' },
  { id: 'hizli', ad: 'Şimşek', aciklama: 'Kolay bir bulmacayı 3 dakikanın altında çöz', simge: '⏱️', hedef: 1, olcu: 'hizliKolay' },
  { id: 'kasif', ad: 'Kâşif', aciklama: 'Her seviyeden en az bir bulmaca çöz', simge: '🗺️', hedef: SEVIYE_SIRASI.length, olcu: 'seviyeSayisi' },
  { id: 'ekstrem', ad: 'Zirve', aciklama: 'Bir Ekstrem bulmaca çöz', simge: '🏔️', hedef: 1, olcu: 'ekstrem' },
  { id: 'ilk-galibiyet', ad: 'İlk zafer', aciklama: 'İlk mücadeleni kazan', simge: '⚔️', hedef: 1, olcu: 'galibiyet' },
  { id: 'on-galibiyet', ad: 'Rakipsiz', aciklama: '10 mücadele kazan', simge: '🏅', hedef: 10, olcu: 'galibiyet' },
  { id: 'sampiyon', ad: 'Ayın şampiyonu', aciklama: 'Bir ayın mücadele şampiyonu ol', simge: '👑', hedef: 1, olcu: 'sampiyonluk' },
];

async function istatistik(db: Veritabani, id: number): Promise<Istatistik> {
  const [r] = await db.sorgu<{ cozulen: number; hatasiz: number; hizli: number; seviye: number; ekstrem: number; seri: number }>(
    `WITH o AS (SELECT o.*, b.seviye FROM oyunlar o JOIN bulmacalar b ON b.id = o.bulmaca_id WHERE o.kullanici_id = $1 AND o.bitis IS NOT NULL),
          g AS (SELECT DISTINCT (bitis AT TIME ZONE 'Europe/Istanbul')::date AS d FROM o),
          s AS (SELECT d - (row_number() OVER (ORDER BY d))::int AS grup FROM g)
     SELECT (SELECT count(*) FROM o)::int AS cozulen,
            (SELECT count(*) FROM o WHERE coalesce(hata, 0) = 0 AND coalesce(ipucu, 0) = 0)::int AS hatasiz,
            (SELECT count(*) FROM o WHERE seviye = 'kolay' AND sure < 180 AND siralamada)::int AS hizli,
            (SELECT count(DISTINCT seviye) FROM o)::int AS seviye,
            (SELECT count(*) FROM o WHERE seviye = 'ekstrem')::int AS ekstrem,
            coalesce((SELECT max(n) FROM (SELECT count(*) AS n FROM s GROUP BY grup) x), 0)::int AS seri`, [id]);
  return { cozulen: r.cozulen, enUzunSeri: r.seri, hatasiz: r.hatasiz, hizliKolay: r.hizli, seviyeSayisi: r.seviye, ekstrem: r.ekstrem,
    galibiyet: await galibiyetSayisi(db, id), sampiyonluk: (await sampiyonluklar(db, id)).length };
}

export async function rozetler(db: Veritabani, kullaniciId: number): Promise<Rozet[]> {
  const i = await istatistik(db, kullaniciId);
  return ROZETLER.map((t) => ({ ...t, deger: Math.min(i[t.olcu], t.hedef), kazanildi: i[t.olcu] >= t.hedef }));
}

/** Kazanılmış rozetlerin kimlikleri (önce/sonra karşılaştırması için) */
export async function kazanilanlar(db: Veritabani, kullaniciId: number): Promise<Set<string>> {
  return new Set((await rozetler(db, kullaniciId)).filter((r) => r.kazanildi).map((r) => r.id));
}
