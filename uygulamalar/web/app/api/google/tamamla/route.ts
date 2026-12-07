import { cookies } from 'next/headers';
import { veritabani } from '../../../../sunucu/db.ts';
import { oturumAc, misafirAktar } from '../../../../sunucu/kimlik.ts';
import type { KayitGirdisi } from '../../../../sunucu/kimlik.ts';
import { googleKayitTamamla, GOOGLE_KAYIT_CEREZ } from '../../../../sunucu/google.ts';
import { mevcutOyuncu, kaynakKontrol, govde, hataYaniti, oturumCereziYaz, cerezleriTemizle, MISAFIR_CEREZ } from '../../../../sunucu/istek.ts';

/** Google ile gelen kişinin "son adım" formu: hesabı oluşturur ve giriş yapar */
export async function POST(istek: Request) {
  try {
    kaynakKontrol(istek);
    const g = await govde<Omit<KayitGirdisi, 'sifre' | 'eposta'> & { aktar?: boolean }>(istek);
    const db = await veritabani();
    const jeton = (await cookies()).get(GOOGLE_KAYIT_CEREZ)?.value;
    const uye = await googleKayitTamamla(db, jeton, g);
    const onceki = await mevcutOyuncu();
    let aktarilan = 0;
    if (onceki?.tip === 'misafir' && g.aktar !== false) aktarilan = await misafirAktar(db, onceki.id, uye.id);
    await oturumCereziYaz(await oturumAc(db, uye.id));
    await cerezleriTemizle(GOOGLE_KAYIT_CEREZ, ...(onceki?.tip === 'misafir' ? [MISAFIR_CEREZ] : []));
    return Response.json({ tamam: true, aktarilan });
  } catch (e) {
    return hataYaniti(e);
  }
}
