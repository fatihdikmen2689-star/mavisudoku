import { veritabani } from '../../../sunucu/db.ts';
import { mevcutOyuncu, hataYaniti, kaynakKontrol, govde } from '../../../sunucu/istek.ts';
import { engelle } from '../../../sunucu/cevrimici.ts';

export async function POST(istek: Request) {
  try {
    kaynakKontrol(istek);
    const g = await govde<{ rumuz: string }>(istek);
    await engelle(await veritabani(), await mevcutOyuncu(), g.rumuz);
    return Response.json({ tamam: true });
  } catch (e) { return hataYaniti(e); }
}
