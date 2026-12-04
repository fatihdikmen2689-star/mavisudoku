/**
 * Çevrimiçi oyuncular, görünürlük, engelleme ve rastgele rakip eşleşmesi.
 * Yalnızca üyeler; listede yalnızca rumuz görünür. 18 yaş altı varsayılan olarak gizlidir.
 */
import { seviyeMi, OyunHatasi } from './oyun.ts';
import { davetYanitla } from './mac.ts';
import type { Veritabani } from './db.ts';
import type { Oyuncu } from './kimlik.ts';

type Uye = Extract<Oyuncu, { tip: 'uye' }>;
const uye = (o: Oyuncu | null): Uye => {
  if (!o || o.tip !== 'uye') throw new OyunHatasi('Bu bölüm üyelere özel.', 401);
  return o;
};
/** Son 2 dakikada nabız gelen oyuncu çevrimiçi sayılır */
const CEVRIMICI_SN = 120;
/** Rastgele eşleşmede 30 sn sesi çıkmayan bekleyen kuyruktan düşer */
const KUYRUK_SN = 30;
const GORUNUR = `coalesce(k.cevrimici_gorun, (extract(year from now())::int - k.dogum_yili) >= 18)`;
/** İki kullanıcı arasında herhangi yönde engel var mı */
const ENGEL = (a: string, b: string) => `EXISTS (SELECT 1 FROM engeller e WHERE (e.engelleyen = ${a} AND e.engellenen = ${b}) OR (e.engelleyen = ${b} AND e.engellenen = ${a}))`;
/** Şu an bir maçta oynuyor mu (başlamış, son 60 dk, kendi oyunu bitmemiş) */
const MACTA = (k: string) => `EXISTS (SELECT 1 FROM maclar m JOIN oyunlar o ON o.bulmaca_id = m.bulmaca_id AND o.kullanici_id = ${k}
  WHERE m.durum = 'basladi' AND (m.davet_eden = ${k} OR m.davet_edilen = ${k}) AND m.baslangic > now() - interval '60 minutes' AND o.bitis IS NULL)`;

export async function nabiz(db: Veritabani, o: Oyuncu | null): Promise<void> {
  if (o?.tip !== 'uye') return;
  await db.sorgu(`INSERT INTO cevrimici (kullanici_id, son) VALUES ($1, now()) ON CONFLICT (kullanici_id) DO UPDATE SET son = now()`, [o.id]);
}

export interface CevrimiciOyuncu { rumuz: string }
export interface CevrimiciDurum { liste: CevrimiciOyuncu[]; gorunur: boolean; toplam: number }

export async function cevrimiciListe(db: Veritabani, o: Oyuncu | null): Promise<CevrimiciDurum> {
  const ben = uye(o);
  await nabiz(db, ben);
  const liste = await db.sorgu<CevrimiciOyuncu>(
    `SELECT k.rumuz FROM cevrimici c JOIN kullanicilar k ON k.id = c.kullanici_id
     WHERE c.son > now() - make_interval(secs => $2) AND k.id <> $1 AND ${GORUNUR}
       AND NOT ${ENGEL('$1', 'k.id')} AND NOT ${MACTA('k.id')}
     ORDER BY c.son DESC LIMIT 30`, [ben.id, CEVRIMICI_SN]);
  const [{ gorunur }] = await db.sorgu<{ gorunur: boolean }>(`SELECT ${GORUNUR} AS gorunur FROM kullanicilar k WHERE k.id = $1`, [ben.id]);
  return { liste, gorunur, toplam: liste.length };
}

export async function gorunurlukAyarla(db: Veritabani, o: Oyuncu | null, gorun: unknown): Promise<void> {
  const ben = uye(o);
  await db.sorgu(`UPDATE kullanicilar SET cevrimici_gorun = $2 WHERE id = $1`, [ben.id, gorun === true]);
}

export async function engelle(db: Veritabani, o: Oyuncu | null, rumuz: unknown): Promise<void> {
  const ben = uye(o);
  const r = await db.sorgu<{ id: number }>(`SELECT id FROM kullanicilar WHERE rumuz = $1`, [String(rumuz ?? '').trim().toLowerCase().replace(/^@/, '')]);
  if (!r.length) throw new OyunHatasi('Bu rumuzla bir üye bulunamadı.', 404);
  if (r[0].id === ben.id) throw new OyunHatasi('Kendini engelleyemezsin.');
  await db.sorgu(`INSERT INTO engeller (engelleyen, engellenen) VALUES ($1, $2) ON CONFLICT DO NOTHING`, [ben.id, r[0].id]);
  // Aralarındaki bekleyen davetler kapanır
  await db.sorgu(`UPDATE maclar SET durum = 'reddedildi', yanit = now() WHERE durum = 'bekliyor'
    AND ((davet_eden = $1 AND davet_edilen = $2) OR (davet_eden = $2 AND davet_edilen = $1))`, [ben.id, r[0].id]);
}

