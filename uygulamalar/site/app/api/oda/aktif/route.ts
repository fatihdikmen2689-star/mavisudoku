import { mevcutOyuncu } from '../../../../sunucu/oyuncu.ts';
import { aktifKarsilasma } from '../../../../sunucu/oda.ts';

/** Bu oyuncunun sürmekte olan oda maçı ("Karşılaşmaya Dön" şeridi için). Yalnızca okur, son görülmeyi güncellemez. */
export async function GET() {
  const o = await mevcutOyuncu();
  const oda = o ? await aktifKarsilasma(o.id).catch(() => null) : null;
  return Response.json({ oda }, { headers: { 'Cache-Control': 'no-store' } });
}
