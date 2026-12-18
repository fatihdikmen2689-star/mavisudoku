/**
 * Günlük seri (günün sudokusunu art arda günlerde çözmek), oyuncunun hesabında tutulur.
 * Günler iki yerden gelir: sunucuda kayıtlı günlük sonuçlar (y_sonuc) ve y_seri_gun.
 * y_seri_gun'a sunucunun doğruladığı günlük çözümler (sıralamaya girmeyecek kadar hızlı olanlar dahil)
 * ve hesaba giriş yapılmış cihazın kendi kaydındaki günler yazılır. Aynı gün iki kez sayılmaz.
 */
import { veritabani } from './db.ts';
import { gunAnahtari } from '../lib/tarih.ts';

export interface SeriOzeti {
  /** Bugün ya da dün biten seri (yoksa 0) */
  simdi: number;
  enUzun: number;
  /** Son çözülen günlük gün ("2026-12-18") */
  sonGun: string | null;
  /** Son 60 gün içinde çözülen günlük günler */
  gunler: string[];
  /** Hesapta çözülen bulmaca sayısı */
  cozulen: number;
  /** Hesabın toplam puanı */
  puan: number;
  /** Hesapta tamamlanan bulmacaların en iyi süresi (saniye, yoksa null) */
  enIyi: number | null;
}

export const gunEkle = (gun: string, k: number) => { const t = new Date(`${gun}T12:00:00Z`); t.setUTCDate(t.getUTCDate() + k); return t.toISOString().slice(0, 10); };
const GUN = /^\d{4}-\d{2}-\d{2}$/;

/** Sıralı, tekrarsız gün listesinden seri */
export function seriHesapla(gunler: string[], bugun = gunAnahtari()) {
  let enUzun = 0, sure = 0, onceki = '';
  for (const gun of gunler) { sure = onceki && gunEkle(onceki, 1) === gun ? sure + 1 : 1; enUzun = Math.max(enUzun, sure); onceki = gun; }
  const simdi = onceki && (onceki === bugun || onceki === gunEkle(bugun, -1)) ? sure : 0;
  return { simdi, enUzun, sonGun: onceki || null };
}

/** Oyuncunun günlük günleri (iki kaynağın birleşimi, sıralı) */
export async function seriGunleri(oyuncuId: string): Promise<string[]> {
  const vt = await veritabani();
  const r = await vt.sorgu<{ gun: string }>(
    `SELECT gun FROM y_sonuc WHERE oyuncu_id = $1 AND gunluk
     UNION SELECT gun FROM y_seri_gun WHERE oyuncu_id = $1
     ORDER BY gun`, [oyuncuId]);
  return r.map((x) => x.gun);
}

export async function seriOzeti(oyuncuId: string): Promise<SeriOzeti> {
  const vt = await veritabani();
  const [gunler, [c]] = await Promise.all([
    seriGunleri(oyuncuId),
    vt.sorgu<{ n: string; p: string | null; e: number | null }>('SELECT count(*) FILTER (WHERE NOT yarim) AS n, sum(puan) AS p, min(sure) FILTER (WHERE NOT yarim) AS e FROM y_sonuc WHERE oyuncu_id = $1', [oyuncuId]),
  ]);
  const bugun = gunAnahtari();
  const sinir = gunEkle(bugun, -59);
  return { ...seriHesapla(gunler, bugun), gunler: gunler.filter((g) => g >= sinir), cozulen: Number(c?.n ?? 0), puan: Number(c?.p ?? 0), enIyi: c?.e != null ? Number(c.e) : null };
}

/** Sunucunun doğruladığı bir günlük çözümün günü */
export async function seriGunuYaz(oyuncuId: string, gun = gunAnahtari()) {
  const vt = await veritabani();
  await vt.sorgu('INSERT INTO y_seri_gun (oyuncu_id, gun) VALUES ($1, $2) ON CONFLICT DO NOTHING', [oyuncuId, gun]);
}

/**
 * Cihazın kendi kaydındaki günler hesaba eklenir (hesapta olanlar tekrar sayılmaz).
 * Yalnızca son 60 gün ve bugünden ileri olmayan günler alınır.
 */
export async function cihazGunleriniEkle(oyuncuId: string, gunler: unknown) {
  if (!Array.isArray(gunler)) return;
  const bugun = gunAnahtari(), sinir = gunEkle(bugun, -59);
  const temiz = [...new Set(gunler.filter((g): g is string => typeof g === 'string' && GUN.test(g) && g >= sinir && g <= bugun && gunEkle(g, 0) === g))].slice(-60);
  if (!temiz.length) return;
  const vt = await veritabani();
  const yerler = temiz.map((_, i) => `($1, $${i + 2})`).join(', ');
  await vt.sorgu(`INSERT INTO y_seri_gun (oyuncu_id, gun) VALUES ${yerler} ON CONFLICT DO NOTHING`, [oyuncuId, ...temiz]);
}
