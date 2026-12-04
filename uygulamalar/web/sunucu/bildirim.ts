/**
 * Tarayıcı bildirimleri (Web Push, VAPID). Ek paket kullanılmaz:
 * - Bildirimler İÇERİKSİZ gönderilir (şifreleme gerekmez); tarayıcı uyanınca metni /api/bildirim'den çeker.
 * - VAPID anahtarları ortam değişkenlerinden (VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY) okunur;
 *   yoksa bir kez üretilip veritabanındaki "ayarlar" tablosunda saklanır.
 * - Sunucu yalnızca bilinen bildirim servislerine istek atar (başka adreslere istek atılamaz).
 */
import { createPrivateKey, generateKeyPairSync, sign, type KeyObject } from 'node:crypto';
import type { Veritabani } from './db.ts';
import type { Oyuncu } from './kimlik.ts';
import { OyunHatasi } from './oyun.ts';
import { SEVIYE_UI } from '../lib/bicim.ts';
import type { SeviyeId } from '@mavisudoku/motor';

const b64u = (b: Buffer) => b.toString('base64url');
interface Anahtar { acik: string; ozel: KeyObject }
let onbellek: Anahtar | null = null;

/** P-256 genel anahtarı (65 baytlık sıkıştırılmamış nokta, base64url) */
function acikAnahtar(jwk: { x?: string; y?: string }): string {
  return b64u(Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x!, 'base64url'), Buffer.from(jwk.y!, 'base64url')]));
}

export async function vapidAnahtari(db: Veritabani): Promise<Anahtar> {
  if (onbellek) return onbellek;
  const ortamAcik = process.env.VAPID_PUBLIC_KEY, ortamOzel = process.env.VAPID_PRIVATE_KEY;
  if (ortamAcik && ortamOzel) {
    const xy = Buffer.from(ortamAcik, 'base64url');
    const ozel = createPrivateKey({ key: { kty: 'EC', crv: 'P-256', d: ortamOzel, x: b64u(xy.subarray(1, 33)), y: b64u(xy.subarray(33, 65)) }, format: 'jwk' });
    return (onbellek = { acik: ortamAcik, ozel });
  }
  const [k] = await db.sorgu<{ deger: string }>(`SELECT deger FROM ayarlar WHERE anahtar = 'vapid'`);
  let jwk: { kty: string; crv: string; d: string; x: string; y: string };
  if (k) jwk = JSON.parse(k.deger);
  else {
    const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
    jwk = privateKey.export({ format: 'jwk' }) as typeof jwk;
    await db.sorgu(`INSERT INTO ayarlar (anahtar, deger) VALUES ('vapid', $1) ON CONFLICT (anahtar) DO NOTHING`, [JSON.stringify(jwk)]);
    const [tekrar] = await db.sorgu<{ deger: string }>(`SELECT deger FROM ayarlar WHERE anahtar = 'vapid'`);
    jwk = JSON.parse(tekrar.deger); // iki sunucu aynı anda üretirse ilk yazılan kullanılır
  }
  return (onbellek = { acik: acikAnahtar(jwk), ozel: createPrivateKey({ key: jwk, format: 'jwk' }) });
}

/** İzin verilen bildirim servisleri (Chrome/Edge/Android, Firefox, Safari/iOS, Windows) */
const SERVISLER = [/^fcm\.googleapis\.com$/, /(^|\.)push\.services\.mozilla\.com$/, /(^|\.)push\.apple\.com$/, /(^|\.)notify\.windows\.com$/, /^android\.googleapis\.com$/];
export function ucNoktaGecerli(u: unknown): u is string {
  if (typeof u !== 'string' || u.length > 1000) return false;
  try {
    const a = new URL(u);
    return a.protocol === 'https:' && SERVISLER.some((r) => r.test(a.hostname));
  } catch { return false; }
}

function vapidBaslik(a: Anahtar, ucNokta: string): string {
  const aud = new URL(ucNokta).origin;
  const site = process.env.SITE_URL ?? 'https://mavisudoku.com';
  const govde = `${b64u(Buffer.from(JSON.stringify({ typ: 'JWT', alg: 'ES256' })))}.${b64u(Buffer.from(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: site })))}`;
  const imza = sign('sha256', Buffer.from(govde), { key: a.ozel, dsaEncoding: 'ieee-p1363' });
  return `vapid t=${govde}.${b64u(imza)}, k=${a.acik}`;
}

