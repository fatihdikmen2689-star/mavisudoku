import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { jetonUret } from '../../../sunucu/kimlik.ts';
import { googleAyarli, siteKoku, yetkiAdresi, GOOGLE_DURUM_CEREZ } from '../../../sunucu/google.ts';

/** "Google ile devam et": tek kullanımlık durum jetonunu çereze yazar ve Google'a yönlendirir */
export async function GET(istek: Request) {
  if (!googleAyarli()) redirect('/giris');
  const durum = jetonUret();
  (await cookies()).set(GOOGLE_DURUM_CEREZ, durum, {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/api/google', maxAge: 600,
  });
  redirect(yetkiAdresi(siteKoku(istek), durum));
}
