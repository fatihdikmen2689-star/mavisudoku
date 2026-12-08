/**
 * Yönetim işlemleri. Hepsi geri alınabilir: askıya al / geri aç, yorumu gizle / göster, çözümü sıralamadan çıkar / geri al.
 * Her işlem yonetim_kayitlari'na yazılır. Yetki kontrolü çağıran tarafta (yoneticiMi) yapılır.
 */
import type { Veritabani } from './db.ts';
import { OyunHatasi } from './oyun.ts';

async function kaydet(db: Veritabani, yoneticiId: number, islem: string, hedef: string, ayrinti?: string) {
  await db.sorgu(`INSERT INTO yonetim_kayitlari (yonetici_id, islem, hedef, ayrinti) VALUES ($1, $2, $3, $4)`, [yoneticiId, islem, hedef, ayrinti ?? null]);
}

export interface UyeSatiri { id: number; rumuz: string; eposta: string; yas: number; kayit: string; cozulen: number; mac: number; yorum: number; sonGorulme: string | null; askida: string | null; askidaNeden: string | null }

/** E-postayı yarı gizler: fa***@gm***.com */
const epostaGizle = (e: string) => e.replace(/^(.{0,2})[^@]*@(.{0,2})[^.]*(\..*)$/, '$1***@$2***$3');

export async function uyeAra(db: Veritabani, arama: string, limit = 50): Promise<UyeSatiri[]> {
  const q = arama.trim().toLowerCase().slice(0, 60);
  const r = await db.sorgu<{ id: number; rumuz: string; eposta: string; dogum_yili: number; olusturma: Date; cozulen: number; mac: number; yorum: number; son: Date | null; askida: Date | null; askida_neden: string | null }>(
    `SELECT k.id, k.rumuz, k.eposta, k.dogum_yili, k.olusturma, k.askida, k.askida_neden,
       (SELECT count(*) FROM oyunlar o WHERE o.kullanici_id = k.id AND o.bitis IS NOT NULL)::int AS cozulen,
       (SELECT count(*) FROM maclar m WHERE m.durum = 'basladi' AND k.id IN (m.davet_eden, m.davet_edilen))::int AS mac,
       (SELECT count(*) FROM yorumlar y WHERE y.kullanici_id = k.id)::int AS yorum,
       (SELECT son FROM cevrimici c WHERE c.kullanici_id = k.id) AS son
     FROM kullanicilar k WHERE ($1 = '' OR strpos(k.rumuz, $1) > 0 OR strpos(lower(k.eposta), $1) > 0)
     ORDER BY k.askida IS NOT NULL DESC, k.olusturma DESC LIMIT $2`, [q, limit]);
  const yil = new Date().getFullYear();
  return r.map((x) => ({ id: x.id, rumuz: x.rumuz, eposta: epostaGizle(x.eposta), yas: yil - x.dogum_yili, kayit: new Date(x.olusturma).toISOString(),
    cozulen: x.cozulen, mac: x.mac, yorum: x.yorum, sonGorulme: x.son ? new Date(x.son).toISOString() : null,
    askida: x.askida ? new Date(x.askida).toISOString() : null, askidaNeden: x.askida_neden }));
}

/** Askıya al: giriş kapanır, oturumlar düşer, çözümleri sıralamadan çıkar (önceki durum yedeklenir) */
export async function askiyaAl(db: Veritabani, yoneticiId: number, kullaniciId: number, neden: string): Promise<void> {
  if (kullaniciId === yoneticiId) throw new OyunHatasi('Kendi hesabını askıya alamazsın.');
  const r = await db.sorgu<{ rumuz: string }>(`UPDATE kullanicilar SET askida = now(), askida_neden = $2 WHERE id = $1 AND askida IS NULL RETURNING rumuz`, [kullaniciId, neden.slice(0, 200) || null]);
  if (!r.length) throw new OyunHatasi('Üye bulunamadı ya da zaten askıda.', 404);
  await db.sorgu(`DELETE FROM oturumlar WHERE kullanici_id = $1`, [kullaniciId]);
  await db.sorgu(`UPDATE oyunlar SET siralama_yedek = siralamada, siralamada = FALSE WHERE kullanici_id = $1 AND siralama_yedek IS NULL`, [kullaniciId]);
  await db.sorgu(`DELETE FROM eslesme_kuyrugu WHERE kullanici_id = $1`, [kullaniciId]);
  await db.sorgu(`DELETE FROM cevrimici WHERE kullanici_id = $1`, [kullaniciId]);
  await kaydet(db, yoneticiId, 'askiya-al', r[0].rumuz, neden);
}

export async function askiyiKaldir(db: Veritabani, yoneticiId: number, kullaniciId: number): Promise<void> {
  const r = await db.sorgu<{ rumuz: string }>(`UPDATE kullanicilar SET askida = NULL, askida_neden = NULL WHERE id = $1 AND askida IS NOT NULL RETURNING rumuz`, [kullaniciId]);
  if (!r.length) throw new OyunHatasi('Üye bulunamadı ya da askıda değil.', 404);
  await db.sorgu(`UPDATE oyunlar SET siralamada = siralama_yedek AND NOT yonetici_cikardi, siralama_yedek = NULL WHERE kullanici_id = $1 AND siralama_yedek IS NOT NULL`, [kullaniciId]);
  await kaydet(db, yoneticiId, 'askiyi-kaldir', r[0].rumuz);
}

