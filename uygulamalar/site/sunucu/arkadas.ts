/**
 * Arkadaşlık, mücadele daveti, bildirimler, engelleme ve şikâyet.
 * Gizlilik: başkasına yalnızca rumuz, profil rengi, unvan, rozetler, puan ve sıra gösterilir. E-posta, Google bağı ve ayarlar asla.
 * Arkadaşlık ve davet yalnızca kayıtlı üyeler (Google ya da e-posta) arasındadır. Engellenen kişi engelleyene ulaşamaz;
 * engelleme ona belli edilmez (istek "gönderildi" görünür ama hiçbir yere gitmez).
 * Çevrimiçi bilgisi yalnızca arkadaşlara gösterilir.
 */
import type { SeviyeId } from '@mavisudoku/motor';
import { veritabani } from './db.ts';
import { odaKur } from './oda.ts';
import { oyuncuRozetleri } from './kazanim.ts';
import { unvanBul, siraRozeti, type SiraRozeti } from '../lib/unvan.ts';
import { RENKLER, profilDetay } from './profil.ts';

export type Iliski = 'ben' | 'yok' | 'arkadas' | 'gonderildi' | 'geldi' | 'engelledin';
export interface Kisi { id: string; rumuz: string; renk: string; uye: boolean }
export interface KisiOzeti { rumuz: string; renk: string; unvan: { id: string; ad: string; simge: string; renk: string }; rozet: { id: string; ad: string; simge: string } | null; uye: boolean; iliski: Iliski; durum?: Durum }

const renkSec = (r: string | null | undefined) => (r && (RENKLER as readonly string[]).includes(r) ? r : RENKLER[0]);
export type Durum = 'cevrimici' | 'oyunda' | 'cevrimdisi';
/** Oyuncu durumu (o = y_oyuncu takma adı): sürmekte olan oda maçı ya da açık bir bulmaca = oyunda, son 3 dakikada hareket = çevrimiçi */
const DURUM = (o: string) => `CASE WHEN ${o}.oyunda > now() - interval '3 minutes' OR EXISTS (SELECT 1 FROM y_oda_uye du JOIN y_oda dd ON dd.kod = du.kod
    WHERE du.oyuncu_id = ${o}.id AND dd.baslangic > now() - interval '3 hours' AND du.bitis IS NULL AND du.ayrildi IS NULL AND du.son_gorulme > now() - interval '2 minutes') THEN 'oyunda'
  WHEN ${o}.aktif > now() - interval '3 minutes' THEN 'cevrimici' ELSE 'cevrimdisi' END`;
const GUNLUK_ISTEK = 30, GUNLUK_DAVET = 20;

export async function kisiBul(rumuz: string): Promise<Kisi | null> {
  if (typeof rumuz !== 'string' || !rumuz || rumuz.length > 20) return null;
  const vt = await veritabani();
  const [k] = await vt.sorgu<{ id: string; rumuz: string; renk: string | null; uye: boolean }>(
    'SELECT id, rumuz, renk, (google_sub IS NOT NULL OR eposta IS NOT NULL) AS uye FROM y_oyuncu WHERE lower(rumuz) = lower($1)', [rumuz]);
  return k ? { id: k.id, rumuz: k.rumuz, renk: renkSec(k.renk), uye: !!k.uye } : null;
}

export async function uyeMi(id: string): Promise<boolean> {
  const [k] = await (await veritabani()).sorgu<{ uye: boolean }>('SELECT (google_sub IS NOT NULL OR eposta IS NOT NULL) AS uye FROM y_oyuncu WHERE id = $1', [id]);
  return !!k?.uye;
}

/** İki yönden herhangi biri engellediyse true */
export async function engelVar(x: string, y: string): Promise<boolean> {
  const r = await (await veritabani()).sorgu('SELECT 1 FROM y_engel WHERE (engelleyen = $1 AND engellenen = $2) OR (engelleyen = $2 AND engellenen = $1) LIMIT 1', [x, y]);
  return r.length > 0;
}

