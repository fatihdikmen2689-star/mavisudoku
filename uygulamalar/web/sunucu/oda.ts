/**
 * Çok oyunculu oda: kurucu 2–6 kişilik oda açar, bağlantıyı paylaşır; üyeler ve misafirler katılır.
 * Oda dolunca ya da kurucu başlatınca herkes aynı bulmacayı aynı anda (geri sayımla) çözer.
 * Kazanan PUANA göre belirlenir (eşitlikte kısa süre). Maçta ipucu ve duraklatma yoktur.
 * Her oyuncunun oyunu normal oyun kaydıdır; puan sunucuda hamle kaydından hesaplanır.
 */
import type { SeviyeId } from '@mavisudoku/motor';
import type { Veritabani } from './db.ts';
import type { Oyuncu } from './kimlik.ts';
import { OyunHatasi, seviyeMi, havuzaBulmacaEkle, bugun } from './oyun.ts';

export const ODA_GERI_SAYIM = 5;
export const ODA_SURE_DAKIKA = 60;
export const ODA_BEKLEME_DAKIKA = 30;
const KOD_HARF = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

const sahip = (o: Oyuncu) => (o.tip === 'uye' ? { sutun: 'kullanici_id' as const, id: o.id } : { sutun: 'misafir_id' as const, id: o.id });
const adi = (o: Oyuncu) => (o.tip === 'uye' ? o.rumuz : o.ad);
export const kodGecerli = (k: unknown): k is string => typeof k === 'string' && /^[A-Z2-9]{6}$/.test(k);

interface OdaSatiri { id: number; kod: string; seviye: string; kapasite: number; durum: string; bulmaca_id: number | null; kalan_ms: number | null; olusturma: Date; bos: number | null }
const ODA_SEC = `SELECT o.id, o.kod, o.seviye, o.kapasite, o.durum, o.bulmaca_id, o.olusturma,
  (extract(epoch FROM (o.baslangic - now())) * 1000)::float8 AS kalan_ms,
  (SELECT length(b.bulmaca) - length(replace(b.bulmaca, '0', '')) FROM bulmacalar b WHERE b.id = o.bulmaca_id)::int AS bos
  FROM odalar o`;

async function odaBul(db: Veritabani, kod: string): Promise<OdaSatiri> {
  if (!kodGecerli(kod)) throw new OyunHatasi('Oda bulunamadı.', 404);
  // Uzun süre başlamayan odalar kapanır
  await db.sorgu(`UPDATE odalar SET durum = 'iptal' WHERE durum = 'bekliyor' AND olusturma < now() - make_interval(mins => $1)`, [ODA_BEKLEME_DAKIKA]);
  const r = await db.sorgu<OdaSatiri>(`${ODA_SEC} WHERE o.kod = $1`, [kod]);
  if (!r.length) throw new OyunHatasi('Oda bulunamadı.', 404);
  return r[0];
}

export async function odaKur(db: Veritabani, o: Oyuncu, seviye: unknown, kapasite: unknown): Promise<{ kod: string }> {
  if (!seviyeMi(seviye)) throw new OyunHatasi('Geçersiz seviye.');
  const k = Math.floor(Number(kapasite));
  if (!(k >= 2 && k <= 6)) throw new OyunHatasi('Oda 2 ile 6 kişi arasında olabilir.');
  // Aynı oyuncunun aynı anda bekleyen en fazla 3 odası olabilir
  const { sutun, id } = sahip(o);
  const [{ n }] = await db.sorgu<{ n: number }>(
    `SELECT count(*)::int AS n FROM odalar d JOIN oda_oyunculari p ON p.oda_id = d.id AND p.kurucu WHERE p.${sutun} = $1 AND d.durum = 'bekliyor'
       AND d.olusturma > now() - make_interval(mins => $2)`, [id, ODA_BEKLEME_DAKIKA]);
  if (n >= 3) throw new OyunHatasi('Bekleyen çok fazla odan var. Birini başlat ya da kapat.', 429);
  for (let deneme = 0; deneme < 8; deneme++) {
    const kod = Array.from({ length: 6 }, () => KOD_HARF[Math.floor(Math.random() * KOD_HARF.length)]).join('');
    const r = await db.sorgu<{ id: number }>(`INSERT INTO odalar (kod, seviye, kapasite) VALUES ($1, $2, $3) ON CONFLICT (kod) DO NOTHING RETURNING id`, [kod, seviye, k]);
    if (!r.length) continue;
    await db.sorgu(`INSERT INTO oda_oyunculari (oda_id, ${sutun}, ad, kurucu) VALUES ($1, $2, $3, TRUE)`, [r[0].id, id, adi(o)]);
    return { kod };
  }
  throw new OyunHatasi('Oda açılamadı, tekrar dene.', 503);
}

