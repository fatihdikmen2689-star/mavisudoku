import { mevcutOyuncu, misafirMi } from '../../../sunucu/oyuncu.ts';
import { cihazGunleriniEkle, seriOzeti } from '../../../sunucu/seri.ts';

/**
 * Hesaba bağlı günlük seri. Giriş yapmış oyuncu (Google ya da e-posta) bu cihazdaki günleri gönderir,
 * hesaba eklenir ve hesabın serisi döner. Misafir için seri cihazda kalır: { seri: null }.
 */
export async function POST(istek: Request) {
  const o = await mevcutOyuncu();
  if (!o || misafirMi(o)) return Response.json({ seri: null }, { headers: { 'Cache-Control': 'no-store' } });
  const g = await istek.json().catch(() => null) as { gunler?: unknown } | null;
  await cihazGunleriniEkle(o.id, g?.gunler).catch((e) => console.error('[seri-cihaz]', e));
  return Response.json({ seri: await seriOzeti(o.id) }, { headers: { 'Cache-Control': 'no-store' } });
}
