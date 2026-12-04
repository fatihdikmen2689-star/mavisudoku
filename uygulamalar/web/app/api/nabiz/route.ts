import { veritabani } from '../../../sunucu/db.ts';
import { mevcutOyuncu, hataYaniti } from '../../../sunucu/istek.ts';
import { nabiz } from '../../../sunucu/cevrimici.ts';

/** Açık sekmeden dakikada bir: üye çevrimiçi sayılır */
export async function POST() {
  try { await nabiz(await veritabani(), await mevcutOyuncu()); return new Response(null, { status: 204 }); }
  catch (e) { return hataYaniti(e); }
}
