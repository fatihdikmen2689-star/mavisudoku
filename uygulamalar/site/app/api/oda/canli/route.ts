import { mevcutOyuncu } from '../../../../sunucu/oyuncu.ts';
import { canliMaclar } from '../../../../sunucu/oda.ts';

/** "Şu an oynananlar": oyuncuların izin verdiği, süren maçlar (Arkadaşınla Oyna sayfası) */
export async function GET() {
  const o = await mevcutOyuncu().catch(() => null);
  const maclar = await canliMaclar(o?.id ?? null, 6).catch((e: unknown) => { console.error('[canli]', e); return []; });
  return Response.json({ maclar }, { headers: { 'Cache-Control': 'no-store' } });
}