export type EslesmeDurumu = { durum: 'yok' } | { durum: 'bekliyor'; seviye: string; bekledi: number } | { durum: 'eslesti'; macId: number };

/** Rastgele rakip ara: aynı seviyede bekleyen varsa hemen maç başlar, yoksa kuyruğa girilir */
export async function eslesmeBaslat(db: Veritabani, o: Oyuncu | null, seviye: unknown): Promise<EslesmeDurumu> {
  const ben = uye(o);
  if (!seviyeMi(seviye)) throw new OyunHatasi('Geçersiz seviye.');
  await db.sorgu(`DELETE FROM eslesme_kuyrugu WHERE mac_id IS NULL AND son < now() - make_interval(secs => $1)`, [KUYRUK_SN]);
  // Bekleyen birini atomik olarak sahiplen: önce kuyruğa "eşleşiyor" işareti koy
  const aday = await db.sorgu<{ kullanici_id: number }>(
    `SELECT q.kullanici_id FROM eslesme_kuyrugu q
     WHERE q.seviye = $1 AND q.mac_id IS NULL AND q.kullanici_id <> $2 AND NOT ${ENGEL('$2', 'q.kullanici_id')}
     ORDER BY q.giris LIMIT 3`, [seviye, ben.id]);
  for (const { kullanici_id: rakip } of aday) {
    // Davet satırı: rakip davet eden, ben kabul eden (mevcut maç akışı aynen kullanılır)
    const mac = await db.sorgu<{ id: number }>(
      `INSERT INTO maclar (davet_eden, davet_edilen, seviye) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING id`, [rakip, ben.id, seviye]);
    if (!mac.length) continue; // aralarında bekleyen başka davet var: sıradaki adaya geç
    const alindi = await db.sorgu(`UPDATE eslesme_kuyrugu SET mac_id = $2 WHERE kullanici_id = $1 AND mac_id IS NULL RETURNING kullanici_id`, [rakip, mac[0].id]);
    if (!alindi.length) { await db.sorgu(`UPDATE maclar SET durum = 'iptal' WHERE id = $1`, [mac[0].id]); continue; }
    try {
      await davetYanitla(db, ben, mac[0].id, true);
    } catch (e) {
      await db.sorgu(`UPDATE eslesme_kuyrugu SET mac_id = NULL WHERE kullanici_id = $1`, [rakip]);
      await db.sorgu(`UPDATE maclar SET durum = 'iptal' WHERE id = $1 AND durum = 'bekliyor'`, [mac[0].id]);
      throw e;
    }
    await db.sorgu(`DELETE FROM eslesme_kuyrugu WHERE kullanici_id = $1`, [ben.id]);
    return { durum: 'eslesti', macId: mac[0].id };
  }
  await db.sorgu(
    `INSERT INTO eslesme_kuyrugu (kullanici_id, seviye) VALUES ($1, $2)
     ON CONFLICT (kullanici_id) DO UPDATE SET seviye = $2, giris = now(), son = now(), mac_id = NULL`, [ben.id, seviye]);
  return { durum: 'bekliyor', seviye, bekledi: 0 };
}

/** Bekleyen oyuncu 2 sn'de bir sorar: eşleştiyse maç numarası döner */
export async function eslesmeDurumu(db: Veritabani, o: Oyuncu | null): Promise<EslesmeDurumu> {
  const ben = uye(o);
  const r = await db.sorgu<{ seviye: string; mac_id: number | null; bekledi: number }>(
    `UPDATE eslesme_kuyrugu SET son = now() WHERE kullanici_id = $1
     RETURNING seviye, mac_id, floor(extract(epoch FROM now() - giris))::int AS bekledi`, [ben.id]);
  if (!r.length) return { durum: 'yok' };
  if (r[0].mac_id) {
    await db.sorgu(`DELETE FROM eslesme_kuyrugu WHERE kullanici_id = $1`, [ben.id]);
    return { durum: 'eslesti', macId: r[0].mac_id };
  }
  return { durum: 'bekliyor', seviye: r[0].seviye, bekledi: r[0].bekledi };
}

export async function eslesmeIptal(db: Veritabani, o: Oyuncu | null): Promise<void> {
  const ben = uye(o);
  await db.sorgu(`DELETE FROM eslesme_kuyrugu WHERE kullanici_id = $1 AND mac_id IS NULL`, [ben.id]);
}
