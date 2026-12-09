/**
 * Google ile giriş (OAuth 2.0 / OpenID Connect, yetkilendirme kodu akışı).
 * - Kimlik bilgisi (id_token) doğrudan Google'ın jeton ucundan, TLS üzerinden ve istemci sırrıyla alınır;
 *   bu yüzden imzası ayrıca doğrulanmaz, ama kime verildiği, kimin verdiği ve süresi denetlenir.
 * - Google kimliği (sub) kayıtlı bir hesaba bağlıysa ya da Google'ın doğruladığı e-posta bir hesapta varsa
 *   doğrudan o hesaba girilir. Yoksa kişi tek sayfalık "son adım"a yönlenir (doğum yılı ve onaylar yasal olarak gerekli).
 */
import { randomInt, createPublicKey, verify, type JsonWebKey as AnahtarJwk } from 'node:crypto';
import type { Veritabani } from './db.ts';
import type { Oyuncu, KayitGirdisi } from './kimlik.ts';
import { ozet, jetonUret, rumuzSorunu, uyeEkle, KimlikHatasi, AD_DESENI } from './kimlik.ts';

const YETKI_UCU = 'https://accounts.google.com/o/oauth2/v2/auth';
const JETON_UCU = 'https://oauth2.googleapis.com/token';
export const BEKLEYEN_DAKIKA = 30;
export const GOOGLE_DURUM_CEREZ = 'ms_google_durum';
export const GOOGLE_KAYIT_CEREZ = 'ms_google_kayit';
export const GOOGLE_NONCE_CEREZ = 'ms_google_nonce';

/** Giriş sayfasında gösterilen hata kodları (adres çubuğundan serbest metin gösterilmez) */
export const GOOGLE_HATALARI: Record<string, string> = {
  iptal: 'Google ile giriş iptal edildi.',
  sure: 'Google ile girişin süresi doldu, tekrar dene.',
  dogrulanmamis: 'Google hesabının e-posta adresi doğrulanmamış. Şifreyle kayıt olabilirsin.',
  askida: 'Bu hesap askıya alındı. Bilgi için İletişim sayfasından bize yazabilirsin.',
  bagli: 'Bu e-posta başka bir Google hesabına bağlı.',
  kapali: 'Google ile giriş şu an kapalı.',
  genel: 'Google ile giriş tamamlanamadı. Tekrar dene.',
};

export const googleAyarli = () => !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

/** Sitenin kök adresi: SITE_URL varsa o (Google'a kayıtlı dönüş adresiyle birebir aynı olmalı), yoksa isteğin adresi */
export function siteKoku(istek: Request): string {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  const h = istek.headers;
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? new URL(istek.url).host;
  const proto = h.get('x-forwarded-proto') ?? new URL(istek.url).protocol.replace(':', '');
  return `${proto}://${host}`;
}

export const donusAdresi = (kok: string) => `${kok}/api/google/donus`;

export function yetkiAdresi(kok: string, durum: string): string {
  const p = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID ?? '',
    redirect_uri: donusAdresi(kok),
    response_type: 'code',
    scope: 'openid email profile',
    state: durum,
    prompt: 'select_account',
  });
  return `${YETKI_UCU}?${p}`;
}

export interface GoogleKimligi { sub: string; eposta: string; ad: string; soyad: string }

/** id_token'ın içeriğini okur ve denetler (imza: bkz. dosya başı) */
export function kimlikOku(idToken: string, istemciId: string, simdi = Date.now()): GoogleKimligi {
  const parca = idToken.split('.')[1];
  if (!parca) throw new KimlikHatasi('Google yanıtı okunamadı.');
  const v = JSON.parse(Buffer.from(parca, 'base64url').toString('utf8')) as Record<string, unknown>;
  if (v.iss !== 'https://accounts.google.com' && v.iss !== 'accounts.google.com') throw new KimlikHatasi('Google yanıtı geçersiz.');
  if (v.aud !== istemciId) throw new KimlikHatasi('Google yanıtı bu site için değil.');
  if (typeof v.exp !== 'number' || v.exp * 1000 < simdi - 60_000) throw new KimlikHatasi(GOOGLE_HATALARI.sure);
  if (typeof v.sub !== 'string' || !v.sub) throw new KimlikHatasi('Google yanıtı eksik.');
  const eposta = String(v.email ?? '').trim().toLowerCase();
  if (!eposta || v.email_verified !== true) throw new KimlikHatasi(GOOGLE_HATALARI.dogrulanmamis);
  const temiz = (s: unknown) => { const t = String(s ?? '').trim().replace(/\s+/g, ' ').slice(0, 40); return AD_DESENI.test(t) ? t : ''; };
  return { sub: v.sub, eposta, ad: temiz(v.given_name), soyad: temiz(v.family_name) };
}

