import { veritabani } from '../../../../sunucu/db.ts';
import { odaDurumu, odaKatil, odaBaslat, odaKapat, odaIlerleme } from '../../../../sunucu/oda.ts';
import { OyunHatasi } from '../../../../sunucu/oyun.ts';
import { mevcutOyuncu, oyuncuGerekli, kaynakKontrol, govde, hataYaniti } from '../../../../sunucu/istek.ts';

export const dynamic = 'force-dynamic';

export async function GET(_: Request, ctx: { params: Promise<{ kod: string }> }) {
  try {
    const kod = (await ctx.params).kod.toUpperCase();
    return Response.json(await odaDurumu(await veritabani(), await mevcutOyuncu(), kod), { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) { return hataYaniti(e); }
}

/** { islem: 'katil' | 'baslat' | 'kapat' | 'ilerleme', dogru?, hata?, puan? } */
export async function POST(istek: Request, ctx: { params: Promise<{ kod: string }> }) {
  try {
    kaynakKontrol(istek);
    const kod = (await ctx.params).kod.toUpperCase();
    const g = await govde<{ islem?: string; dogru?: number; hata?: number; puan?: number }>(istek);
    const db = await veritabani();
    const o = await oyuncuGerekli(istek); // katılırken misafir yoksa oluşturulur
    switch (g.islem) {
      case 'katil': await odaKatil(db, o, kod); break;
      case 'baslat': await odaBaslat(db, o, kod); break;
      case 'kapat': await odaKapat(db, o, kod); break;
      case 'ilerleme': await odaIlerleme(db, o, kod, g.dogru, g.hata, g.puan); return Response.json({ tamam: true });
      default: throw new OyunHatasi('Bilinmeyen işlem.');
    }
    return Response.json(await odaDurumu(db, o, kod));
  } catch (e) { return hataYaniti(e); }
}
