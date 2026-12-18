import { mevcutOyuncu } from '../../../sunucu/oyuncu.ts';
import { mucadeleSiralamasi } from '../../../sunucu/mucadele.ts';

/** Mücadele sıralaması: en çok karşılaşma kazananlar (bütün zamanlar) */
export async function GET(istek: Request) {
  const limit = Math.min(100, Math.max(1, Number(new URL(istek.url).searchParams.get('limit')) || 50));
  const o = await mevcutOyuncu();
  return Response.json(await mucadeleSiralamasi(o?.id ?? null, limit), { headers: { 'Cache-Control': 'no-store' } });
}
