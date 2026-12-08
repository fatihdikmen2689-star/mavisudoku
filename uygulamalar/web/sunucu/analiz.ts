/**
 * Yönetim paneli analizleri. Hepsi toplu sayılardır; tek bir kişinin hareketi gösterilmez.
 * Kaynak/cihaz/giriş sayaçları olaylar tablosundan (olcum.ts), oyun ve üye sayıları kendi tablolarından okunur.
 */
import type { Veritabani } from './db.ts';
import { ozetGetir, type GunOzeti } from './olcum.ts';

const GUN = `(now() AT TIME ZONE 'Europe/Istanbul')::date`;
export type Satir = { ad: string; sayi: number };

/** Dönemin sayaç dökümü (kaynak, cihaz, giriş …) */
async function sayac(db: Veritabani, tur: string, gun: number, sinir = 20): Promise<Satir[]> {
  return db.sorgu<Satir>(`SELECT yol AS ad, sum(sayi)::int AS sayi FROM olaylar WHERE tur = $1 AND gun > ${GUN} - $2::int
    GROUP BY yol ORDER BY 2 DESC, 1 LIMIT $3`, [tur, gun, sinir]);
}

export interface Trafik {
  gunler: GunOzeti[];
  kaynaklar: Satir[];
  cihazlar: Satir[];
  girisler: Satir[];
  kaynakGiris: { kaynak: string; sayfa: string; sayi: number }[];
  ziyaret: number;
}

export async function trafik(db: Veritabani, gun: number): Promise<Trafik> {
  const { gunler } = await ozetGetir(db, gun);
  const [kaynaklar, cihazlar, girisler, kg] = await Promise.all([
    sayac(db, 'kaynak', gun), sayac(db, 'cihaz', gun), sayac(db, 'giris', gun, 25), sayac(db, 'kaynak-giris', gun, 30),
  ]);
  const ziyaret = kaynaklar.reduce((a, s) => a + s.sayi, 0);
  const kaynakGiris = kg.map((s) => { const i = s.ad.indexOf(' '); return { kaynak: s.ad.slice(0, i), sayfa: s.ad.slice(i + 1), sayi: s.sayi }; });
  return { gunler, kaynaklar, cihazlar, girisler, kaynakGiris, ziyaret };
}

/** Bu hafta ile geçen haftanın karşılaştırması (son 14 günün özetinden) */
export function haftalik(gunler: GunOzeti[]) {
  const top = (d: GunOzeti[]) => d.reduce((a, g) => ({ ziyaretci: a.ziyaretci + g.ziyaretci, sayfa: a.sayfa + g.sayfa, oyun: a.oyun + g.oyunBasla, cozulen: a.cozulen + g.oyunBitir, kayit: a.kayit + g.kayit }), { ziyaretci: 0, sayfa: 0, oyun: 0, cozulen: 0, kayit: 0 });
  return { bu: top(gunler.slice(0, 7)), gecen: top(gunler.slice(7, 14)) };
}

export interface Huni { ziyaretci: number; oyunAcan: number; bitiren: number; yeniUye: number; misafirdenUye: number }

/** Ziyaretçi → oyun açan → bitiren → üye. Oyuncu-gün bazında sayılır (aynı kişi iki gün geldiyse iki kez). */
export async function huni(db: Veritabani, gun: number): Promise<Huni> {
  const { gunler } = await ozetGetir(db, gun);
  const ziyaretci = gunler.reduce((a, g) => a + g.ziyaretci, 0);
  const [r] = await db.sorgu<Omit<Huni, 'ziyaretci'>>(`
    SELECT
      (SELECT count(DISTINCT (coalesce('u' || kullanici_id, 'm' || misafir_id), (baslangic AT TIME ZONE 'Europe/Istanbul')::date))
         FROM oyunlar WHERE (baslangic AT TIME ZONE 'Europe/Istanbul')::date > ${GUN} - $1::int)::int AS "oyunAcan",
      (SELECT count(DISTINCT (coalesce('u' || kullanici_id, 'm' || misafir_id), (bitis AT TIME ZONE 'Europe/Istanbul')::date))
         FROM oyunlar WHERE bitis IS NOT NULL AND (bitis AT TIME ZONE 'Europe/Istanbul')::date > ${GUN} - $1::int)::int AS bitiren,
      (SELECT count(*) FROM kullanicilar WHERE (olusturma AT TIME ZONE 'Europe/Istanbul')::date > ${GUN} - $1::int)::int AS "yeniUye",
      (SELECT count(*) FROM misafirler WHERE aktarilan_kullanici IS NOT NULL AND (olusturma AT TIME ZONE 'Europe/Istanbul')::date > ${GUN} - $1::int)::int AS "misafirdenUye"`, [gun]);
  return { ziyaretci, ...r };
}

export interface SeviyeSatiri { seviye: string; basla: number; bitir: number; terk: number; medyanSure: number | null; ortHata: number | null; ortIpucu: number | null }