export async function iliski(ben: string | null, diger: string): Promise<Iliski> {
  if (!ben) return 'yok';
  if (ben === diger) return 'ben';
  const vt = await veritabani();
  const [[e], [a]] = await Promise.all([
    vt.sorgu('SELECT 1 FROM y_engel WHERE engelleyen = $1 AND engellenen = $2', [ben, diger]),
    vt.sorgu<{ a: string; durum: string }>('SELECT a, durum FROM y_arkadas WHERE (a = $1 AND b = $2) OR (a = $2 AND b = $1)', [ben, diger]),
  ]);
  if (e) return 'engelledin';
  if (!a) return 'yok';
  if (a.durum === 'kabul') return 'arkadas';
  return a.a === ben ? 'gonderildi' : 'geldi';
}

/** Çevrimiçi işareti: bildirim yoklamasında dakikada en fazla bir kez yazılır. oyunda: oyun ekranında açık bir bulmaca var */
export async function aktifYaz(id: string, oyunda = false) {
  await (await veritabani()).sorgu(
    `UPDATE y_oyuncu SET aktif = now()${oyunda ? ', oyunda = now()' : ''} WHERE id = $1 AND (aktif IS NULL OR aktif < now() - interval '1 minute'${oyunda ? " OR oyunda IS NULL OR oyunda < now() - interval '1 minute'" : ''})`, [id]);
}

async function bildirimYaz(alici: string, kimden: string, tur: string, veri: string | null = null) {
  await (await veritabani()).sorgu('INSERT INTO y_bildirim (alici, kimden, tur, veri) VALUES ($1, $2, $3, $4)', [alici, kimden, tur, veri]);
}

export type Sonuc = { tamam: true; iliski?: Iliski; kod?: string } | { hata: string; durum: number };
const hata = (m: string, durum = 400): Sonuc => ({ hata: m, durum });

/** Arkadaşlık isteği. Karşı taraf zaten istek gönderdiyse doğrudan arkadaş olunur. */
export async function istekGonder(ben: string, rumuz: string): Promise<Sonuc> {
  if (!(await uyeMi(ben))) return hata('Arkadaş eklemek için önce ücretsiz kaydol.', 401);
  const k = await kisiBul(rumuz);
  if (!k || k.id === ben) return hata('Oyuncu bulunamadı.', 404);
  if (!k.uye) return hata('Bu oyuncu henüz kayıtlı değil, arkadaş eklenemiyor.');
  const vt = await veritabani();
  const durum = await iliski(ben, k.id);
  if (durum === 'arkadas' || durum === 'gonderildi') return { tamam: true, iliski: durum };
  if (durum === 'engelledin') return hata('Bu oyuncuyu engelledin. Önce engeli kaldır.');
  if (durum === 'geldi') return istekYanitla(ben, rumuz, true);
  // Karşı taraf seni engellediyse belli etme: gönderildi gibi görünür ama kayıt açılmaz
  if (await engelVar(ben, k.id)) return { tamam: true, iliski: 'gonderildi' };
  const [say] = await vt.sorgu<{ n: string }>("SELECT count(*) AS n FROM y_arkadas WHERE a = $1 AND zaman > now() - interval '1 day'", [ben]);
  if (Number(say?.n ?? 0) >= GUNLUK_ISTEK) return hata('Bugün çok fazla istek gönderdin. Yarın tekrar dene.', 429);
  const r = await vt.sorgu("INSERT INTO y_arkadas (a, b) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING a", [ben, k.id]);
  if (r.length) await bildirimYaz(k.id, ben, 'istek');
  return { tamam: true, iliski: 'gonderildi' };
}

export async function istekYanitla(ben: string, rumuz: string, kabul: boolean): Promise<Sonuc> {
  const k = await kisiBul(rumuz);
  if (!k) return hata('Oyuncu bulunamadı.', 404);
  const vt = await veritabani();
  if (kabul) {
    const r = await vt.sorgu("UPDATE y_arkadas SET durum = 'kabul', zaman = now() WHERE a = $1 AND b = $2 AND durum = 'bekliyor' RETURNING a", [k.id, ben]);
    if (r.length) await bildirimYaz(k.id, ben, 'kabul');
  } else {
    await vt.sorgu("DELETE FROM y_arkadas WHERE a = $1 AND b = $2 AND durum = 'bekliyor'", [k.id, ben]);
  }
  // Bu kişiden gelen istek bildirimi okunmuş sayılır
  await vt.sorgu("UPDATE y_bildirim SET okundu = true WHERE alici = $1 AND kimden = $2 AND tur = 'istek'", [ben, k.id]);
  return { tamam: true, iliski: await iliski(ben, k.id) };
}

