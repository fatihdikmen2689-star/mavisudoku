import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { DURUM_CEREZ, GIRIS_DIL_CEREZ, googleKimlik, siteKoku } from '../../../../sunucu/google.ts';
import { acikDilMi } from '../../../../lib/dil/ayar.ts';
import { yerelAdres } from '../../../../lib/dil/yollar.ts';
import { googleIleGir } from '../../../../sunucu/oyuncu.ts';

export async function GET(istek: Request) {
  const p = new URL(istek.url).searchParams;
  const c = await cookies();
  const durum = c.get(DURUM_CEREZ)?.value;
  c.set(DURUM_CEREZ, '', { path: '/', maxAge: 0 });
  // Girişe başlanan dil (Türkçe ise çerez yok)
  const d = c.get(GIRIS_DIL_CEREZ)?.value;
  if (d) c.set(GIRIS_DIL_CEREZ, '', { path: '/', maxAge: 0 });
  const yerel = (h: string) => (acikDilMi(d) ? yerelAdres(d, h) : h);
  if (p.get('error')) { console.warn('[google] iptal', p.get('error')); redirect(yerel('/giris?google=iptal')); }
  if (!durum || durum !== p.get('state') || !p.get('code')) { console.warn('[google] durum', durum ? 'uyusmuyor' : 'cerez-yok', istek.headers.get('x-forwarded-host') ?? istek.headers.get('host')); redirect(yerel('/giris?google=genel')); }
  let hedef = '/giris?google=genel';
  try {
    const { sub, ad } = await googleKimlik(p.get('code')!, siteKoku(istek));
    const o = await googleIleGir(sub, ad);
    hedef = '/profil';
    // Misafir rumuzdan gelen oyunlar profilde bir kez bildirilir
    if (o.tasinan) hedef += '?' + new URLSearchParams({ tasindi: String(o.tasinan.oyun), puan: String(o.tasinan.puan), eski: o.tasinan.rumuz });
  } catch (e) { console.warn('[google] hata', e instanceof Error ? e.message : e); }
  redirect(yerel(hedef));
}
