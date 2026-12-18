import { mevcutOyuncu } from '../../../sunucu/oyuncu.ts';
import { siralama, type SiralamaTuru } from '../../../sunucu/sonuc.ts';

export async function GET(istek: Request) {
  const p = new URL(istek.url).searchParams;
  const tur = (['gun', 'hafta', 'tum'] as const).find((t) => t === p.get('tur')) ?? 'gun';
  const limit = Math.min(100, Math.max(1, Number(p.get('limit')) || 20));
  const gun = /^\d{4}-\d{2}-\d{2}$/.test(p.get('gun') ?? '') ? p.get('gun')! : undefined;
  const o = await mevcutOyuncu();
  return Response.json(await siralama(tur as SiralamaTuru, o?.id ?? null, limit, gun), { headers: { 'Cache-Control': 'no-store' } });
}