/** Arkadaşlıktan çıkar ya da gönderilen isteği geri al */
export async function arkadasSil(ben: string, rumuz: string): Promise<Sonuc> {
  const k = await kisiBul(rumuz);
  if (!k) return hata('Oyuncu bulunamadı.', 404);
  const vt = await veritabani();
  await vt.sorgu('DELETE FROM y_arkadas WHERE (a = $1 AND b = $2) OR (a = $2 AND b = $1)', [ben, k.id]);
  await vt.sorgu("DELETE FROM y_bildirim WHERE alici = $1 AND kimden = $2 AND tur = 'istek'", [k.id, ben]);
  return { tamam: true, iliski: 'yok' };
}

export async function engelle(ben: string, rumuz: string, ac = true): Promise<Sonuc> {
  const k = await kisiBul(rumuz);
  if (!k || k.id === ben) return hata('Oyuncu bulunamadı.', 404);
  const vt = await veritabani();
  if (!ac) {
    await vt.sorgu('DELETE FROM y_engel WHERE engelleyen = $1 AND engellenen = $2', [ben, k.id]);
    return { tamam: true, iliski: 'yok' };
  }
  await vt.sorgu('INSERT INTO y_engel (engelleyen, engellenen) VALUES ($1, $2) ON CONFLICT DO NOTHING', [ben, k.id]);
  await vt.sorgu('DELETE FROM y_arkadas WHERE (a = $1 AND b = $2) OR (a = $2 AND b = $1)', [ben, k.id]);
  await vt.sorgu('DELETE FROM y_bildirim WHERE (alici = $1 AND kimden = $2) OR (alici = $2 AND kimden = $1)', [ben, k.id]);
  return { tamam: true, iliski: 'engelledin' };
}

export const SIKAYET_NEDENLERI = { rumuz: 'Uygunsuz rumuz', taciz: 'Rahatsız edici davranış', hile: 'Hile şüphesi', diger: 'Başka bir sebep' } as const;
export async function sikayetEt(ben: string, rumuz: string, neden: string): Promise<Sonuc> {
  const k = await kisiBul(rumuz);
  if (!k || k.id === ben) return hata('Oyuncu bulunamadı.', 404);
  if (!(neden in SIKAYET_NEDENLERI)) return hata('Bir sebep seç.');
  const vt = await veritabani();
  const [var_] = await vt.sorgu("SELECT 1 FROM y_sikayet WHERE sikayetci = $1 AND hedef = $2 AND zaman > now() - interval '1 day'", [ben, k.id]);
  if (!var_) await vt.sorgu('INSERT INTO y_sikayet (sikayetci, hedef, neden) VALUES ($1, $2, $3)', [ben, k.id, neden]);
  return { tamam: true };
}

/** Mücadele daveti: iki kişilik oda kurulur, karşı tarafa bildirim gider, kurucu odaya yönlenir */
export async function davetEt(ben: string, rumuz: string, seviye: SeviyeId): Promise<Sonuc> {
  if (!(await uyeMi(ben))) return hata('Davet göndermek için önce ücretsiz kaydol.', 401);
  const k = await kisiBul(rumuz);
  if (!k || k.id === ben) return hata('Oyuncu bulunamadı.', 404);
  if (!k.uye) return hata('Bu oyuncu henüz kayıtlı değil. Oda bağlantısını paylaşarak çağırabilirsin.');
  if ((await iliski(ben, k.id)) === 'engelledin') return hata('Bu oyuncuyu engelledin. Önce engeli kaldır.');
  const vt = await veritabani();
  const [say] = await vt.sorgu<{ n: string }>("SELECT count(*) AS n FROM y_bildirim WHERE kimden = $1 AND tur = 'davet' AND zaman > now() - interval '1 day'", [ben]);
  if (Number(say?.n ?? 0) >= GUNLUK_DAVET) return hata('Bugün çok fazla davet gönderdin. Yarın tekrar dene.', 429);
  const kod = await odaKur(ben, seviye, 2);
  // Engellendiysen oda yine açılır ama davet gitmez (belli edilmez)
  if (!(await engelVar(ben, k.id))) {
    await vt.sorgu("UPDATE y_bildirim SET okundu = true WHERE alici = $1 AND kimden = $2 AND tur = 'davet'", [k.id, ben]);
    await bildirimYaz(k.id, ben, 'davet', `${kod}|${seviye}`);
  }
  return { tamam: true, kod };
}

