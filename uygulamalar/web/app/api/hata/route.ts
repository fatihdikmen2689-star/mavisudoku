import { veritabani } from '../../../sunucu/db.ts';
import { hataKaydet } from '../../../sunucu/hata-kaydi.ts';
import { ipAl } from '../../../sunucu/istek.ts';

/** Tarayıcı hataları buraya gelir. IP başına dakikada 20 kayıt; gövde en fazla 8 KB. */
const sayac = new Map<string, { n: number; bitis: number }>();

export async function POST(istek: Request) {
  try {
    const ip = ipAl(istek), simdi = Date.now();
    const s = sayac.get(ip);
    if (s && s.bitis > simdi && s.n >= 20) return new Response(null, { status: 429 });
    sayac.set(ip, s && s.bitis > simdi ? { n: s.n + 1, bitis: s.bitis } : { n: 1, bitis: simdi + 60_000 });
    if (sayac.size > 10_000) sayac.clear();
    const metin = await istek.text();
    if (metin.length > 8192) return new Response(null, { status: 413 });
    const g = JSON.parse(metin) as { mesaj?: string; ayrinti?: string; adres?: string };
    await hataKaydet(await veritabani(), { kaynak: 'tarayici', mesaj: String(g.mesaj ?? ''), ayrinti: g.ayrinti, adres: g.adres, tarayici: istek.headers.get('user-agent') ?? '' });
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  }
}
