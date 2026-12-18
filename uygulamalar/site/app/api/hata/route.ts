import { hataKaydet } from '../../../sunucu/hata.ts';

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse/i;

/** Kullanıcının hata bildirimi (anonim: ad, e-posta, oyuncu kimliği ya da IP kaydedilmez) */
export async function POST(istek: Request) {
  if (BOT.test(istek.headers.get('user-agent') ?? '')) return Response.json({ sonuc: 'gecersiz' }, { status: 400 });
  const g = await istek.json().catch(() => null) as Record<string, unknown> | null;
  if (!g) return Response.json({ sonuc: 'gecersiz' }, { status: 400 });
  const anahtar = (istek.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'yerel';
  const sonuc = await hataKaydet(g, anahtar);
  return Response.json({ sonuc }, { status: sonuc === 'tamam' ? 200 : sonuc === 'cok' ? 429 : 400 });
}
