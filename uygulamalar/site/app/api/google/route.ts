import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { randomBytes } from 'node:crypto';
import { googleAyarli, siteKoku, yetkiAdresi, DURUM_CEREZ } from '../../../sunucu/google.ts';

/** "Google ile gir": tek kullanımlık durum jetonu çereze yazılır, Google'a yönlendirilir */
export async function GET(istek: Request) {
  if (!googleAyarli()) redirect('/giris?google=kapali');
  // Çerez dönüş adresiyle aynı alan adında olmalı (www / www'suz farkı girişi bozar)
  const kok = siteKoku(istek);
  const gelen = istek.headers.get('x-forwarded-host') ?? istek.headers.get('host');
  if (gelen && new URL(kok).host !== gelen) redirect(`${kok}/api/google`);
  const durum = randomBytes(24).toString('base64url');
  (await cookies()).set(DURUM_CEREZ, durum, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 600 });
  redirect(yetkiAdresi(kok, durum));
}
