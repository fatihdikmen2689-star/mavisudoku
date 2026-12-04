/**
 * Mücadele (arkadaşla maç) istatistikleri: rakiplere karşı skor, herkese açık sıralama ve aylık şampiyon.
 * Kazanan, maç bulmacasını ilk doğru bitiren taraftır (maç ekranındaki kuralla aynı).
 * Sıralamada hile önlemi:
 *  - yalnızca kazananın çözümü hamle kontrolünden geçtiyse (oyunlar.siralamada) sayılır,
 *  - aynı rakibe karşı bir günde en fazla GUNLUK_RAKIP_SINIRI galibiyet sayılır.
 */
import type { Veritabani } from './db.ts';
import type { Oyuncu } from './kimlik.ts';
import type { SeviyeId } from '@mavisudoku/motor';

export const GUNLUK_RAKIP_SINIRI = 3;
const TZ = 'Europe/Istanbul';

/** Başlamış her maç için kazanan (henüz kimse bitirmediyse NULL) */
const SONUCLAR = `
  SELECT m.id, m.davet_eden, m.davet_edilen, m.seviye, m.yanit,
         w.kullanici_id AS kazanan, COALESCE(w.siralamada, FALSE) AS gecerli,
         CASE WHEN w.kullanici_id = m.davet_eden THEN m.davet_edilen ELSE m.davet_eden END AS kaybeden
  FROM maclar m
  LEFT JOIN LATERAL (
    SELECT o.kullanici_id, o.siralamada FROM oyunlar o
    WHERE o.bulmaca_id = m.bulmaca_id AND o.kullanici_id IN (m.davet_eden, m.davet_edilen) AND o.bitis IS NOT NULL
    ORDER BY o.bitis, o.id LIMIT 1
  ) w ON TRUE
  WHERE m.durum = 'basladi' AND m.bulmaca_id IS NOT NULL`;

/** Sıralamaya sayılan galibiyetler: geçerli ve rakip başına günde en fazla 3 */
const SAYILAN = `
  SELECT kazanan, least(count(*), ${GUNLUK_RAKIP_SINIRI})::int AS n, min(yanit) AS ilk
  FROM (${SONUCLAR}) s
  WHERE s.kazanan IS NOT NULL AND s.gecerli AND s.yanit >= $1 AND s.yanit < $2
  GROUP BY kazanan, kaybeden, (s.yanit AT TIME ZONE '${TZ}')::date`;

export interface RakipSkoru { rumuz: string; ben: number; o: number; son: string; sonSeviye: SeviyeId }

/** Oyuncunun maç yaptığı rakipler ve aradaki skor (son oynanan önce) */
export async function rakiplerim(db: Veritabani, o: Oyuncu | null, limit = 20): Promise<RakipSkoru[]> {
  if (!o || o.tip !== 'uye') return [];
  const r = await db.sorgu<{ rumuz: string; ben: number; o: number; son: Date; son_seviye: string }>(
    `WITH s AS (${SONUCLAR} AND $1 IN (m.davet_eden, m.davet_edilen))
     SELECT k.rumuz,
            count(*) FILTER (WHERE s.kazanan = $1)::int AS ben,
            count(*) FILTER (WHERE s.kazanan = k.id)::int AS o,
            max(s.yanit) AS son,
            (array_agg(s.seviye ORDER BY s.yanit DESC))[1] AS son_seviye
     FROM s JOIN kullanicilar k ON k.id = CASE WHEN s.davet_eden = $1 THEN s.davet_edilen ELSE s.davet_eden END
     GROUP BY k.id, k.rumuz
     ORDER BY max(s.yanit) DESC
     LIMIT $2`, [o.id, limit]);
  return r.map((x) => ({ rumuz: x.rumuz, ben: x.ben, o: x.o, son: new Date(x.son).toISOString(), sonSeviye: x.son_seviye as SeviyeId }));
}

export type MucadeleDonemi = 'ay' | 'gecen-ay' | 'tum';
export interface MucadeleSatiri { sira: number; rumuz: string; galibiyet: number; mac: number; ben: boolean }

/** Dönemin başı ve sonu (İstanbul saatine göre ay) */
async function donemAraligi(db: Veritabani, d: MucadeleDonemi): Promise<[Date, Date]> {
  if (d === 'tum') return [new Date(0), new Date('9999-01-01')];
  const [r] = await db.sorgu<{ bas: Date; son: Date }>(
    `SELECT (date_trunc('month', now() AT TIME ZONE '${TZ}') + make_interval(months => $1)) AT TIME ZONE '${TZ}' AS bas,
            (date_trunc('month', now() AT TIME ZONE '${TZ}') + make_interval(months => $1 + 1)) AT TIME ZONE '${TZ}' AS son`,
    [d === 'ay' ? 0 : -1]);
  return [new Date(r.bas), new Date(r.son)];
}