/** Yetkilendirme kodunu Google'da kimlik bilgisine çevirir */
export async function kodDegistir(kod: string, kok: string): Promise<GoogleKimligi> {
  const istemciId = process.env.GOOGLE_CLIENT_ID ?? '';
  const r = await fetch(JETON_UCU, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code: kod, client_id: istemciId, client_secret: process.env.GOOGLE_CLIENT_SECRET ?? '',
      redirect_uri: donusAdresi(kok), grant_type: 'authorization_code',
    }),
  });
  const v = (await r.json().catch(() => ({}))) as { id_token?: string; error?: string; error_description?: string };
  if (!r.ok || !v.id_token) {
    // Google'ın hata kodu (ör. invalid_grant: kod zaten kullanılmış ya da süresi dolmuş) kayda düşer; kişisel veri yok
    sonJetonHatasi = `${r.status} ${v.error ?? '?'}${v.error_description ? `: ${v.error_description}` : ''}`.slice(0, 200);
    console.warn('[google] jeton alınamadı', sonJetonHatasi);
    throw new KimlikHatasi('Google ile giriş tamamlanamadı. Tekrar dene.');
  }
  return kimlikOku(v.id_token, istemciId);
}
/** Son jeton hatası (dönüş ucu bunu hata kaydına yazar) */
export let sonJetonHatasi = '';

/**
 * Aynı dönüş adresinin iki kez yüklenmesine dayanıklılık: bazı tarayıcılar (ön yükleme, uygulama içi tarayıcılar,
 * GBox gibi kapsayıcılar) Google'dan dönüş adresini iki kez ister. İlk istek kodu kullanır; yanıtı tarayıcıya
 * ulaşmazsa ikinci istekte Google "invalid_grant" der. Başarılı sonucu durum jetonuna bağlı olarak 2 dakika tutarız;
 * ikinci istek aynı durum çerezini taşıdığı için (aynı tarayıcı) aynı kimlikle devam eder.
 */
const yakinSonuclar = new Map<string, { kimlik: GoogleKimligi; bitis: number }>();
export async function kodDegistirTekrarli(kod: string, kok: string, durum: string): Promise<GoogleKimligi> {
  const anahtar = ozet(`${durum}|${kod}`);
  const simdi = Date.now();
  for (const [k, v] of yakinSonuclar) if (v.bitis < simdi) yakinSonuclar.delete(k);
  const onceki = yakinSonuclar.get(anahtar);
  if (onceki) return onceki.kimlik;
  const kimlik = await kodDegistir(kod, kok);
  yakinSonuclar.set(anahtar, { kimlik, bitis: simdi + 120_000 });
  return kimlik;
}

/** Google'ın imza anahtarları (önbellekli; süre Google'ın Cache-Control başlığından) */
let anahtarlar: { bitis: number; jwk: Record<string, AnahtarJwk> } | null = null;
async function googleAnahtari(kid: string): Promise<AnahtarJwk | null> {
  if (!anahtarlar || anahtarlar.bitis < Date.now() || !anahtarlar.jwk[kid]) {
    const r = await fetch('https://www.googleapis.com/oauth2/v3/certs');
    if (!r.ok) throw new KimlikHatasi(GOOGLE_HATALARI.genel);
    const v = (await r.json()) as { keys: (AnahtarJwk & { kid: string })[] };
    const yas = Number(/max-age=(\d+)/.exec(r.headers.get('cache-control') ?? '')?.[1] ?? 3600);
    anahtarlar = { bitis: Date.now() + Math.min(yas, 86400) * 1000, jwk: Object.fromEntries(v.keys.map((k) => [k.kid, k])) };
  }
  return anahtarlar.jwk[kid] ?? null;
}

/**
 * Tek dokunuşla giriş (One Tap): id_token tarayıcıdan geldiği için imzası Google'ın anahtarıyla doğrulanır,
 * nonce sunucunun verdiği tek kullanımlık değerle eşleşmeli (başka yerden çalınan jeton kullanılamaz).
 */
export async function tekDokunusDogrula(idToken: string, beklenenNonce: string, simdi = Date.now(), anahtarBul = googleAnahtari): Promise<GoogleKimligi> {
  const [b64Ust, b64Govde, b64Imza] = String(idToken).split('.');
  if (!b64Ust || !b64Govde || !b64Imza) throw new KimlikHatasi(GOOGLE_HATALARI.genel);
  let ust: { alg?: string; kid?: string };
  try { ust = JSON.parse(Buffer.from(b64Ust, 'base64url').toString('utf8')); } catch { throw new KimlikHatasi(GOOGLE_HATALARI.genel); }
  if (ust.alg !== 'RS256' || !ust.kid) throw new KimlikHatasi(GOOGLE_HATALARI.genel);
  const jwk = await anahtarBul(ust.kid);
  if (!jwk) throw new KimlikHatasi(GOOGLE_HATALARI.genel);
  const dogru = verify('RSA-SHA256', Buffer.from(`${b64Ust}.${b64Govde}`), createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(b64Imza, 'base64url'));
  if (!dogru) throw new KimlikHatasi(GOOGLE_HATALARI.genel);
  const govde = JSON.parse(Buffer.from(b64Govde, 'base64url').toString('utf8')) as { nonce?: string };
  if (!beklenenNonce || govde.nonce !== beklenenNonce) throw new KimlikHatasi(GOOGLE_HATALARI.sure);
  return kimlikOku(idToken, process.env.GOOGLE_CLIENT_ID ?? '', simdi);
}

