import { veritabani } from '../../../../../sunucu/db.ts';
import { mactanCik } from '../../../../../sunucu/mac.ts';
import { OyunHatasi } from '../../../../../sunucu/oyun.ts';
import { mevcutOyuncu, kaynakKontrol, hataYaniti } from '../../../../../sunucu/istek.ts';

/** Oyun sırasında "Oyundan çık": maçı bırakır, rakip kazanmış sayılır */
export async function POST(istek: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    kaynakKontrol(istek);
    const id = Number((await ctx.params).id);
    if (!Number.isInteger(id) || id <= 0) throw new OyunHatasi('Maç bulunamadı.', 404);
    await mactanCik(await veritabani(), await mevcutOyuncu(), id);
    return Response.json({ tamam: true });
  } catch (e) {
    return hataYaniti(e);
  }
}