/** Bekleme salonundaki odaya arkadaş çağırma: yalnız arkadaşa, oyun başlamadan, odadaki biri gönderebilir */
export async function odayaDavet(ben: string, rumuz: string, kod: string): Promise<Sonuc> {
  const k = await kisiBul(rumuz);
  if (!k || k.id === ben) return hata('Oyuncu bulunamadı.', 404);
  if ((await iliski(ben, k.id)) !== 'arkadas') return hata('Yalnız arkadaşlarını çağırabilirsin.');
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ seviye: string; baslangic: Date | null; uye: boolean }>(
    'SELECT o.seviye, o.baslangic, EXISTS (SELECT 1 FROM y_oda_uye u WHERE u.kod = o.kod AND u.oyuncu_id = $2) AS uye FROM y_oda o WHERE o.kod = $1', [kod, ben]);
  if (!oda || !oda.uye) return hata('Oda bulunamadı.', 404);
  if (oda.baslangic) return hata('Oyun başladı, artık çağıramazsın.');
  const [say] = await vt.sorgu<{ n: string }>("SELECT count(*) AS n FROM y_bildirim WHERE kimden = $1 AND tur = 'davet' AND zaman > now() - interval '1 day'", [ben]);
  if (Number(say?.n ?? 0) >= GUNLUK_DAVET) return hata('Bugün çok fazla davet gönderdin. Yarın tekrar dene.', 429);
  if (!(await engelVar(ben, k.id))) {
    await vt.sorgu("UPDATE y_bildirim SET okundu = true WHERE alici = $1 AND kimden = $2 AND tur = 'davet'", [k.id, ben]);
    await bildirimYaz(k.id, ben, 'davet', `${kod}|${oda.seviye}`);
  }
  return { tamam: true, kod };
}

export interface Bildirim { id: number; tur: 'istek' | 'kabul' | 'davet'; rumuz: string; renk: string; okundu: boolean; zaman: string; kod?: string; seviye?: string; bekliyor?: boolean }

export async function bildirimler(ben: string): Promise<{ liste: Bildirim[]; okunmamis: number }> {
  const vt = await veritabani();
  const satir = await vt.sorgu<{ id: string; tur: Bildirim['tur']; veri: string | null; okundu: boolean; zaman: Date; rumuz: string; renk: string | null; bekliyor: boolean }>(
    `SELECT b.id, b.tur, b.veri, b.okundu, b.zaman, o.rumuz, o.renk,
       EXISTS (SELECT 1 FROM y_arkadas a WHERE a.a = b.kimden AND a.b = b.alici AND a.durum = 'bekliyor') AS bekliyor
     FROM y_bildirim b JOIN y_oyuncu o ON o.id = b.kimden
     WHERE b.alici = $1 AND b.zaman > now() - interval '30 days'
       AND NOT EXISTS (SELECT 1 FROM y_engel e WHERE e.engelleyen = $1 AND e.engellenen = b.kimden)
     ORDER BY b.id DESC LIMIT 30`, [ben]);
  const liste = satir.map((x) => {
    const [kod, seviye] = (x.veri ?? '').split('|');
    const b: Bildirim = { id: Number(x.id), tur: x.tur, rumuz: x.rumuz, renk: renkSec(x.renk), okundu: x.okundu, zaman: new Date(x.zaman).toISOString() };
    if (x.tur === 'davet') { b.kod = kod; b.seviye = seviye; }
    if (x.tur === 'istek') b.bekliyor = x.bekliyor;
    return b;
  });
  return { liste, okunmamis: liste.filter((b) => !b.okundu && (b.tur !== 'istek' || b.bekliyor)).length };
}

