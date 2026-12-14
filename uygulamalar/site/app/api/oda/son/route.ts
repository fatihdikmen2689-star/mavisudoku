import { sonMucadeleler } from '../../../../sunucu/oda.ts';

/** Son biten oda mücadeleleri ve kazananları */
export async function GET() {
  const liste = await sonMucadeleler(8).catch(() => []);
  return Response.json(liste, { headers: { 'Cache-Control': 'no-store' } });
}
