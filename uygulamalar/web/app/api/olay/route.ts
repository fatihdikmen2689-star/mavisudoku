import { veritabani } from '../../../sunucu/db.ts';
import { olayKaydet, girisKaydet, kaynakBelirle, OLAY_TURLERI, type OlayTuru } from '../../../sunucu/olcum.ts';
import { ipAl } from '../../../sunucu/istek.ts';

export const dynamic = 'force-dynamic';

/** Ölçüm olayı (sendBeacon): { tur, yol }. Her zaman 204 döner. */
export async function POST(istek: Request) {
  try {
    const g = JSON.parse(await istek.text()) as { tur?: string; yol?: string; giris?: boolean; ref?: string; k?: string };
    if (OLAY_TURLERI.includes(g.tur as OlayTuru)) {
      const db = await veritabani(), ua = istek.headers.get('user-agent') ?? '';
      await olayKaydet(db, g.tur as OlayTuru, g.yol ?? '', { ip: ipAl(istek), ua });
      // Ziyaretin ilk sayfası: kaynak (yönlendiren site ya da ?k= etiketi), giriş sayfası ve cihaz türü sayılır
      if (g.tur === 'sayfa' && g.giris === true) await girisKaydet(db, g.yol ?? '/', kaynakBelirle(g.ref, g.k), ua);
    }
  } catch { /* yok say */ }
  return new Response(null, { status: 204 });
}
