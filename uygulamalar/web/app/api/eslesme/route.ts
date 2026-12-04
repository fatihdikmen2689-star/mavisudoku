import { veritabani } from '../../../sunucu/db.ts';
import { mevcutOyuncu, hataYaniti, kaynakKontrol, govde } from '../../../sunucu/istek.ts';
import { eslesmeBaslat, eslesmeDurumu, eslesmeIptal } from '../../../sunucu/cevrimici.ts';

/** Rastgele rakip: POST başlatır, GET bekleyen için durum sorar, DELETE vazgeçer */
export async function POST(istek: Request) {
  try {
    kaynakKontrol(istek);
    // Sayfadan ayrılırken sendBeacon ile gelir: kuyruktan çık
    if (new URL(istek.url).searchParams.get('iptal')) { await eslesmeIptal(await veritabani(), await mevcutOyuncu()); return Response.json({ tamam: true }); }
    const g = await govde<{ seviye: string }>(istek);
    return Response.json(await eslesmeBaslat(await veritabani(), await mevcutOyuncu(), g.seviye));
  } catch (e) { return hataYaniti(e); }
}
export async function GET() {
  try { return Response.json(await eslesmeDurumu(await veritabani(), await mevcutOyuncu())); }
  catch (e) { return hataYaniti(e); }
}
export async function DELETE(istek: Request) {
  try { kaynakKontrol(istek); await eslesmeIptal(await veritabani(), await mevcutOyuncu()); return Response.json({ tamam: true }); }
  catch (e) { return hataYaniti(e); }
}
