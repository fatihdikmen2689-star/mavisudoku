import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { DURUM_CEREZ, googleKimlik, siteKoku } from '../../../../sunucu/google.ts';
import { googleIleGir } from '../../../../sunucu/oyuncu.ts';

export async function GET(istek: Request) {
  const p = new URL(istek.url).searchParams;
  const c = await cookies();
  const durum = c.get(DURUM_CEREZ)?.value;
  c.set(DURUM_CEREZ, '', { path: '/', maxAge: 0 });
  if (p.get('error')) { console.warn('[google] iptal', p.get('error')); redirect('/giris?google=iptal'); }
  if (!durum || durum !== p.get('state') || !p.get('code')) { console.warn('[google] durum', durum ? 'uyusmuyor' : 'cerez-yok', istek.headers.get('x-forwarded-host') ?? istek.headers.get('host')); redirect('/giris?google=genel'); }
  let tamam = false;
  try {
    const { sub, ad } = await googleKimlik(p.get('code')!, siteKoku(istek));
    await googleIleGir(sub, ad);
    tamam = true;
  } catch (e) { console.warn('[google] hata', e instanceof Error ? e.message : e); }
  redirect(tamam ? '/profil' : '/giris?google=genel');
}