export async function okunduYap(ben: string) {
  // Bekleyen arkadaşlık istekleri yanıtlanana kadar okunmamış kalır
  await (await veritabani()).sorgu(
    "UPDATE y_bildirim b SET okundu = true WHERE alici = $1 AND NOT okundu AND NOT (tur = 'istek' AND EXISTS (SELECT 1 FROM y_arkadas a WHERE a.a = b.kimden AND a.b = b.alici AND a.durum = 'bekliyor'))", [ben]);
}

/** İki oyuncunun birlikte oynadığı odalar: ilk bitiren kazanır */
export async function aramizdaki(ben: string, diger: string): Promise<{ sen: number; o: number; son: { tarih: string; seviye: string; benim: number | null; onun: number | null; kazanan: 'sen' | 'o' | 'baskasi' | null }[] }> {
  const vt = await veritabani();
  const r = await vt.sorgu<{ kod: string; seviye: string; baslangic: Date; kazanan: string | null; benim: number | null; onun: number | null }>(
    `WITH ortak AS (SELECT o.kod, o.seviye, o.baslangic, a.sure AS benim, b.sure AS onun FROM y_oda o
        JOIN y_oda_uye a ON a.kod = o.kod AND a.oyuncu_id = $1
        JOIN y_oda_uye b ON b.kod = o.kod AND b.oyuncu_id = $2
        WHERE o.baslangic IS NOT NULL),
      kazanan AS (SELECT DISTINCT ON (u.kod) u.kod, u.oyuncu_id FROM y_oda_uye u JOIN ortak USING (kod) WHERE u.bitis IS NOT NULL ORDER BY u.kod, u.bitis)
     SELECT ortak.*, k.oyuncu_id AS kazanan FROM ortak LEFT JOIN kazanan k USING (kod) ORDER BY ortak.baslangic DESC`, [ben, diger]);
  const kim = (k: string | null) => (k === ben ? 'sen' : k === diger ? 'o' : k ? 'baskasi' : null);
  return {
    sen: r.filter((x) => x.kazanan === ben).length,
    o: r.filter((x) => x.kazanan === diger).length,
    son: r.slice(0, 5).map((x) => ({ tarih: new Date(x.baslangic).toISOString(), seviye: x.seviye, benim: x.benim, onun: x.onun, kazanan: kim(x.kazanan) })),
  };
}

/** Profildeki "Mücadeleler" kartı: en çok karşılaştığın kişiler ve aranızdaki skor */
export async function rakiplerim(ben: string): Promise<{ rumuz: string; renk: string; mac: number; sen: number; o: number }[]> {
  const vt = await veritabani();
  const r = await vt.sorgu<{ rumuz: string; renk: string | null; mac: string; sen: string; onun: string }>(
    `WITH benim AS (SELECT u.kod FROM y_oda_uye u JOIN y_oda o ON o.kod = u.kod WHERE u.oyuncu_id = $1 AND o.baslangic IS NOT NULL),
      kazanan AS (SELECT DISTINCT ON (u.kod) u.kod, u.oyuncu_id FROM y_oda_uye u JOIN benim USING (kod) WHERE u.bitis IS NOT NULL ORDER BY u.kod, u.bitis),
      rakip AS (SELECT u.kod, u.oyuncu_id FROM y_oda_uye u JOIN benim USING (kod) WHERE u.oyuncu_id <> $1)
     SELECT o.rumuz, o.renk, count(*) AS mac, count(*) FILTER (WHERE k.oyuncu_id = $1) AS sen, count(*) FILTER (WHERE k.oyuncu_id = r.oyuncu_id) AS onun
     FROM rakip r JOIN y_oyuncu o ON o.id = r.oyuncu_id LEFT JOIN kazanan k ON k.kod = r.kod
     WHERE NOT EXISTS (SELECT 1 FROM y_engel e WHERE (e.engelleyen = $1 AND e.engellenen = r.oyuncu_id) OR (e.engelleyen = r.oyuncu_id AND e.engellenen = $1))
     GROUP BY o.id, o.rumuz, o.renk ORDER BY count(*) DESC, 4 DESC LIMIT 5`, [ben]);
  return r.map((x) => ({ rumuz: x.rumuz, renk: renkSec(x.renk), mac: Number(x.mac), sen: Number(x.sen), o: Number(x.onun) }));
}

