import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { yolDili, yalinYol, VARSAYILAN_DIL } from './lib/dil.ts';

/**
 * Tek adres: SITE_URL gerçek alan adıysa, geçici Railway adresinden (…up.railway.app) ve www'den gelen
 * sayfa isteklerini kalıcı olarak asıl adrese yönlendirir. Google aynı siteyi iki adreste görmez.
 * API istekleri ve GET dışı istekler yönlendirilmez (form gönderimi, mobil uygulama bozulmasın);
 * Railway'in sağlık kontrolü (healthcheck.railway.app) de bu kurala girmez.
 */
export function proxy(istek: NextRequest) {
  const yonlendirme = tekAdres(istek);
  if (yonlendirme) return yonlendirme;
  // Dil öneki (/de/…, /en/…): yalnızca etkin diller. Sayfa öneksiz yoldan üretilir, dil x-ms-dil başlığıyla iletilir.
  const yol = istek.nextUrl.pathname;
  const dil = yolDili(yol);
  if (dil === VARSAYILAN_DIL) return NextResponse.next();
  const basliklar = new Headers(istek.headers);
  basliklar.set('x-ms-dil', dil);
  const hedef = istek.nextUrl.clone();
  hedef.pathname = yalinYol(yol);
  return NextResponse.rewrite(hedef, { request: { headers: basliklar } });
}

/** www ve geçici Railway adresinden asıl alan adına kalıcı yönlendirme (yoksa null) */
function tekAdres(istek: NextRequest): NextResponse | null {
  const site = process.env.SITE_URL;
  if (!site || (istek.method !== 'GET' && istek.method !== 'HEAD')) return null;
  let asil: URL;
  try { asil = new URL(site); } catch { return null; }
  const host = (istek.headers.get('x-forwarded-host') ?? istek.headers.get('host') ?? '').split(':')[0].toLowerCase();
  if (!host || host === asil.hostname) return null;
  const ikincil = host.endsWith('.up.railway.app') || host === `www.${asil.hostname}`;
  if (!ikincil || asil.hostname.endsWith('.up.railway.app')) return null;
  const hedef = new URL(istek.nextUrl.pathname + istek.nextUrl.search, asil.origin);
  return NextResponse.redirect(hedef, 308);
}

export const config = {
  // Sayfalar: API, Next iç dosyaları ve dosya uzantılı statik varlıklar hariç
  matcher: ['/((?!api/|_next/|.*\\.[a-zA-Z0-9]+$).*)'],
};
