/**
 * Google ile giriş (OAuth 2.0 yetkilendirme kodu akışı). id_token doğrudan Google'ın jeton ucundan, TLS ve istemci sırrıyla
 * alındığı için imzası ayrıca doğrulanmaz; kime ve kimin verdiği, süresi denetlenir. Yalnızca Google kimlik numarası (sub) saklanır.
 * Dönüş adresi eski siteyle aynı: /api/google/donus (Google Cloud'daki ayar değişmeden çalışır).
 */
export const DURUM_CEREZ = 'ms_g_durum';
export const googleAyarli = () => !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export function siteKoku(istek: Request): string {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  const h = istek.headers;
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? new URL(istek.url).host;
  const proto = h.get('x-forwarded-proto') ?? new URL(istek.url).protocol.replace(':', '');
  return `${proto}://${host}`;
}

export const donusAdresi = (kok: string) => `${kok}/api/google/donus`;

export function yetkiAdresi(kok: string, durum: string): string {
  return 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
    client_id: (process.env.GOOGLE_CLIENT_ID ?? '').trim().replace(/^"|"$/g, ''), redirect_uri: donusAdresi(kok), response_type: 'code', scope: 'openid', state: durum, prompt: 'select_account',
  });
}

export async function googleSub(kod: string, kok: string): Promise<string> {
  const istemci = (process.env.GOOGLE_CLIENT_ID ?? '').trim().replace(/^"|"$/g, '');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ code: kod, client_id: istemci, client_secret: (process.env.GOOGLE_CLIENT_SECRET ?? '').trim().replace(/^"|"$/g, ''), redirect_uri: donusAdresi(kok), grant_type: 'authorization_code' }),
  });
  if (!r.ok) throw new Error(`jeton ${r.status} ${(await r.text()).slice(0, 200)}`);
  const { id_token } = await r.json() as { id_token?: string };
  const v = JSON.parse(Buffer.from(String(id_token).split('.')[1] ?? '', 'base64url').toString('utf8')) as Record<string, unknown>;
  if (v.iss !== 'https://accounts.google.com' && v.iss !== 'accounts.google.com') throw new Error('iss');
  if (v.aud !== istemci) throw new Error('aud');
  if (typeof v.exp !== 'number' || v.exp * 1000 < Date.now() - 60_000) throw new Error('exp');
  if (typeof v.sub !== 'string' || !v.sub) throw new Error('sub');
  return v.sub;
}
