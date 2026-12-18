import { oyuncuyuGetirYaDaAc } from '../../../sunucu/oyuncu.ts';
import { odaKur, rakipBul } from '../../../sunucu/oda.ts';
import { veritabani } from '../../../sunucu/db.ts';
import { olay } from '../../../sunucu/olay.ts';
import { seviyeMi } from '../../../lib/seviye.ts';

export async function POST(istek: Request) {
  const g = await istek.json().catch(() => ({})) as { seviye?: unknown; kapasite?: unknown; eslesme?: unknown; izlenebilir?: unknown };
  const seviye = seviyeMi(g.seviye) ? g.seviye : 'kolay';
  const o = await oyuncuyuGetirYaDaAc();
  if (g.eslesme === true) { await olay('oda', seviye); return Response.json({ kod: await rakipBul(o.id, seviye) }); }
  await olay('oda', seviye);
  return Response.json({ kod: await odaKur(o.id, seviye, Number(g.kapasite) || 2, o.id, g.izlenebilir === true) });
}

/** Şu an açık odalar ve içlerindeki oyuncular (son 2 dakikada görülen) */
export async function GET() {
  const vt = await veritabani();
  const [r] = await vt.sorgu<{ oda: string; oyuncu: string }>("SELECT count(DISTINCT kod) AS oda, count(*) AS oyuncu FROM y_oda_uye WHERE son_gorulme > now() - interval '2 minutes'");
  return Response.json({ oda: Number(r?.oda ?? 0), oyuncu: Number(r?.oyuncu ?? 0) }, { headers: { 'Cache-Control': 'no-store' } });
}