/** En çok mücadele kazananlar (herkese açık). Eşitlikte daha az maçla kazanan, sonra önce ulaşan öne geçer. */
export async function mucadeleSiralama(db: Veritabani, donem: MucadeleDonemi, o: Oyuncu | null = null, limit = 50): Promise<MucadeleSatiri[]> {
  const [bas, son] = await donemAraligi(db, donem);
  const r = await db.sorgu<{ id: number; rumuz: string; galibiyet: number; mac: number }>(
    `WITH g AS (SELECT kazanan, sum(n)::int AS galibiyet, min(ilk) AS ilk FROM (${SAYILAN}) x GROUP BY kazanan),
          t AS (SELECT u.id, count(*)::int AS mac FROM maclar m JOIN kullanicilar u ON u.id IN (m.davet_eden, m.davet_edilen)
                WHERE m.durum = 'basladi' AND m.yanit >= $1 AND m.yanit < $2 GROUP BY u.id)
     SELECT k.id, k.rumuz, g.galibiyet, COALESCE(t.mac, g.galibiyet) AS mac
     FROM g JOIN kullanicilar k ON k.id = g.kazanan LEFT JOIN t ON t.id = g.kazanan
     ORDER BY g.galibiyet DESC, COALESCE(t.mac, g.galibiyet) ASC, g.ilk ASC
     LIMIT $3`, [bas, son, limit]);
  const benId = o?.tip === 'uye' ? o.id : -1;
  return r.map((x, i) => ({ sira: i + 1, rumuz: x.rumuz, galibiyet: x.galibiyet, mac: x.mac, ben: x.id === benId }));
}

export interface Sampiyon { rumuz: string; galibiyet: number; ay: string; gecenAy: boolean; ben: boolean }

const AY_ADI = new Intl.DateTimeFormat('tr-TR', { month: 'long', timeZone: TZ });

/** Ana sayfa için: geçen ayın şampiyonu; yoksa bu ayın lideri */
export async function aylikSampiyon(db: Veritabani, o: Oyuncu | null = null): Promise<Sampiyon | null> {
  for (const d of ['gecen-ay', 'ay'] as const) {
    const [ilk] = await mucadeleSiralama(db, d, o, 1);
    if (ilk) {
      const [bas] = await donemAraligi(db, d);
      const ay = AY_ADI.format(new Date(bas.getTime() + 86_400_000));
      return { rumuz: ilk.rumuz, galibiyet: ilk.galibiyet, ay: ay.charAt(0).toLocaleUpperCase('tr-TR') + ay.slice(1), gecenAy: d === 'gecen-ay', ben: ilk.ben };
    }
  }
  return null;
}

/** Oyuncunun kazandığı aylık şampiyonluklar (profil rozeti); bitmemiş ay sayılmaz */
export async function sampiyonluklar(db: Veritabani, kullaniciId: number): Promise<string[]> {
  const r = await db.sorgu<{ ay: Date }>(
    `WITH s AS (${SONUCLAR}),
     g AS (
       SELECT date_trunc('month', s.yanit AT TIME ZONE '${TZ}') AS ay, kazanan, least(count(*), ${GUNLUK_RAKIP_SINIRI})::int AS n, min(yanit) AS ilk
       FROM s WHERE s.kazanan IS NOT NULL AND s.gecerli
         AND s.yanit < (date_trunc('month', now() AT TIME ZONE '${TZ}') AT TIME ZONE '${TZ}')
       GROUP BY 1, kazanan, kaybeden, (s.yanit AT TIME ZONE '${TZ}')::date),
     a AS (SELECT ay, kazanan, sum(n) AS gal, min(ilk) AS ilk FROM g GROUP BY ay, kazanan),
     t AS (SELECT date_trunc('month', m.yanit AT TIME ZONE '${TZ}') AS ay, u.id, count(*) AS mac FROM maclar m
           JOIN kullanicilar u ON u.id IN (m.davet_eden, m.davet_edilen) WHERE m.durum = 'basladi' GROUP BY 1, u.id),
     r AS (SELECT a.ay, a.kazanan, row_number() OVER (PARTITION BY a.ay ORDER BY a.gal DESC, COALESCE(t.mac, a.gal) ASC, a.ilk ASC) AS sira
           FROM a LEFT JOIN t ON t.ay = a.ay AND t.id = a.kazanan)
     SELECT ay FROM r WHERE sira = 1 AND kazanan = $1 ORDER BY ay DESC`, [kullaniciId]);
  return r.map((x) => {
    const d = new Date(x.ay);
    const ay = new Intl.DateTimeFormat('tr-TR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
    return ay.charAt(0).toLocaleUpperCase('tr-TR') + ay.slice(1);
  });
}

/** Oyuncunun kazandığı maç sayısı (rozetler için; günlük sınır uygulanmaz) */
export async function galibiyetSayisi(db: Veritabani, kullaniciId: number): Promise<number> {
  const [r] = await db.sorgu<{ n: number }>(`SELECT count(*)::int AS n FROM (${SONUCLAR}) s WHERE s.kazanan = $1`, [kullaniciId]);
  return r.n;
}
