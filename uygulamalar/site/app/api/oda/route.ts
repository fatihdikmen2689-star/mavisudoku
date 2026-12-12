import { oyuncuyuGetirYaDaAc } from '../../../sunucu/oyuncu.ts';
import { odaKur } from '../../../sunucu/oda.ts';
import { seviyeMi } from '../../../lib/seviye.ts';

export async function POST(istek: Request) {
  const g = await istek.json().catch(() => ({})) as { seviye?: unknown };
  const seviye = seviyeMi(g.seviye) ? g.seviye : 'kolay';
  const o = await oyuncuyuGetirYaDaAc();
  return Response.json({ kod: await odaKur(o.id, seviye) });
}