export type GoogleSonucu = { tip: 'uye'; oyuncu: Oyuncu } | { tip: 'yeni'; jeton: string };

/** Google kimliğiyle hesabı bulur (gerekirse bağlar) ya da kaydı tamamlanacak kişiyi bekletir */
export async function googleIleGiris(db: Veritabani, k: GoogleKimligi): Promise<GoogleSonucu> {
  type Satir = { id: number; rumuz: string; ad: string; soyad: string; askida: Date | null; google_id: string | null };
  let r = await db.sorgu<Satir>(`SELECT id, rumuz, ad, soyad, askida, google_id FROM kullanicilar WHERE google_id = $1`, [k.sub]);
  if (!r.length) {
    // Aynı e-postayla şifreli hesap varsa: Google adresin sahibini doğruladı, hesaba bağla
    r = await db.sorgu<Satir>(`SELECT id, rumuz, ad, soyad, askida, google_id FROM kullanicilar WHERE eposta = $1`, [k.eposta]);
    if (r.length && r[0].google_id && r[0].google_id !== k.sub) throw new KimlikHatasi(GOOGLE_HATALARI.bagli);
    if (r.length && !r[0].google_id) await db.sorgu(`UPDATE kullanicilar SET google_id = $2 WHERE id = $1`, [r[0].id, k.sub]);
  }
  if (r.length) {
    if (r[0].askida) throw new KimlikHatasi(GOOGLE_HATALARI.askida);
    return { tip: 'uye', oyuncu: { tip: 'uye', id: r[0].id, rumuz: r[0].rumuz, ad: r[0].ad, soyad: r[0].soyad } };
  }
  const jeton = jetonUret();
  await db.sorgu(`DELETE FROM google_bekleyen WHERE google_id = $1 OR bitis < now()`, [k.sub]);
  await db.sorgu(
    `INSERT INTO google_bekleyen (token_ozet, google_id, eposta, ad, soyad, bitis) VALUES ($1, $2, $3, $4, $5, now() + interval '${BEKLEYEN_DAKIKA} minutes')`,
    [ozet(jeton), k.sub, k.eposta, k.ad, k.soyad]);
  return { tip: 'yeni', jeton };
}

export interface Bekleyen { googleId: string; eposta: string; ad: string; soyad: string }

export async function bekleyenBul(db: Veritabani, jeton: string | undefined): Promise<Bekleyen | null> {
  if (!jeton) return null;
  const r = await db.sorgu<{ google_id: string; eposta: string; ad: string; soyad: string }>(
    `SELECT google_id, eposta, ad, soyad FROM google_bekleyen WHERE token_ozet = $1 AND bitis > now()`, [ozet(jeton)]);
  return r.length ? { googleId: r[0].google_id, eposta: r[0].eposta, ad: r[0].ad, soyad: r[0].soyad } : null;
}

const TR: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };

/** Addan (yoksa e-postadan) türetilmiş, kullanılabilir bir rumuz önerisi: "fatih.d482" gibi */
export async function rumuzOner(db: Veritabani, ad: string, soyad: string, eposta: string): Promise<string> {
  const sade = (s: string) => s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, (h) => TR[h]).normalize('NFKD').replace(/[^a-z0-9]/g, '');
  const ilk = sade(ad.split(' ')[0] ?? '');
  let kok = ilk.length >= 3 ? ilk.slice(0, 12) + (soyad ? '.' + sade(soyad).slice(0, 1) : '') : sade(eposta.split('@')[0]).slice(0, 12);
  if (kok.replace('.', '').length < 3 || kok.startsWith('misafir')) kok = 'sudokucu';
  for (let deneme = 0; deneme < 25; deneme++) {
    const aday = kok + randomInt(10, deneme < 15 ? 1000 : 100000);
    if (rumuzSorunu(aday)) { kok = 'sudokucu'; continue; }
    const r = await db.sorgu(`SELECT 1 FROM kullanicilar WHERE rumuz = $1`, [aday]);
    if (!r.length) return aday;
  }
  return '';
}

/** Son adım: bekleyen Google kaydını hesaba çevirir */
export async function googleKayitTamamla(db: Veritabani, jeton: string | undefined, g: Omit<KayitGirdisi, 'sifre' | 'eposta'>): Promise<Oyuncu> {
  const b = await bekleyenBul(db, jeton);
  if (!b) throw new KimlikHatasi('Google ile kaydın süresi doldu. "Google ile devam et"e yeniden bas.');
  const varMi = await db.sorgu(`SELECT 1 FROM kullanicilar WHERE google_id = $1`, [b.googleId]);
  if (varMi.length) throw new KimlikHatasi('Bu Google hesabıyla zaten bir hesap açılmış. Giriş yapmayı dene.');
  const uye = await uyeEkle(db, { ...g, eposta: b.eposta }, { googleId: b.googleId });
  await db.sorgu(`DELETE FROM google_bekleyen WHERE token_ozet = $1`, [ozet(jeton!)]);
  return uye;
}
