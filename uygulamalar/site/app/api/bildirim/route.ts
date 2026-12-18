import { mevcutOyuncu } from '../../../sunucu/oyuncu.ts';
import { bildirimler, okunduYap, aktifYaz } from '../../../sunucu/arkadas.ts';

const ozel = { headers: { 'Cache-Control': 'no-store' } };

/** Zil: bildirim listesi ve okunmamış sayısı. Yoklama aynı zamanda çevrimiçi/oyunda işaretini tazeler. */
export async function GET(istek: Request) {
  const o = await mevcutOyuncu();
  if (!o || !(o.google || o.eposta)) return Response.json({ liste: [], okunmamis: 0 }, ozel);
  await aktifYaz(o.id, new URL(istek.url).searchParams.get('oyunda') === '1').catch(() => {});
  return Response.json(await bildirimler(o.id), ozel);
}

export async function POST() {
  const o = await mevcutOyuncu();
  if (o) await okunduYap(o.id);
  return Response.json({ tamam: true });
}
