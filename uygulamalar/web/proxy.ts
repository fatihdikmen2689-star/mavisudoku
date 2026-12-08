import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Tek adres: SITE_URL gerçek alan adıysa, geçici Railway adresinden (…up.railway.app) ve www'den gelen
 * sayfa isteklerini kalıcı olarak asıl adrese yönlendirir. Google aynı siteyi iki adreste görmez.
 * API istekleri ve GET dışı istekler yönlendirilmez (form gönderimi, mobil uygulama bozulmasın);
 * Railway'in sağlık kontrolü (healthcheck.railway.app) de bu kurala girmez.
 */
export function proxy(istek: NextRequest) {
  const site = process.env.SITE_URL;
  if (!site || (istek.method !== 'GET' && istek.method !== 'HEAD')) return NextResponse.next();
  let asil: URL;
  try { asil = new URL(site); } catch { return NextResponse.next(); }
  const host = (istek.headers.get('x-forwarded-host') ?? istek.headers.get('host') ?? '').split(':')[0].toLowerCase();
  if (!host || host === asil.hostname) return NextResponse.next();
  const ikincil = host.endsWith('.up.railway.app') || host === `www.${asil.hostname}`;
  if (!ikincil || asil.hostname.endsWith('.up.railway.app')) return NextResponse.next();
  const hedef = new URL(istek.nextUrl.pathname + istek.nextUrl.search, asil.origin);
  return NextResponse.redirect(hedef, 308);
}

export const config = {
  // Sayfalar: API, Next iç dosyaları ve dosya uzantılı statik varlıklar hariç
  matcher: ['/((?!api/|_next/|.*\\.[a-zA-Z0-9]+$).*)'],
};
