import { mevcutOyuncu } from '../../../../sunucu/oyuncu.ts';
import { acikMasalar } from '../../../../sunucu/oda.ts';

/** Rakip arayan açık masalar (Arkadaşınla Oyna sayfasındaki liste) */
export async function GET() {
  const o = await mevcutOyuncu().catch(() => null);
  const masalar = await acikMasalar(o?.id ?? null, 8).catch(() => []);
  return Response.json({ masalar }, { headers: { 'Cache-Control': 'no-store' } });
}
