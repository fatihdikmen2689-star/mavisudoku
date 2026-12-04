import { veritabani } from '../../../sunucu/db.ts';
import { mevcutOyuncu, hataYaniti, kaynakKontrol, govde } from '../../../sunucu/istek.ts';
import { cevrimiciListe, gorunurlukAyarla } from '../../../sunucu/cevrimici.ts';

export async function GET() {
  try { return Response.json(await cevrimiciListe(await veritabani(), await mevcutOyuncu())); }
  catch (e) { return hataYaniti(e); }
}

/** Listede görünüp görünmeme tercihi */
export async function POST(istek: Request) {
  try {
    kaynakKontrol(istek);
    const g = await govde<{ gorun: boolean }>(istek);
    const db = await veritabani(), o = await mevcutOyuncu();
    await gorunurlukAyarla(db, o, g.gorun);
    return Response.json(await cevrimiciListe(db, o));
  } catch (e) { return hataYaniti(e); }
}
