import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { randomBytes } from 'node:crypto';
import { googleAyarli, siteKoku, yetkiAdresi, DURUM_CEREZ } from '../../../sunucu/google.ts';

/** "Google ile gir": tek kullanımlık durum jetonu çereze yazılır, Google'a yönlendirilir */
export async function GET(istek: Request) {
  if (!googleAyarli()) redirect('/profil?google=kapali');
  const durum = randomBytes(24).toString('base64url');
  (await cookies()).set(DURUM_CEREZ, durum, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/api/google', maxAge: 600 });
  redirect(yetkiAdresi(siteKoku(istek), durum));
}