export async function abone(db: Veritabani, o: Oyuncu | null, ucNokta: unknown): Promise<void> {
  if (!o || o.tip !== 'uye') throw new OyunHatasi('Bildirimler üyelere özel.', 401);
  if (!ucNoktaGecerli(ucNokta)) throw new OyunHatasi('Bu tarayıcının bildirim adresi tanınmadı.');
  await db.sorgu(`INSERT INTO bildirim_abonelikleri (uc_nokta, kullanici_id) VALUES ($1, $2)
    ON CONFLICT (uc_nokta) DO UPDATE SET kullanici_id = $2, tarih = now()`, [ucNokta, o.id]);
  // Kişi başına en fazla 10 cihaz: en eskiler düşer
  await db.sorgu(`DELETE FROM bildirim_abonelikleri WHERE kullanici_id = $1 AND uc_nokta NOT IN
    (SELECT uc_nokta FROM bildirim_abonelikleri WHERE kullanici_id = $1 ORDER BY tarih DESC LIMIT 10)`, [o.id]);
}

export async function aboneliktenCik(db: Veritabani, o: Oyuncu | null, ucNokta: unknown): Promise<void> {
  if (!o || o.tip !== 'uye') return;
  await db.sorgu(`DELETE FROM bildirim_abonelikleri WHERE uc_nokta = $1 AND kullanici_id = $2`, [String(ucNokta ?? ''), o.id]);
}

/** Kullanıcının bütün cihazlarına içeriksiz bildirim gönderir (en fazla ~3 sn bekler; hata oyunu bozmaz) */
export async function bildirimGonder(db: Veritabani, kullaniciId: number): Promise<number> {
  try {
    const abonelikler = await db.sorgu<{ uc_nokta: string }>(`SELECT uc_nokta FROM bildirim_abonelikleri WHERE kullanici_id = $1`, [kullaniciId]);
    if (!abonelikler.length) return 0;
    const a = await vapidAnahtari(db);
    let giden = 0;
    await Promise.all(abonelikler.map(async ({ uc_nokta }) => {
      if (!ucNoktaGecerli(uc_nokta)) return;
      try {
        const r = await fetch(uc_nokta, {
          method: 'POST', signal: AbortSignal.timeout(3000),
          headers: { Authorization: vapidBaslik(a, uc_nokta), TTL: '600', Urgency: 'high', 'Content-Length': '0' },
        });
        if (r.status === 404 || r.status === 410) await db.sorgu(`DELETE FROM bildirim_abonelikleri WHERE uc_nokta = $1`, [uc_nokta]);
        else if (r.ok) giden++;
      } catch { /* servis yanıt vermedi */ }
    }));
    return giden;
  } catch { return 0; }
}

export interface BildirimIcerigi { baslik: string; govde: string; adres: string; etiket: string }

/** Tarayıcı uyanınca gösterilecek metin: en yeni bekleyen davet */
export async function sonBildirim(db: Veritabani, o: Oyuncu | null): Promise<BildirimIcerigi | null> {
  if (!o || o.tip !== 'uye') return null;
  const [d] = await db.sorgu<{ id: number; rumuz: string; seviye: SeviyeId }>(
    `SELECT m.id, k.rumuz, m.seviye FROM maclar m JOIN kullanicilar k ON k.id = m.davet_eden
     WHERE m.davet_edilen = $1 AND m.durum = 'bekliyor' AND m.olusturma > now() - interval '10 minutes'
     ORDER BY m.olusturma DESC LIMIT 1`, [o.id]);
  if (!d) return null;
  return { baslik: `${d.rumuz} seni maça davet etti!`, govde: `${SEVIYE_UI[d.seviye]?.ad ?? d.seviye} · Kabul etmek için dokun. Davet 10 dakika geçerli.`, adres: '/arkadas', etiket: `davet-${d.id}` };
}