export async function odaKatil(db: Veritabani, o: Oyuncu, kod: string): Promise<void> {
  const oda = await odaBul(db, kod);
  const { sutun, id } = sahip(o);
  const icinde = await db.sorgu(`SELECT 1 FROM oda_oyunculari WHERE oda_id = $1 AND ${sutun} = $2`, [oda.id, id]);
  if (icinde.length) return;
  if (oda.durum === 'basladi') throw new OyunHatasi('Bu odada oyun başladı, artık katılamazsın.', 409);
  if (oda.durum !== 'bekliyor') throw new OyunHatasi('Bu oda kapandı.', 410);
  const eklendi = await db.sorgu(
    `INSERT INTO oda_oyunculari (oda_id, ${sutun}, ad)
     SELECT $1, $2, $3 WHERE (SELECT count(*) FROM oda_oyunculari WHERE oda_id = $1) < $4
     ON CONFLICT DO NOTHING RETURNING id`, [oda.id, id, adi(o), oda.kapasite]);
  if (!eklendi.length) throw new OyunHatasi('Oda dolu.', 409);
  // Oda dolduysa kendiliğinden başlar
  const [{ n }] = await db.sorgu<{ n: number }>(`SELECT count(*)::int AS n FROM oda_oyunculari WHERE oda_id = $1`, [oda.id]);
  if (n >= oda.kapasite) await baslat(db, oda);
}

export async function odaBaslat(db: Veritabani, o: Oyuncu, kod: string): Promise<void> {
  const oda = await odaBul(db, kod);
  const { sutun, id } = sahip(o);
  const k = await db.sorgu(`SELECT 1 FROM oda_oyunculari WHERE oda_id = $1 AND ${sutun} = $2 AND kurucu`, [oda.id, id]);
  if (!k.length) throw new OyunHatasi('Oyunu yalnızca odayı kuran başlatabilir.', 403);
  if (oda.durum !== 'bekliyor') throw new OyunHatasi('Oda zaten başladı ya da kapandı.', 409);
  const [{ n }] = await db.sorgu<{ n: number }>(`SELECT count(*)::int AS n FROM oda_oyunculari WHERE oda_id = $1`, [oda.id]);
  if (n < 2) throw new OyunHatasi('Başlamak için en az 2 kişi gerekli.');
  await baslat(db, oda);
}

export async function odaKapat(db: Veritabani, o: Oyuncu, kod: string): Promise<void> {
  const oda = await odaBul(db, kod);
  const { sutun, id } = sahip(o);
  const p = await db.sorgu<{ kurucu: boolean }>(`SELECT kurucu FROM oda_oyunculari WHERE oda_id = $1 AND ${sutun} = $2`, [oda.id, id]);
  if (!p.length) return;
  if (oda.durum === 'basladi') {
    // Oyun sırasında çıkış: oyuncu listede kalır, "çıktı" olarak sona yazılır (bitirdiyse bir şey değişmez)
    if (oda.bulmaca_id) await db.sorgu(
      `UPDATE oda_oyunculari p SET ayrildi = now() WHERE p.oda_id = $1 AND p.${sutun} = $2 AND p.ayrildi IS NULL
         AND NOT EXISTS (SELECT 1 FROM oyunlar g WHERE g.bulmaca_id = $3 AND g.${sutun} = $2 AND g.bitis IS NOT NULL)`, [oda.id, id, oda.bulmaca_id]);
    return;
  }
  if (oda.durum !== 'bekliyor') return;
  if (p[0].kurucu) await db.sorgu(`UPDATE odalar SET durum = 'iptal' WHERE id = $1 AND durum = 'bekliyor'`, [oda.id]);
  else await db.sorgu(`DELETE FROM oda_oyunculari WHERE oda_id = $1 AND ${sutun} = $2`, [oda.id, id]); // odadan ayrıl
}

