import { mevcutOyuncu } from '../../../sunucu/oyuncu.ts';
import { acikProfil } from '../../../sunucu/arkadas.ts';

/** Başkasının profili: e-posta ve ayarlar yoktur, seni engelleyen kişi bulunamaz */
export async function GET(istek: Request) {
  const rumuz = new URL(istek.url).searchParams.get('rumuz') ?? '';
  const o = await mevcutOyuncu();
  const p = await acikProfil(o?.id ?? null, rumuz);
  if (!p) return Response.json({ hata: 'Oyuncu bulunamadı.' }, { status: 404 });
  return Response.json({ profil: p, benUye: !!(o && (o.google || o.eposta)) }, { headers: { 'Cache-Control': 'no-store' } });
}
