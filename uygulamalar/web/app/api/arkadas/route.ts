import { veritabani } from '../../../sunucu/db.ts';
import { arkadasListesi, arkadasEkle, arkadasKaldir } from '../../../sunucu/arkadas.ts';
import { mevcutOyuncu, kaynakKontrol, govde, hataYaniti } from '../../../sunucu/istek.ts';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return Response.json(await arkadasListesi(await veritabani(), await mevcutOyuncu()), { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) { return hataYaniti(e); }
}

/** Arkadaş ekle: { rumuz } */
export async function POST(istek: Request) {
  try {
    kaynakKontrol(istek);
    const g = await govde<{ rumuz: string }>(istek);
    return Response.json(await arkadasEkle(await veritabani(), await mevcutOyuncu(), g.rumuz));
  } catch (e) { return hataYaniti(e); }
}

/** Arkadaşı kaldır: ?rumuz= */
export async function DELETE(istek: Request) {
  try {
    kaynakKontrol(istek);
    await arkadasKaldir(await veritabani(), await mevcutOyuncu(), new URL(istek.url).searchParams.get('rumuz'));
    return Response.json({ tamam: true });
  } catch (e) { return hataYaniti(e); }
}
