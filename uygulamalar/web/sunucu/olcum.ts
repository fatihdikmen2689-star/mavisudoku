/**
 * Çerezsiz ölçüm (KVKK dostu): yalnızca günlük sayaçlar tutulur, kişi izlenmez.
 * - Sayfa görüntülemeleri yol bazında sayılır (/bulmaca/123 → /bulmaca/[no]).
 * - Tekil ziyaretçi: IP + tarayıcı + gün + gizli tuzun tek yönlü özeti; ham IP saklanmaz, özetler 2 gün sonra silinir.
 * - Botlar sayılmaz. Oyun, kayıt ve maç sayıları zaten kendi tablolarından okunur.
 */
import { createHash } from 'node:crypto';
import type { Veritabani } from './db.ts';

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|preview|headless|lighthouse|monitor|curl|wget|python|axios|node-fetch/i;
export const OLAY_TURLERI = ['sayfa', 'pdf', 'hikaye', 'video', 'paylas-wa', 'odullu', 'bildirim-ac'] as const;
/** Ziyaretin ilk sayfasında (giriş) ayrıca tutulan sayaçlar: yalnızca günlük toplamlar, kişiye bağlanmaz */
export type GirisTuru = 'giris' | 'kaynak' | 'kaynak-giris' | 'cihaz';

const ARAMA = /(^|\.)(google|bing|yandex|duckduckgo|yahoo|ecosia|brave|qwant)\./;
const KAYNAK_ADI: [RegExp, string][] = [
  [/(^|\.)google\./, 'google'], [/(^|\.)bing\.com$/, 'bing'], [/(^|\.)yandex\./, 'yandex'], [/(^|\.)duckduckgo\.com$/, 'duckduckgo'],
  [/(^|\.)instagram\.com$/, 'instagram'], [/(^|\.)facebook\.com$|(^|\.)fb\.me$/, 'facebook'], [/(^|\.)(t\.co|twitter\.com|x\.com)$/, 'x'],
  [/(^|\.)whatsapp\.(com|net)$|^wa\.me$/, 'whatsapp'], [/(^|\.)reddit\.com$/, 'reddit'], [/(^|\.)donanimhaber\.com$/, 'donanimhaber'],
  [/(^|\.)eksisozluk\.com$/, 'eksisozluk'], [/(^|\.)youtube\.com$|^youtu\.be$/, 'youtube'], [/(^|\.)tiktok\.com$/, 'tiktok'],
  [/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/, 'yapay-zeka'],
  [/(^|\.)producthunt\.com$/, 'producthunt'],
];

/**
 * Ziyaretin kaynağı: önce bağlantıdaki etiket (?k=instagram, utm_source), yoksa yönlendiren sitenin adı.
 * Kendi sitemizden gelen ya da yönlendireni olmayan ziyaret "dogrudan" sayılır.
 */
export function kaynakBelirle(yonlendiren: unknown, etiket: unknown): string {
  const e = String(etiket ?? '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);
  if (e) return e;
  let host = '';
  try { host = new URL(String(yonlendiren ?? '')).hostname.toLowerCase(); } catch { /* boş */ }
  if (!host) return 'dogrudan';
  if (host === 'mavisudoku.com' || host.endsWith('.mavisudoku.com') || host.endsWith('.up.railway.app') || host === 'localhost') return 'dogrudan';
  if (host.startsWith('android-app')) return 'uygulama';
  for (const [d, ad] of KAYNAK_ADI) if (d.test(host)) return ad;
  if (ARAMA.test(host)) return 'arama-diger';
  return 'site:' + host.replace(/^www\./, '').slice(0, 40);
}

/** Tarayıcı kimliğinden kaba cihaz özeti: "telefon android", "masaüstü windows" … */
export function cihazOzeti(ua: string): string {
  const u = ua.toLowerCase();
  const tur = /ipad|tablet|(android(?!.*mobile))/.test(u) ? 'tablet' : /mobi|iphone|ipod|android/.test(u) ? 'telefon' : 'masaüstü';
  const is = /iphone|ipad|ipod/.test(u) ? 'ios' : /android/.test(u) ? 'android' : /windows/.test(u) ? 'windows' : /mac os|macintosh/.test(u) ? 'mac' : /cros/.test(u) ? 'chromeos' : /linux/.test(u) ? 'linux' : 'diğer';
  return `${tur} ${is}`;
}

/** Bir ziyaretin giriş sayfasını, kaynağını ve cihazını günlük sayaçlara ekler */
export async function girisKaydet(db: Veritabani, yol: string, kaynak: string, ua: string): Promise<void> {
  try {
    if (BOT.test(ua)) return;
    const gun = bugunIst(), y = yolSadelestir(yol);
    const ekle = (tur: GirisTuru, deger: string) => db.sorgu(`INSERT INTO olaylar (gun, tur, yol, sayi) VALUES ($1, $2, $3, 1)
      ON CONFLICT (gun, tur, yol) DO UPDATE SET sayi = olaylar.sayi + 1`, [gun, tur, deger]);
    await ekle('giris', y);
    await ekle('kaynak', kaynak);
    await ekle('kaynak-giris', `${kaynak} ${y}`);
    await ekle('cihaz', cihazOzeti(ua));
  } catch { /* ölçüm sayfayı bozmaz */ }
}
export type OlayTuru = (typeof OLAY_TURLERI)[number];

const bugunIst = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());

