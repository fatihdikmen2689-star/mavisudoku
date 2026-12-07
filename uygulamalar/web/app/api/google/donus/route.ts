import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { timingSafeEqual } from 'node:crypto';
import { veritabani } from '../../../../sunucu/db.ts';
import { KimlikHatasi } from '../../../../sunucu/kimlik.ts';
import { googleSonucunuUygula } from '../../../../sunucu/google-oturum.ts';
import { siteKoku, kodDegistir, googleIleGiris, googleAyarli, GOOGLE_HATALARI, GOOGLE_DURUM_CEREZ } from '../../../../sunucu/google.ts';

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
    hedef = (await googleSonucunuUygula(db, sonuc)) === 'yeni' ? '/kayit/google' : '/';
  } catch (e) {
    if (!(e instanceof KimlikHatasi)) console.error('[google]', e);
    const kod = (e instanceof KimlikHatasi && Object.keys(GOOGLE_HATALARI).find((k) => GOOGLE_HATALARI[k] === e.message)) || 'genel';
    hedef = `/giris?google=${kod}`;
  }
  redirect(hedef);
}