export interface YorumSatiri { id: number; rumuz: string; bulmacaId: number; metin: string; durum: string; tarih: string }
export async function sonYorumlar(db: Veritabani, limit = 40): Promise<YorumSatiri[]> {
  const r = await db.sorgu<{ id: number; rumuz: string; bulmaca_id: number; metin: string; durum: string; olusturma: Date }>(
    `SELECT y.id, k.rumuz, y.bulmaca_id, y.metin, y.durum, y.olusturma FROM yorumlar y JOIN kullanicilar k ON k.id = y.kullanici_id
     ORDER BY y.olusturma DESC LIMIT $1`, [limit]);
  return r.map((x) => ({ id: x.id, rumuz: x.rumuz, bulmacaId: x.bulmaca_id, metin: x.metin, durum: x.durum, tarih: new Date(x.olusturma).toISOString() }));
}
export async function yorumDurumu(db: Veritabani, yoneticiId: number, yorumId: number, gizle: boolean): Promise<void> {
  const r = await db.sorgu<{ id: number }>(`UPDATE yorumlar SET durum = $2 WHERE id = $1 RETURNING id`, [yorumId, gizle ? 'gizli' : 'yayinda']);
  if (!r.length) throw new OyunHatasi('Yorum bulunamadı.', 404);
  await kaydet(db, yoneticiId, gizle ? 'yorum-gizle' : 'yorum-goster', `yorum #${yorumId}`);
}

export interface CozumSatiri { id: number; oyuncu: string; misafir: boolean; seviye: string; bulmacaId: number; sure: number; puan: number; hata: number; ipucu: number; siralamada: boolean; cikarildi: boolean; tarih: string }
/** Son çözümler; yalnizSuheli: sıralama denetiminden geçmeyenler */
/** disarida: yalnızca sıralama dışındaki çözümler, en yeniden eskiye */
export async function sonCozumler(db: Veritabani, limit = 40, disarida = false): Promise<CozumSatiri[]> {
  const r = await db.sorgu<{ id: number; oyuncu: string; misafir: boolean; seviye: string; bulmaca_id: number; sure: number; puan: number; hata: number; ipucu: number; siralamada: boolean; yonetici_cikardi: boolean; bitis: Date }>(
    `SELECT o.id, coalesce(k.rumuz, m.ad) AS oyuncu, o.kullanici_id IS NULL AS misafir, b.seviye, o.bulmaca_id, o.sure, o.puan, o.hata, o.ipucu, o.siralamada, o.yonetici_cikardi, o.bitis
     FROM oyunlar o JOIN bulmacalar b ON b.id = o.bulmaca_id LEFT JOIN kullanicilar k ON k.id = o.kullanici_id LEFT JOIN misafirler m ON m.id = o.misafir_id
     WHERE o.bitis IS NOT NULL ${disarida ? 'AND NOT o.siralamada ORDER BY o.bitis DESC' : 'ORDER BY o.puan DESC NULLS LAST, o.bitis DESC'} LIMIT $1`, [limit]);
  return r.map((x) => ({ id: x.id, oyuncu: x.oyuncu, misafir: x.misafir, seviye: x.seviye, bulmacaId: x.bulmaca_id, sure: x.sure, puan: x.puan, hata: x.hata, ipucu: x.ipucu, siralamada: x.siralamada, cikarildi: x.yonetici_cikardi, tarih: new Date(x.bitis).toISOString() }));
}
/** Çözümü sıralamadan çıkar / geri al (askıdaki üyenin yedeği de güncellenir) */
export async function cozumSiralamasi(db: Veritabani, yoneticiId: number, oyunId: number, cikar: boolean): Promise<void> {
  const r = await db.sorgu<{ id: number }>(cikar
    ? `UPDATE oyunlar SET yonetici_cikardi = TRUE, siralamada = FALSE WHERE id = $1 AND bitis IS NOT NULL RETURNING id`
    // Geri al: yöneticinin çıkardığı ya da denetimin dışarıda bıraktığı bitmiş çözüm sıralamaya alınır (askıdaki üyenin çözümü askı bitince döner)
    : `UPDATE oyunlar SET yonetici_cikardi = FALSE, siralamada = (siralama_yedek IS NULL) WHERE id = $1 AND bitis IS NOT NULL AND NOT siralamada RETURNING id`, [oyunId]);
  if (!r.length) throw new OyunHatasi('Çözüm bulunamadı.', 404);
  await kaydet(db, yoneticiId, cikar ? 'cozum-cikar' : 'cozum-geri-al', `oyun #${oyunId}`);
}

export interface HataSatiri { kaynak: string; mesaj: string; adres: string | null; sayi: number; son: string }
export async function sonHatalar(db: Veritabani, limit = 30): Promise<HataSatiri[]> {
  const r = await db.sorgu<{ kaynak: string; mesaj: string; adres: string | null; sayi: number; son: Date }>(
    `SELECT kaynak, mesaj, adres, sayi, son FROM hata_kayitlari ORDER BY son DESC LIMIT $1`, [limit]);
  return r.map((x) => ({ ...x, son: new Date(x.son).toISOString() }));
}

export async function islemGunlugu(db: Veritabani, limit = 30): Promise<{ yonetici: string | null; islem: string; hedef: string; ayrinti: string | null; tarih: string }[]> {
  const r = await db.sorgu<{ yonetici: string | null; islem: string; hedef: string; ayrinti: string | null; tarih: Date }>(
    `SELECT k.rumuz AS yonetici, y.islem, y.hedef, y.ayrinti, y.tarih FROM yonetim_kayitlari y LEFT JOIN kullanicilar k ON k.id = y.yonetici_id ORDER BY y.tarih DESC LIMIT $1`, [limit]);
  return r.map((x) => ({ ...x, tarih: new Date(x.tarih).toISOString() }));
}
