import { mevcutOyuncu, misafirMi } from '../../../sunucu/oyuncu.ts';
import { googleAyarli } from '../../../sunucu/google.ts';
import { veritabani } from '../../../sunucu/db.ts';

/** Misafir uyarısı için: bu cihazdaki oyuncu misafir mi, kaç oyun bitirdi */
export async function GET() {
  const bos = { misafir: false, oyun: 0, rumuz: null };
  const o = await mevcutOyuncu();
  if (!o || !misafirMi(o) || !googleAyarli()) return Response.json(bos, { headers: { 'Cache-Control': 'no-store' } });
  const vt = await veritabani();
  const [t] = await vt.sorgu<{ n: string }>('SELECT count(*) AS n FROM y_sonuc WHERE oyuncu_id = $1', [o.id]);
  return Response.json({ misafir: true, oyun: Number(t?.n ?? 0), rumuz: o.rumuz }, { headers: { 'Cache-Control': 'no-store' } });
}
