import { NextResponse, type NextRequest } from 'next/server';
import { acikDilMi } from './lib/dil/ayar.ts';
import { ortakMi, sayfaBul, yolu } from './lib/dil/yollar.ts';

/**
 * Yabancı dil adresleri (/en/…, /de/…). Türkçesiyle aynı sayfalar (ana sayfa, oyunlar, arkadaşla oyna,
 * kazık, sıralama …) Türkçe rotadan çizilir; dil x-dil başlığıyla iletilir. Diğerleri (kurallar, yazılar,
 * yasal) app/(dunya)/[dil] altında kalır. Türkçe adreslerde dışarıdan gelen x-dil başlığı silinir.
 */
export function proxy(istek: NextRequest) {
  const yol = istek.nextUrl.pathname;
  const basliklar = new Headers(istek.headers);
  basliklar.delete('x-dil');
  const m = yol.match(/^\/([a-z]{2})(?:\/(.*))?$/);
  if (!m || !acikDilMi(m[1])) return NextResponse.next({ request: { headers: basliklar } });
  const dil = m[1];
  basliklar.set('x-dil', dil);
  let parcalar: string[];
  try { parcalar = (m[2] ?? '').split('/').filter(Boolean).map((p) => decodeURIComponent(p)); } catch { parcalar = []; }
  const s = sayfaBul(dil, parcalar);
  if (s && ortakMi(s)) {
    const hedef = istek.nextUrl.clone();
    hedef.pathname = yolu('tr', s) ?? '/';
    return NextResponse.rewrite(hedef, { request: { headers: basliklar } });
  }
  return NextResponse.next({ request: { headers: basliklar } });
}

export const config = {
  // Sayfalar: API, Next iç dosyaları ve dosya uzantılı statik varlıklar hariç
  matcher: ['/((?!api/|_next/|.*\\.[a-zA-Z0-9]+$).*)'],
};
