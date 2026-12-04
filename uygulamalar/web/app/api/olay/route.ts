import { veritabani } from '../../../sunucu/db.ts';
import { olayKaydet, OLAY_TURLERI, type OlayTuru } from '../../../sunucu/olcum.ts';
import { ipAl } from '../../../sunucu/istek.ts';

export const dynamic = 'force-dynamic';

/** Ölçüm olayı (sendBeacon): { tur, yol }. Her zaman 204 döner. */
export async function POST(istek: Request) {
  try {
    const g = JSON.parse(await istek.text()) as { tur?: string; yol?: string };
    if (OLAY_TURLERI.includes(g.tur as OlayTuru)) {
      await olayKaydet(await veritabani(), g.tur as OlayTuru, g.yol ?? '', { ip: ipAl(istek), ua: istek.headers.get('user-agent') ?? '' });
    }
  } catch { /* yok say */ }
  return new Response(null, { status: 204 });
}
