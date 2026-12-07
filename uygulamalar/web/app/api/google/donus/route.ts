import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { timingSafeEqual } from 'node:crypto';
import { veritabani } from '../../../../sunucu/db.ts';
import { oturumAc, misafirAktar, KimlikHatasi, OTURUM_GUN } from '../../../../sunucu/kimlik.ts';
import { siteKoku, kodDegistir, googleIleGiris, googleAyarli, BEKLEYEN_DAKIKA, GOOGLE_HATALARI, GOOGLE_DURUM_CEREZ, GOOGLE_KAYIT_CEREZ } from '../../../../sunucu/google.ts';
import { mevcutOyuncu, cerezAyari, OTURUM_CEREZ, MISAFIR_CEREZ } from '../../../../sunucu/istek.ts';

const ayni = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Google'dan dönüş: hesaba girer ya da "son adım" sayfasına yönlendirir */
export async function GET(istek: Request) {
  const url = new URL(istek.url);
  const c = await cookies();
  const beklenen = c.get(GOOGLE_DURUM_CEREZ)?.value ?? '';
  c.delete({ name: GOOGLE_DURUM_CEREZ, path: '/api/google' });
  let hedef: string;
  try {
    if (!googleAyarli()) throw new KimlikHatasi(GOOGLE_HATALARI.kapali);
    if (url.searchParams.get('error')) throw new KimlikHatasi(GOOGLE_HATALARI.iptal);
    const durum = url.searchParams.get('state') ?? '';
    const kod = url.searchParams.get('code') ?? '';
    if (!beklenen || !ayni(durum, beklenen) || !kod) throw new KimlikHatasi(GOOGLE_HATALARI.sure);
    const db = await veritabani();
    const sonuc = await googleIleGiris(db, await kodDegistir(kod, siteKoku(istek)));
    if (sonuc.tip === 'yeni') {
      c.set(GOOGLE_KAYIT_CEREZ, sonuc.jeton, { ...cerezAyari(1), maxAge: BEKLEYEN_DAKIKA * 60 });
      hedef = '/kayit/google';
    } else {
      const onceki = await mevcutOyuncu();
      if (onceki?.tip === 'misafir') {
        await misafirAktar(db, onceki.id, sonuc.oyuncu.id);
        c.delete(MISAFIR_CEREZ);
      }
      c.set(OTURUM_CEREZ, await oturumAc(db, sonuc.oyuncu.id), cerezAyari(OTURUM_GUN));
      hedef = '/';
    }
  } catch (e) {
    if (!(e instanceof KimlikHatasi)) console.error('[google]', e);
    const kod = (e instanceof KimlikHatasi && Object.keys(GOOGLE_HATALARI).find((k) => GOOGLE_HATALARI[k] === e.message)) || 'genel';
    hedef = `/giris?google=${kod}`;
  }
  redirect(hedef);
}