/** Seviye başına: açılan, bitirilen, bırakılan (1 günden eski ve bitmemiş), medyan süre, ortalama hata ve ipucu */
export async function seviyeAnalizi(db: Veritabani, gun: number): Promise<SeviyeSatiri[]> {
  return db.sorgu<SeviyeSatiri>(`
    SELECT b.seviye, count(*)::int AS basla, count(o.bitis)::int AS bitir,
      count(*) FILTER (WHERE o.bitis IS NULL AND o.baslangic < now() - interval '1 day')::int AS terk,
      round(percentile_cont(0.5) WITHIN GROUP (ORDER BY o.sure) FILTER (WHERE o.bitis IS NOT NULL))::int AS "medyanSure",
      round(avg(o.hata) FILTER (WHERE o.bitis IS NOT NULL)::numeric, 1)::float AS "ortHata",
      round(avg(o.ipucu) FILTER (WHERE o.bitis IS NOT NULL)::numeric, 1)::float AS "ortIpucu"
    FROM oyunlar o JOIN bulmacalar b ON b.id = o.bulmaca_id
    WHERE (o.baslangic AT TIME ZONE 'Europe/Istanbul')::date > ${GUN} - $1::int
    GROUP BY b.seviye`, [gun]);
}

export interface Baglilik {
  gunluk: number; haftalik: number; aylik: number;
  gunlukUye: number; haftalikUye: number;
  /** Kayıttan sonraki gün oyun açan üye oranı (kayıt en az 2 gün önce) */
  ertesiGun: { taban: number; donen: number };
  /** Kayıttan 7–13 gün sonra oyun açan üye oranı (kayıt en az 14 gün önce) */
  birHafta: { taban: number; donen: number };
  /** Son üç günün her birinde en az bir bulmaca bitiren üye */
  seriUc: number;
}

export async function baglilik(db: Veritabani): Promise<Baglilik> {
  const oyuncu = `coalesce('u' || kullanici_id, 'm' || misafir_id)`;
  const [r] = await db.sorgu<Baglilik & { e_taban: number; e_donen: number; h_taban: number; h_donen: number }>(`
    SELECT
      (SELECT count(DISTINCT ${oyuncu}) FROM oyunlar WHERE baslangic > now() - interval '1 day')::int AS gunluk,
      (SELECT count(DISTINCT ${oyuncu}) FROM oyunlar WHERE baslangic > now() - interval '7 days')::int AS haftalik,
      (SELECT count(DISTINCT ${oyuncu}) FROM oyunlar WHERE baslangic > now() - interval '30 days')::int AS aylik,
      (SELECT count(DISTINCT kullanici_id) FROM oyunlar WHERE kullanici_id IS NOT NULL AND baslangic > now() - interval '1 day')::int AS "gunlukUye",
      (SELECT count(DISTINCT kullanici_id) FROM oyunlar WHERE kullanici_id IS NOT NULL AND baslangic > now() - interval '7 days')::int AS "haftalikUye",
      (SELECT count(*) FROM kullanicilar WHERE olusturma < now() - interval '2 days')::int AS e_taban,
      (SELECT count(*) FROM kullanicilar k WHERE k.olusturma < now() - interval '2 days' AND EXISTS (SELECT 1 FROM oyunlar o WHERE o.kullanici_id = k.id
         AND (o.baslangic AT TIME ZONE 'Europe/Istanbul')::date = (k.olusturma AT TIME ZONE 'Europe/Istanbul')::date + 1))::int AS e_donen,
      (SELECT count(*) FROM kullanicilar WHERE olusturma < now() - interval '14 days')::int AS h_taban,
      (SELECT count(*) FROM kullanicilar k WHERE k.olusturma < now() - interval '14 days' AND EXISTS (SELECT 1 FROM oyunlar o WHERE o.kullanici_id = k.id
         AND o.baslangic >= k.olusturma + interval '7 days' AND o.baslangic < k.olusturma + interval '14 days'))::int AS h_donen,
      (SELECT count(*) FROM (SELECT kullanici_id FROM oyunlar WHERE kullanici_id IS NOT NULL AND bitis IS NOT NULL
         AND (bitis AT TIME ZONE 'Europe/Istanbul')::date > ${GUN} - 3
         GROUP BY kullanici_id HAVING count(DISTINCT (bitis AT TIME ZONE 'Europe/Istanbul')::date) = 3) s)::int AS "seriUc"`);
  return {
    gunluk: r.gunluk, haftalik: r.haftalik, aylik: r.aylik, gunlukUye: r.gunlukUye, haftalikUye: r.haftalikUye,
    ertesiGun: { taban: r.e_taban, donen: r.e_donen }, birHafta: { taban: r.h_taban, donen: r.h_donen }, seriUc: r.seriUc,
  };
}

export interface Anlik { cevrimiciUye: number; sonOnBesDk: number; aktifMac: number; aktifOda: number; bekleyenOda: number }

/** Şu an: çevrimiçi üye, son 15 dakikada oyun açan, sürmekte olan maç ve odalar */
export async function anlik(db: Veritabani): Promise<Anlik> {
  const [r] = await db.sorgu<Anlik>(`
    SELECT
      (SELECT count(*) FROM cevrimici WHERE son > now() - interval '120 seconds')::int AS "cevrimiciUye",
      (SELECT count(DISTINCT coalesce('u' || kullanici_id, 'm' || misafir_id)) FROM oyunlar WHERE baslangic > now() - interval '15 minutes')::int AS "sonOnBesDk",
      (SELECT count(*) FROM maclar WHERE durum = 'basladi' AND baslangic > now() - interval '1 hour')::int AS "aktifMac",
      (SELECT count(*) FROM odalar WHERE durum = 'basladi' AND baslangic > now() - interval '1 hour')::int AS "aktifOda",
      (SELECT count(*) FROM odalar WHERE durum = 'bekliyor' AND olusturma > now() - interval '1 hour')::int AS "bekleyenOda"`);
  return r;
}
