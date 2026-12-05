import { veritabani } from '../../../sunucu/db.ts';
import { odaKur } from '../../../sunucu/oda.ts';
import { oyuncuGerekli, kaynakKontrol, govde, hataYaniti } from '../../../sunucu/istek.ts';

/** Oda kur: { seviye, kapasite (2–6) } → { kod } */
export async function POST(istek: Request) {
  try {
    kaynakKontrol(istek);
    const g = await govde<{ seviye?: string; kapasite?: number }>(istek);
    const o = await oyuncuGerekli(istek);
    return Response.json(await odaKur(await veritabani(), o, g.seviye, g.kapasite));
  } catch (e) { return hataYaniti(e); }
}
