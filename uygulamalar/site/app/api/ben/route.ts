import { mevcutOyuncu } from '../../../sunucu/oyuncu.ts';
import { oyuncuOzeti } from '../../../sunucu/sonuc.ts';

export async function GET() {
  const o = await mevcutOyuncu();
  if (!o) return Response.json({ oyuncu: null }, { headers: { 'Cache-Control': 'no-store' } });
  return Response.json({ oyuncu: o, ozet: await oyuncuOzeti(o.id), googleAcik: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) }, { headers: { 'Cache-Control': 'no-store' } });
}