const sira = (d: Durum) => ({ cevrimici: 0, oyunda: 1, cevrimdisi: 2 })[d];
export interface ArkadasSatiri { rumuz: string; renk: string; unvan: { id: string; ad: string; simge: string }; rozet: { id: string; ad: string } | null; durum: Durum; sonGorulme: string | null; sen: number; o: number }

export async function arkadaslarim(ben: string): Promise<{ arkadaslar: ArkadasSatiri[]; gelen: { rumuz: string; renk: string }[]; giden: { rumuz: string; renk: string }[] }> {
  const vt = await veritabani();
  const r = await vt.sorgu<{ id: string; rumuz: string; renk: string | null; a: string; durum: string; oyuncu: Durum; aktif: Date | null }>(
    `SELECT o.id, o.rumuz, o.renk, a.a, a.durum, ${DURUM('o')} AS oyuncu, o.aktif
     FROM y_arkadas a JOIN y_oyuncu o ON o.id = CASE WHEN a.a = $1 THEN a.b ELSE a.a END
     WHERE (a.a = $1 OR a.b = $1)
       AND NOT EXISTS (SELECT 1 FROM y_engel e WHERE e.engelleyen = $1 AND e.engellenen = o.id)
     ORDER BY a.zaman DESC LIMIT 300`, [ben]);
  const dost = r.filter((x) => x.durum === 'kabul');
  const [rozet, skorlar] = await Promise.all([
    oyuncuRozetleri(dost.map((x) => x.id)).catch(() => null),
    Promise.all(dost.map((x) => aramizdaki(ben, x.id).then((s) => [x.id, s] as const))),
  ]);
  const skor = new Map(skorlar);
  const arkadaslar = dost.map((x) => {
    const u = rozet?.get(x.id)?.unvan ?? unvanBul(0);
    const sr = rozet?.get(x.id)?.rozet ?? null;
    const s = skor.get(x.id);
    return { rumuz: x.rumuz, renk: renkSec(x.renk), unvan: { id: u.id, ad: u.ad, simge: u.simge }, rozet: sr ? { id: sr.id, ad: sr.ad } : null, durum: x.oyuncu, sonGorulme: x.aktif ? new Date(x.aktif).toISOString() : null, sen: s?.sen ?? 0, o: s?.o ?? 0 };
  }).sort((p, q) => sira(p.durum) - sira(q.durum) || (q.sen + q.o) - (p.sen + p.o));
  return {
    arkadaslar,
    gelen: r.filter((x) => x.durum === 'bekliyor' && x.a !== ben).map((x) => ({ rumuz: x.rumuz, renk: renkSec(x.renk) })),
    giden: r.filter((x) => x.durum === 'bekliyor' && x.a === ben).map((x) => ({ rumuz: x.rumuz, renk: renkSec(x.renk) })),
  };
}

/** Rumuzla arama: yalnızca kayıtlı üyeler, engelli olanlar ve sen hariç */
export async function uyeAra(ben: string, q: string): Promise<{ rumuz: string; renk: string; iliski: Iliski }[]> {
  const t = q.trim().replace(/[%_\\]/g, '');
  if (t.length < 2) return [];
  const vt = await veritabani();
  const r = await vt.sorgu<{ id: string; rumuz: string; renk: string | null }>(
    `SELECT id, rumuz, renk FROM y_oyuncu o WHERE lower(rumuz) LIKE lower($2) || '%' AND id <> $1
       AND (google_sub IS NOT NULL OR eposta IS NOT NULL)
       AND NOT EXISTS (SELECT 1 FROM y_engel e WHERE (e.engelleyen = $1 AND e.engellenen = o.id) OR (e.engelleyen = o.id AND e.engellenen = $1))
     ORDER BY length(rumuz), rumuz LIMIT 8`, [ben, t]);
  return Promise.all(r.map(async (x) => ({ rumuz: x.rumuz, renk: renkSec(x.renk), iliski: await iliski(ben, x.id) })));
}

