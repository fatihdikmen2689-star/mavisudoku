import { mevcutOyuncu } from '../../../sunucu/oyuncu.ts';
import { oyuncuOzeti } from '../../../sunucu/sonuc.ts';
import { profilDetay } from '../../../sunucu/profil.ts';
import { veritabani } from '../../../sunucu/db.ts';

export async function GET() {
  const o = await mevcutOyuncu();
  if (!o) return Response.json({ oyuncu: null }, { headers: { 'Cache-Control': 'no-store' } });
  const [u] = await (await veritabani()).sorgu<{ olusturma: Date }>('SELECT olusturma FROM y_oyuncu WHERE id = $1', [o.id]);
  return Response.json({ oyuncu: o, uyelik: u ? new Date(u.olusturma).toISOString() : undefined, ozet: await oyuncuOzeti(o.id), detay: await profilDetay(o.id), googleAcik: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) }, { headers: { 'Cache-Control': 'no-store' } });
}
