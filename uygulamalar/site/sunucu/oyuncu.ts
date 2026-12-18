/**
 * Oyuncu kimliği. Üyelik formu yok: ilk sonuçta ya da odaya girişte rastgele bir rumuzla oyuncu açılır,
 * kimlik "ms_oyuncu" çerezinde (httpOnly) tutulur. Google ile bağlanırsa başka cihazdan da aynı oyuncuya girilir.
 * Kişisel veri olarak rumuz, (bağlandıysa) Google kimlik numarası ve (e-postayla kaydolduysa) e-posta ile şifre özeti saklanır.
 */
import { cookies } from 'next/headers';
import { createHash, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { veritabani } from './db.ts';

export const OYUNCU_CEREZ = 'ms_oyuncu';
export interface Oyuncu { id: string; rumuz: string; google: boolean; eposta?: string | null }
/** Google ile girişte misafir rumuzdan hesaba geçen oyunlar (profilde bir kez gösterilir) */
export interface Tasinan { oyun: number; puan: number; rumuz: string }

export const ozet = (s: string) => createHash('sha256').update(s).digest('hex');
const SIFATLAR = ['Mavi', 'Hızlı', 'Sakin', 'Keskin', 'Parlak', 'Usta', 'Sabırlı', 'Çevik', 'Derin', 'Neşeli'];
const ADLAR = ['Kare', 'Kutu', 'Rakam', 'Kalem', 'Satır', 'Sütun', 'Yıldız', 'Martı', 'Dalga', 'Baykuş'];

export const RUMUZ_DESENI = /^[\p{L}\p{N}_.-]{3,20}$/u;
const YASAK = /(amk|aq|orospu|sik|yarrak|piç|pic|göt|got|ibne|admin|yonetici|mavisudoku)/i;
export function rumuzSorunu(r: string): string | null {
  if (!RUMUZ_DESENI.test(r)) return 'Rumuz 3–20 karakter olmalı; harf, rakam, nokta, tire ve alt çizgi kullanılabilir.';
  if (YASAK.test(r)) return 'Bu rumuz kullanılamaz.';
  return null;
}

/** Otomatik verilen rumuz mu (ör. MaviKare123): kullanıcı kendisi seçmediyse Google adıyla değiştirilebilir */
const OTOMATIK_RUMUZ = new RegExp(`^(${SIFATLAR.join('|')})(${ADLAR.join('|')})\\d{2,3}$`, 'u');
export const otomatikRumuzMu = (r: string) => OTOMATIK_RUMUZ.test(r);

/** Google adından rumuz tabanı: boşluk ve izin verilmeyen işaretler atılır, en çok 16 karakter (sonuna sayı eklenebilsin) */
export function adanRumuz(ad: string | null | undefined): string | null {
  const t = String(ad ?? '').normalize('NFC').replace(/[^\p{L}\p{N}_.-]/gu, '').slice(0, 16);
  return rumuzSorunu(t) ? null : t;
}

export const cerezAyari = { httpOnly: true, sameSite: 'lax' as const, secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 400 * 86400 };

/** Çerez değeri: oyuncu.jeton.gün. Gün, çerezin son yenilendiği gündür (yalnızca yenileme zamanını belirler, güvenlik değeri yok). */
const bugun = () => Math.floor(Date.now() / 86400000).toString(36);
const cerezYaz = async (id: string, jeton: string) => (await cookies()).set(OYUNCU_CEREZ, `${id}.${jeton}.${bugun()}`, cerezAyari);

/** Çerezdeki oyuncu (yoksa null) */
export async function mevcutOyuncu(): Promise<Oyuncu | null> {
  const c = (await cookies()).get(OYUNCU_CEREZ)?.value;
  if (!c) return null;
  const [id, jeton, gun] = c.split('.');
  if (!id || !jeton) return null;
  const vt = await veritabani();
  const [o] = await vt.sorgu<{ id: string; rumuz: string; jeton_ozet: string; google_sub: string | null; eposta: string | null }>('SELECT id, rumuz, jeton_ozet, google_sub, eposta FROM y_oyuncu WHERE id = $1', [id]);
  if (!o) return null;
  const oz = ozet(jeton);
  const a = Buffer.from(o.jeton_ozet), b = Buffer.from(oz);
  const ilkOturum = a.length === b.length && timingSafeEqual(a, b);
  // Diğer cihazların oturumları y_oturum'da (her cihazın kendi anahtarı)
  if (!ilkOturum) {
    const [s] = await vt.sorgu('SELECT 1 FROM y_oturum WHERE ozet = $1 AND oyuncu_id = $2', [oz, o.id]);
    if (!s) return null;
    await vt.sorgu("UPDATE y_oturum SET son_gorulme = now() WHERE ozet = $1 AND son_gorulme < now() - interval '1 day'", [oz]);
  }
  // Son görülme günde en fazla bir kez güncellenir (saklama süresi buna göre işler)
  await vt.sorgu("UPDATE y_oyuncu SET son_gorulme = now() WHERE id = $1 AND son_gorulme < now() - interval '1 day'", [o.id]);
  // Kayan süre: kullanılan oturumun çerezi günde bir kez 400 gün daha uzatılır (oynayan oyuncunun oturumu düşmez).
  // Sunucu bileşeninde çerez yazılamaz; orada sessizce geçilir, sıradaki istekte yenilenir.
  if (gun !== bugun()) { try { await cerezYaz(id, jeton); } catch { /* yalnızca okuma bağlamı */ } }
  return { id: o.id, rumuz: o.rumuz, google: !!o.google_sub, eposta: o.eposta };
}

/** Yeni oyuncu açar ve çereze yazar (yalnızca Route Handler / Server Action içinde) */
export async function oyuncuAc(): Promise<Oyuncu> {
  const vt = await veritabani();
  const id = randomBytes(12).toString('base64url');
  const jeton = randomBytes(24).toString('base64url');
  for (let k = 0; k < 20; k++) {
    const rumuz = `${SIFATLAR[randomInt(SIFATLAR.length)]}${ADLAR[randomInt(ADLAR.length)]}${randomInt(10, 1000)}`;
    const r = await vt.sorgu('INSERT INTO y_oyuncu (id, jeton_ozet, rumuz) VALUES ($1, $2, $3) ON CONFLICT (rumuz) DO NOTHING RETURNING id', [id, ozet(jeton), rumuz]);
    if (r.length) {
      await cerezYaz(id, jeton);
      return { id, rumuz, google: false };
    }
  }
  throw new Error('Rumuz üretilemedi');
}

export async function oyuncuyuGetirYaDaAc(): Promise<Oyuncu> {
  return (await mevcutOyuncu()) ?? oyuncuAc();
}

/** Google kimliğiyle giriş: bağlı oyuncu varsa ona geçilir, yoksa mevcut oyuncuya bağlanır.
 *  İlk bağlanışta rumuz kendiliğinden verilmişse (kullanıcı seçmemişse) Google adından yeni rumuz yapılır;
 *  alınmışsa sonuna sayı eklenir. Kullanıcı daha sonra profilden istediği gibi değiştirebilir. */
export async function googleIleGir(sub: string, ad?: string | null): Promise<Oyuncu & { tasinan?: Tasinan }> {
  const vt = await veritabani();
  const [bagli] = await vt.sorgu<{ id: string; rumuz: string }>('SELECT id, rumuz FROM y_oyuncu WHERE google_sub = $1', [sub]);
  if (bagli) {
    // Bu cihazda misafir rumuzla oynanan oyunlar hesaba taşınır. Eşleştirme rumuz adına göre değil, bu cihazın
    // oturum çerezine göre yapılır: başkasının aynı adla oynadığı puanlar alınamaz.
    const cihaz = await mevcutOyuncu();
    const tasinan = cihaz && misafirMi(cihaz) && cihaz.id !== bagli.id ? await misafiriTasi(cihaz.id, bagli.id, cihaz.rumuz) : undefined;
    // Bu cihaz için yeni oturum; diğer cihazlardaki oturumlar açık kalır
    await oturumAc(bagli.id);
    return { id: bagli.id, rumuz: bagli.rumuz, google: true, tasinan: tasinan?.oyun ? tasinan : undefined };
  }
  let o = await mevcutOyuncu();
  // Bu cihazdaki oyuncu başka bir Google hesabına bağlıysa (ortak cihaz) onun bağı ezilmez; yeni oyuncu açılır
  if (o?.google) o = null;
  if (!o) o = await oyuncuAc();
  // Misafir oyuncu hesaba dönüşüyor: oyunları zaten onun, yalnızca bilgi için sayılır
  let tasinan: Tasinan | undefined;
  if (misafirMi(o)) {
    const [t] = await vt.sorgu<{ oyun: string; puan: string | null }>('SELECT count(*) AS oyun, sum(puan) AS puan FROM y_sonuc WHERE oyuncu_id = $1', [o.id]);
    if (Number(t?.oyun)) tasinan = { oyun: Number(t.oyun), puan: Number(t.puan ?? 0), rumuz: o.rumuz };
  }
  await vt.sorgu('UPDATE y_oyuncu SET google_sub = $2 WHERE id = $1', [o.id, sub]);
  const taban = adanRumuz(ad);
  if (taban && otomatikRumuzMu(o.rumuz)) {
    for (let k = 0; k < 12; k++) {
      const rumuz = k === 0 ? taban : `${taban}${randomInt(10, k < 6 ? 100 : 10000)}`;
      try {
        const r = await vt.sorgu('UPDATE y_oyuncu SET rumuz = $2 WHERE id = $1 AND NOT EXISTS (SELECT 1 FROM y_oyuncu WHERE lower(rumuz) = lower($2) AND id <> $1) RETURNING id', [o.id, rumuz]);
        if (r.length) { o.rumuz = rumuz; break; }
      } catch { /* aynı anda başkası aldıysa sıradaki adayı dene */ }
    }
  }
  return { ...o, google: true, tasinan };
}

/** Google'a da e-postaya da bağlı olmayan, yalnızca bu cihazın çereziyle tanınan oyuncu */
export const misafirMi = (o: Oyuncu) => !o.google && !o.eposta;

/**
 * Misafir oyuncunun sonuçlarını hesaba taşır, sonra misafir kaydını siler.
 * Aynı bulmaca iki tarafta da çözülmüşse hesaptaki kalır (puan iki kez sayılmaz).
 * Oda üyelikleri, sahiplikler ve mesajlar da taşınır; böylece süren bir karşılaşmaya hesapla dönülebilir.
 */
export async function misafiriTasi(misafirId: string, hesapId: string, rumuz: string): Promise<Tasinan> {
  const vt = await veritabani();
  const [t] = await vt.sorgu<{ oyun: string; puan: string | null }>(
    `WITH tasinan AS (
       UPDATE y_sonuc s SET oyuncu_id = $2 WHERE s.oyuncu_id = $1
         AND NOT EXISTS (SELECT 1 FROM y_sonuc h WHERE h.oyuncu_id = $2 AND h.kimlik = s.kimlik)
       RETURNING s.puan)
     SELECT count(*) AS oyun, sum(puan) AS puan FROM tasinan`, [misafirId, hesapId]);
  await vt.sorgu(`UPDATE y_oda_uye u SET oyuncu_id = $2 WHERE u.oyuncu_id = $1
    AND NOT EXISTS (SELECT 1 FROM y_oda_uye h WHERE h.kod = u.kod AND h.oyuncu_id = $2)`, [misafirId, hesapId]);
  await vt.sorgu('UPDATE y_oda SET sahip = $2 WHERE sahip = $1', [misafirId, hesapId]);
  await vt.sorgu('UPDATE y_oda_mesaj SET oyuncu_id = $2 WHERE oyuncu_id = $1', [misafirId, hesapId]);
  // Karşılaşma kayıtları ve madalyalar da hesaba geçer (aynı oda iki tarafta varsa hesaptaki kalır)
  await vt.sorgu(`UPDATE y_mac m SET oyuncu_id = $2 WHERE m.oyuncu_id = $1
    AND NOT EXISTS (SELECT 1 FROM y_mac h WHERE h.kod = m.kod AND h.oyuncu_id = $2)`, [misafirId, hesapId]);
  await vt.sorgu("INSERT INTO y_kazanim (oyuncu_id, kod, zaman) SELECT $2, kod, zaman FROM y_kazanim WHERE oyuncu_id = $1 AND kod LIKE 'madalya:%' ON CONFLICT DO NOTHING", [misafirId, hesapId]);
  // Günlük seri günleri de hesaba geçer (hesapta zaten olan gün tekrar sayılmaz)
  await vt.sorgu('INSERT INTO y_seri_gun (oyuncu_id, gun) SELECT $2, gun FROM y_seri_gun WHERE oyuncu_id = $1 ON CONFLICT DO NOTHING', [misafirId, hesapId]);
  // Kalanlar (hesapta zaten olan bulmacalar) misafirle birlikte silinir. Yalnızca hâlâ misafirse silinir.
  await vt.sorgu('DELETE FROM y_oyuncu WHERE id = $1 AND google_sub IS NULL AND eposta IS NULL', [misafirId]);
  return { oyun: Number(t?.oyun ?? 0), puan: Number(t?.puan ?? 0), rumuz };
}

export async function cikisYap() {
  const c = (await cookies()).get(OYUNCU_CEREZ)?.value;
  const [id, jeton] = c?.split('.') ?? [];
  if (id && jeton) {
    const vt = await veritabani();
    // Yalnızca bu cihazın oturumu kapanır: y_oturum kaydı silinir; ilk oturumsa anahtarı geçersiz kılınır
    await vt.sorgu('DELETE FROM y_oturum WHERE ozet = $1', [ozet(jeton)]).catch(() => {});
    await vt.sorgu('UPDATE y_oyuncu SET jeton_ozet = $3 WHERE id = $1 AND jeton_ozet = $2', [id, ozet(jeton), ozet(randomBytes(24).toString('base64url'))]).catch(() => {});
  }
  (await cookies()).delete(OYUNCU_CEREZ);
}

/** Var olan bir oyuncuya bu cihaz için yeni oturum açar. Diğer cihazlar açık kalır;
 *  digerleriniKapat (şifre yenileme) verilirse bütün eski oturumlar düşer. */
export async function oturumAc(id: string, digerleriniKapat = false) {
  const vt = await veritabani();
  const jeton = randomBytes(24).toString('base64url');
  if (digerleriniKapat) {
    await vt.sorgu('DELETE FROM y_oturum WHERE oyuncu_id = $1', [id]);
    await vt.sorgu('UPDATE y_oyuncu SET jeton_ozet = $2, son_gorulme = now() WHERE id = $1', [id, ozet(jeton)]);
  } else {
    await vt.sorgu('INSERT INTO y_oturum (ozet, oyuncu_id) VALUES ($1, $2)', [ozet(jeton), id]);
    await vt.sorgu('UPDATE y_oyuncu SET son_gorulme = now() WHERE id = $1', [id]);
  }
  await cerezYaz(id, jeton);
}