/** Hiçbir oyuncunun daha önce açmadığı bir bulmaca seçer, herkesin oyununu aynı başlangıç anıyla açar */
async function baslat(db: Veritabani, oda: OdaSatiri): Promise<void> {
  const seviye = oda.seviye as SeviyeId;
  const sec = () => db.sorgu<{ id: number }>(
    `SELECT b.id FROM bulmacalar b
     WHERE b.seviye = $1
       AND NOT EXISTS (SELECT 1 FROM oyunlar g JOIN oda_oyunculari p ON p.oda_id = $2
                       AND (g.kullanici_id = p.kullanici_id OR g.misafir_id = p.misafir_id) WHERE g.bulmaca_id = b.id)
       AND NOT EXISTS (SELECT 1 FROM gunluk gn WHERE gn.bulmaca_id = b.id AND gn.tarih >= $3::date)
     ORDER BY random() LIMIT 1`, [seviye, oda.id, bugun()]);
  let aday = await sec();
  for (let i = 0; !aday.length && i < 3; i++) { await havuzaBulmacaEkle(db, seviye); aday = await sec(); }
  if (!aday.length) throw new OyunHatasi('Şu an bulmaca hazırlanamadı, birazdan tekrar dene.', 503);
  const bulmacaId = aday[0].id;
  await db.islem(async (tx) => {
    const alindi = await tx.sorgu(
      `UPDATE odalar SET durum = 'basladi', bulmaca_id = $2, baslangic = now() + make_interval(secs => $3)
       WHERE id = $1 AND durum = 'bekliyor' RETURNING id`, [oda.id, bulmacaId, ODA_GERI_SAYIM]);
    if (!alindi.length) return; // başka bir istek az önce başlattı
    const acilan = await tx.sorgu(
      `INSERT INTO oyunlar (bulmaca_id, kullanici_id, misafir_id, baslangic)
       SELECT $1, p.kullanici_id, p.misafir_id, (SELECT baslangic FROM odalar WHERE id = $2) FROM oda_oyunculari p WHERE p.oda_id = $2
       ON CONFLICT DO NOTHING RETURNING id`, [bulmacaId, oda.id]);
    await tx.sorgu(`UPDATE bulmacalar SET oynanma = oynanma + $2 WHERE id = $1`, [bulmacaId, acilan.length]);
  });
}

/** Oyuncunun anlık ilerlemesi ve canlı puanı (yalnızca gösterim; kesin puan bitişte sunucuda hesaplanır) */
export async function odaIlerleme(db: Veritabani, o: Oyuncu, kod: string, dogru: unknown, hata: unknown, puan: unknown): Promise<void> {
  if (!kodGecerli(kod)) return;
  const { sutun, id } = sahip(o);
  const s = (v: unknown, enCok: number) => Math.min(enCok, Math.max(0, Math.floor(Number(v) || 0)));
  await db.sorgu(
    `UPDATE oda_oyunculari p SET dogru = $3, hata = $4, canli_puan = $5
     FROM odalar d WHERE p.oda_id = d.id AND d.kod = $1 AND p.${sutun} = $2 AND d.durum = 'basladi'`,
    [kod, id, s(dogru, 81), s(hata, 999), s(puan, 10_000_000)]);
}

