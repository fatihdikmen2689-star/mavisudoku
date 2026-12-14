import { sonMucadeleler, haftaninSampiyonlari } from '../../../../sunucu/oda.ts';

/** Son biten oda mücadeleleri ve bu haftanın oda şampiyonları */
export async function GET() {
  const [mucadeleler, sampiyonlar] = await Promise.all([sonMucadeleler(8).catch(() => []), haftaninSampiyonlari(5).catch(() => [])]);
  return Response.json({ mucadeleler, sampiyonlar }, { headers: { 'Cache-Control': 'no-store' } });
}
