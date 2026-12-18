import { veritabani } from '../../../../../sunucu/db.ts';
import { ipucuSay, OyunHatasi } from '../../../../../sunucu/oyun.ts';
import { mevcutOyuncu, kaynakKontrol, hataYaniti } from '../../../../../sunucu/istek.ts';

/** İpucu düğmesine basıldı: hak sunucuda o an düşer */
export async function POST(istek: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    kaynakKontrol(istek);
    const oyuncu = await mevcutOyuncu();
    if (!oyuncu) throw new OyunHatasi('Oturum bulunamadı.', 401);
    const id = Number((await ctx.params).id);
    if (!Number.isInteger(id) || id <= 0) throw new OyunHatasi('Geçersiz oyun.', 404);
    const db = await veritabani();
    return Response.json({ ipucu: await ipucuSay(db, oyuncu, id) });
  } catch (e) {
    return hataYaniti(e);
  }
}
