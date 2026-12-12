import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { DURUM_CEREZ, googleSub, siteKoku } from '../../../../sunucu/google.ts';
import { googleIleGir } from '../../../../sunucu/oyuncu.ts';

export async function GET(istek: Request) {
  const p = new URL(istek.url).searchParams;
  const c = await cookies();
  const durum = c.get(DURUM_CEREZ)?.value;
  c.delete(DURUM_CEREZ);
  if (p.get('error')) redirect('/profil?google=iptal');
  if (!durum || durum !== p.get('state') || !p.get('code')) redirect('/profil?google=genel');
  let tamam = false;
  try {
    await googleIleGir(await googleSub(p.get('code')!, siteKoku(istek)));
    tamam = true;
  } catch { /* aşağıda */ }
  redirect(tamam ? '/profil' : '/profil?google=genel');
}
