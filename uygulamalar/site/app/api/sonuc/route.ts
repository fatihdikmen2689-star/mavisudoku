import { oyuncuyuGetirYaDaAc } from '../../../sunucu/oyuncu.ts';
import { sonucKaydet } from '../../../sunucu/sonuc.ts';

export async function POST(istek: Request) {
  const g = await istek.json().catch(() => null) as { kimlik?: unknown; cevap?: unknown; sure?: unknown; hata?: unknown; ipucu?: unknown } | null;
  if (!g || typeof g.kimlik !== 'string' || typeof g.cevap !== 'string') return Response.json({ hata: 'Eksik bilgi.' }, { status: 400 });
  const o = await oyuncuyuGetirYaDaAc();
  const r = await sonucKaydet(o.id, { kimlik: g.kimlik, cevap: g.cevap, sure: Number(g.sure) || 0, hata: Number(g.hata) || 0, ipucu: Number(g.ipucu) || 0 });
  if ('hata' in r) return Response.json(r, { status: 400 });
  return Response.json({ ...r, rumuz: o.rumuz });
}
