import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { randomBytes } from 'node:crypto';
import { googleAyarli, siteKoku, yetkiAdresi, DURUM_CEREZ, GIRIS_DIL_CEREZ } from '../../../sunucu/google.ts';
import { acikDilMi } from '../../../lib/dil/ayar.ts';
import { yerelAdres } from '../../../lib/dil/yollar.ts';

/** "Google ile gir": tek kullanımlık durum jetonu çereze yazılır, Google'a yönlendirilir */
export async function GET(istek: Request) {
  if (!googleAyarli()) { const d = new URL(istek.url).searchParams.get('dil'); redirect(acikDilMi(d) ? yerelAdres(d, '/giris?google=kapali') : '/giris?google=kapali'); }
  // Çerez dönüş adresiyle aynı alan adında olmalı (www / www'suz farkı girişi bozar)
  const kok = siteKoku(istek);
  const gelen = istek.headers.get('x-forwarded-host') ?? istek.headers.get('host');
  const dil = new URL(istek.url).searchParams.get('dil');
  if (gelen && new URL(kok).host !== gelen) redirect(`${kok}/api/google${acikDilMi(dil) ? `?dil=${dil}` : ''}`);
  const durum = randomBytes(24).toString('base64url');
  (await cookies()).set(DURUM_CEREZ, durum, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 600 });
  // Girişten sonra kullanıcı hangi dildeyse o dile döner
  if (acikDilMi(dil)) (await cookies()).set(GIRIS_DIL_CEREZ, dil, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 600 });
  redirect(yetkiAdresi(kok, durum));
}