/** /bulmaca/123 → /bulmaca/[no], sorgu ve parça atılır, uzunluk sınırlı */
export function yolSadelestir(yol: unknown): string {
  let y = String(yol ?? '/').split(/[?#]/)[0].slice(0, 80);
  if (!y.startsWith('/')) y = '/' + y;
  return y.replace(/\/\d+(?=\/|$)/g, '/[no]').replace(/\/$/, '') || '/';
}

export async function olayKaydet(db: Veritabani, tur: OlayTuru, yol = '', ziyaretci?: { ip: string; ua: string }): Promise<void> {
  try {
    if (ziyaretci && BOT.test(ziyaretci.ua)) return;
    const gun = bugunIst();
    await db.sorgu(`INSERT INTO olaylar (gun, tur, yol, sayi) VALUES ($1, $2, $3, 1)
      ON CONFLICT (gun, tur, yol) DO UPDATE SET sayi = olaylar.sayi + 1`, [gun, tur, tur === 'sayfa' ? yolSadelestir(yol) : '']);
    if (ziyaretci && tur === 'sayfa') {
      const tuz = process.env.OLCUM_TUZU ?? process.env.DATABASE_URL ?? 'mavisudoku';
      const iz = createHash('sha256').update(`${gun}|${ziyaretci.ip}|${ziyaretci.ua}|${tuz}`).digest('base64url').slice(0, 22);
      await db.sorgu(`INSERT INTO gunluk_ziyaretci (gun, iz) VALUES ($1, $2) ON CONFLICT DO NOTHING`, [gun, iz]);
      if (Math.random() < 0.02) await db.sorgu(`DELETE FROM gunluk_ziyaretci WHERE gun < $1::date - 2`, [gun]);
    }
  } catch { /* ölçüm hiçbir zaman sayfayı bozmaz */ }
}

export interface GunOzeti { gun: string; ziyaretci: number; sayfa: number; oyunBasla: number; oyunBitir: number; kayit: number; mac: number; pdf: number; paylasim: number }

/** Son günlerin özeti (yönetim paneli) */
export async function ozetGetir(db: Veritabani, gunSayisi = 14): Promise<{ gunler: GunOzeti[]; sayfalar: { yol: string; sayi: number }[] }> {
  const gunler = await db.sorgu<GunOzeti>(
    `WITH g AS (SELECT (now() AT TIME ZONE 'Europe/Istanbul')::date - i AS gun FROM generate_series(0, $1::int - 1) i)
     SELECT to_char(g.gun, 'YYYY-MM-DD') AS gun,
       (SELECT count(*) FROM gunluk_ziyaretci z WHERE z.gun = g.gun)::int
         + coalesce((SELECT sayi FROM olaylar o WHERE o.gun = g.gun AND o.tur = 'tekil' LIMIT 1), 0) AS ziyaretci,
       coalesce((SELECT sum(sayi) FROM olaylar o WHERE o.gun = g.gun AND o.tur = 'sayfa'), 0)::int AS sayfa,
       (SELECT count(*) FROM oyunlar WHERE (baslangic AT TIME ZONE 'Europe/Istanbul')::date = g.gun)::int AS "oyunBasla",
       (SELECT count(*) FROM oyunlar WHERE bitis IS NOT NULL AND (bitis AT TIME ZONE 'Europe/Istanbul')::date = g.gun)::int AS "oyunBitir",
       (SELECT count(*) FROM kullanicilar WHERE (olusturma AT TIME ZONE 'Europe/Istanbul')::date = g.gun)::int AS kayit,
       (SELECT count(*) FROM maclar WHERE durum = 'basladi' AND (yanit AT TIME ZONE 'Europe/Istanbul')::date = g.gun)::int AS mac,
       coalesce((SELECT sum(sayi) FROM olaylar o WHERE o.gun = g.gun AND o.tur = 'pdf'), 0)::int AS pdf,
       coalesce((SELECT sum(sayi) FROM olaylar o WHERE o.gun = g.gun AND o.tur IN ('hikaye', 'video', 'paylas-wa')), 0)::int AS paylasim
     FROM g ORDER BY g.gun DESC`, [gunSayisi]);
  const sayfalar = await db.sorgu<{ yol: string; sayi: number }>(
    `SELECT yol, sum(sayi)::int AS sayi FROM olaylar WHERE tur = 'sayfa' AND gun > (now() AT TIME ZONE 'Europe/Istanbul')::date - $1::int
     GROUP BY yol ORDER BY 2 DESC LIMIT 15`, [gunSayisi]);
  return { gunler, sayfalar };
}

/** YONETICILER ortam değişkeninde (virgülle ayrılmış rumuzlar) adı geçen üye mi */
export function yoneticiMi(rumuz: string | undefined): boolean {
  if (!rumuz) return false;
  return (process.env.YONETICILER ?? '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean).includes(rumuz.toLowerCase());
}