export interface OdaOyuncusu { ad: string; ben: boolean; kurucu: boolean; misafir: boolean; dogru: number; hata: number; canliPuan: number; bitti: boolean; /** Oyundan çıktı (bitirmeden) */ ayrildi: boolean; puan: number | null; sure: number | null; sira: number | null }
export interface OdaDurumu {
  kod: string; seviye: SeviyeId; kapasite: number; durum: 'bekliyor' | 'basladi' | 'iptal';
  bulmacaId: number | null; baslamayaKalanMs: number | null; bosHucre: number;
  benimOdam: boolean; kurucuyum: boolean; oyuncular: OdaOyuncusu[];
  /** Herkes bitirdi ya da süre doldu */
  bitti: boolean;
}

export async function odaDurumu(db: Veritabani, o: Oyuncu | null, kod: string): Promise<OdaDurumu> {
  const oda = await odaBul(db, kod);
  const satirlar = await db.sorgu<{ kullanici_id: number | null; misafir_id: number | null; ad: string; kurucu: boolean; dogru: number; hata: number; canli_puan: number; ayrildi: Date | null; bitis: Date | null; puan: number | null; sure: number | null; g_hata: number | null }>(
    `SELECT p.kullanici_id, p.misafir_id, p.ad, p.kurucu, p.dogru, p.hata, p.canli_puan, p.ayrildi, g.bitis, g.puan, g.sure, g.hata AS g_hata
     FROM oda_oyunculari p
     LEFT JOIN oyunlar g ON g.bulmaca_id = $2 AND (g.kullanici_id = p.kullanici_id OR g.misafir_id = p.misafir_id)
     WHERE p.oda_id = $1 ORDER BY p.katilma`, [oda.id, oda.bulmaca_id ?? 0]);
  const benMi = (s: { kullanici_id: number | null; misafir_id: number | null }) =>
    !!o && (o.tip === 'uye' ? s.kullanici_id === o.id : s.misafir_id === o.id);
  const bos = oda.bos ?? 0;
  const oyuncular: OdaOyuncusu[] = satirlar.map((s) => {
    const bitti = !!s.bitis;
    return { ad: s.ad, ben: benMi(s), kurucu: s.kurucu, misafir: s.misafir_id !== null, bitti, ayrildi: !bitti && !!s.ayrildi,
      dogru: bitti ? bos : s.dogru, hata: bitti ? (s.g_hata ?? s.hata) : s.hata,
      canliPuan: bitti ? (s.puan ?? 0) : s.canli_puan, puan: bitti ? s.puan : null, sure: bitti ? s.sure : null, sira: null };
  });
  const zamanAsimi = oda.durum === 'basladi' && oda.kalan_ms !== null && -oda.kalan_ms > ODA_SURE_DAKIKA * 60_000;
  const bitti = oda.durum === 'basladi' && (oyuncular.every((x) => x.bitti || x.ayrildi) || zamanAsimi);
  if (oda.durum === 'basladi') {
    // Sıra: bitirenler puana göre (eşitlikte kısa süre), sonra hâlâ çözenler canlı puana göre, en sonda oyundan çıkanlar
    const sirali = [...oyuncular].sort((a, b) =>
      Number(b.bitti) - Number(a.bitti) || Number(a.ayrildi) - Number(b.ayrildi)
      || (b.bitti ? (b.puan! - a.puan! || a.sure! - b.sure!) : b.canliPuan - a.canliPuan));
    sirali.forEach((x, i) => { x.sira = i + 1; });
    oyuncular.sort((a, b) => a.sira! - b.sira!);
  }
  return {
    kod: oda.kod, seviye: oda.seviye as SeviyeId, kapasite: oda.kapasite, durum: oda.durum as OdaDurumu['durum'],
    bulmacaId: oda.bulmaca_id, baslamayaKalanMs: oda.kalan_ms, bosHucre: bos,
    benimOdam: oyuncular.some((x) => x.ben), kurucuyum: oyuncular.some((x) => x.ben && x.kurucu), oyuncular, bitti,
  };
}