/** İsme dokununca açılan menünün özeti */
export async function kisiOzeti(ben: string | null, rumuz: string): Promise<KisiOzeti | null> {
  const k = await kisiBul(rumuz);
  if (!k) return null;
  // Seni engelleyen kişi sana görünmez
  if (ben && ben !== k.id) {
    const [e] = await (await veritabani()).sorgu('SELECT 1 FROM y_engel WHERE engelleyen = $1 AND engellenen = $2', [k.id, ben]);
    if (e) return null;
  }
  const [rz, il] = await Promise.all([oyuncuRozetleri([k.id]).catch(() => null), iliski(ben, k.id)]);
  const u = rz?.get(k.id)?.unvan ?? unvanBul(0);
  const sr = rz?.get(k.id)?.rozet ?? null;
  const oz: KisiOzeti = { rumuz: k.rumuz, renk: k.renk, unvan: { id: u.id, ad: u.ad, simge: u.simge, renk: u.renk }, rozet: sr ? { id: sr.id, ad: sr.ad, simge: sr.simge } : null, uye: k.uye, iliski: il };
  if (il === 'arkadas') {
    const [c] = await (await veritabani()).sorgu<{ d: Durum }>(`SELECT ${DURUM('o')} AS d FROM y_oyuncu o WHERE id = $1`, [k.id]);
    oz.durum = c?.d ?? 'cevrimdisi';
  }
  return oz;
}

export interface AcikProfil extends KisiOzeti {
  uyelik: string; puan: number; cozulen: number; genelSira: number | null; siraRozeti: { sira: number; rozet: SiraRozeti } | null;
  rozetler: { id: string; simge: string; ad: string; aciklama: string }[];
  aramizda: Awaited<ReturnType<typeof aramizdaki>> | null;
  mucadele: { oynanan: number; kazanilan: number };
  madalyalar: { id: string; zaman: string }[];
  mac: { galibiyet: number; mac: number };
}

/** Başkasının profili: e-posta, ad soyad, Google bağı ve ayarlar yoktur */
export async function acikProfil(ben: string | null, rumuz: string): Promise<AcikProfil | null> {
  const oz = await kisiOzeti(ben, rumuz);
  if (!oz) return null;
  const k = (await kisiBul(rumuz))!;
  const vt = await veritabani();
  const [[o], [c], d, ara] = await Promise.all([
    vt.sorgu<{ olusturma: Date }>('SELECT olusturma FROM y_oyuncu WHERE id = $1', [k.id]),
    vt.sorgu<{ n: string }>('SELECT count(*) AS n FROM y_sonuc WHERE oyuncu_id = $1 AND NOT yarim', [k.id]),
    profilDetay(k.id),
    ben && ben !== k.id ? aramizdaki(ben, k.id) : Promise.resolve(null),
  ]);
  return {
    ...oz,
    uyelik: new Date(o?.olusturma ?? Date.now()).toISOString(),
    puan: d.puan, cozulen: Number(c?.n ?? 0), genelSira: d.genelSira,
    siraRozeti: d.siraRozeti ?? (d.genelSira ? (() => { const r = siraRozeti(d.genelSira); return r ? { sira: d.genelSira!, rozet: r } : null; })() : null),
    rozetler: d.rozetler.filter((x) => x.var).map(({ id, simge, ad, aciklama }) => ({ id, simge, ad, aciklama })),
    aramizda: ara && (ara.sen + ara.o > 0 || ara.son.length) ? ara : null,
    mucadele: d.oda,
    madalyalar: d.madalyalar, mac: d.mac,
  };
}

/** Rumuzun profil bağlantısında güvenle kullanılabilmesi için */
export const profilYolu = (rumuz: string) => `/oyuncu/${encodeURIComponent(rumuz)}`;
