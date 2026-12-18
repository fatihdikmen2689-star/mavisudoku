import { oyuncuyuGetirYaDaAc } from '../../../../../sunucu/oyuncu.ts';
import { izlemeDurumu, kodMu } from '../../../../../sunucu/oda.ts';

/** Dışarıdan izleme: yalnızca sudoku tahtaları, çözüm gönderilmez. İzleyen sayılsın diye istek oyuncu kimliği ister (POST). */
export async function POST(_: Request, { params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  if (!kodMu(kod)) return Response.json({ durum: 'kapali' }, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  const o = await oyuncuyuGetirYaDaAc();
  const d = await izlemeDurumu(kod, o.id).catch((e: unknown) => { console.error('[izle]', e); return { durum: 'kapali' as const }; });
  return Response.json(d, { headers: { 'Cache-Control': 'no-store' } });
}
