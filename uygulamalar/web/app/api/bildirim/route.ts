import { veritabani } from '../../../sunucu/db.ts';
import { abone, aboneliktenCik, sonBildirim, vapidAnahtari } from '../../../sunucu/bildirim.ts';
import { mevcutOyuncu, kaynakKontrol, govde, hataYaniti } from '../../../sunucu/istek.ts';

export const dynamic = 'force-dynamic';

/** ?anahtar=1: tarayıcının abone olması için genel anahtar. Aksi hâlde: gösterilecek son bildirim (service worker çağırır). */
export async function GET(istek: Request) {
  try {
    const db = await veritabani();
    if (new URL(istek.url).searchParams.has('anahtar')) return Response.json({ anahtar: (await vapidAnahtari(db)).acik });
    return Response.json(await sonBildirim(db, await mevcutOyuncu()), { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) { return hataYaniti(e); }
}

/** Abone ol: { ucNokta } */
export async function POST(istek: Request) {
  try {
    kaynakKontrol(istek);
    const g = await govde<{ ucNokta: string }>(istek);
    await abone(await veritabani(), await mevcutOyuncu(), g.ucNokta);
    return Response.json({ tamam: true });
  } catch (e) { return hataYaniti(e); }
}

/** Abonelikten çık: { ucNokta } */
export async function DELETE(istek: Request) {
  try {
    kaynakKontrol(istek);
    const g = await govde<{ ucNokta: string }>(istek);
    await aboneliktenCik(await veritabani(), await mevcutOyuncu(), g.ucNokta);
    return Response.json({ tamam: true });
  } catch (e) { return hataYaniti(e); }
}
