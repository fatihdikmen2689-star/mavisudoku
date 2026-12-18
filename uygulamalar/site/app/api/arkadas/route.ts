import { mevcutOyuncu } from '../../../sunucu/oyuncu.ts';
import { seviyeMi } from '../../../lib/seviye.ts';
import { istekGonder, istekYanitla, arkadasSil, engelle, sikayetEt, davetEt, arkadaslarim, uyeAra, kisiOzeti, rakiplerim } from '../../../sunucu/arkadas.ts';

const ozel = { headers: { 'Cache-Control': 'no-store' } };

/** ?ara=… rumuzla üye arama, ?kisi=… isim menüsü özeti, parametresiz: arkadaş listesi ve rakipler */
export async function GET(istek: Request) {
  const u = new URL(istek.url);
  const o = await mevcutOyuncu();
  const kisi = u.searchParams.get('kisi');
  if (kisi) {
    const oz = await kisiOzeti(o?.id ?? null, kisi);
    return oz ? Response.json({ kisi: oz, benUye: !!(o && (o.google || o.eposta)) }, ozel) : Response.json({ hata: 'Oyuncu bulunamadı.' }, { status: 404 });
  }
  if (!o) return Response.json({ arkadaslar: [], gelen: [], giden: [], rakipler: [] }, ozel);
  const q = u.searchParams.get('ara');
  if (q !== null) return Response.json({ sonuclar: await uyeAra(o.id, q.slice(0, 20)) }, ozel);
  const [liste, rakipler] = await Promise.all([arkadaslarim(o.id), rakiplerim(o.id)]);
  return Response.json({ ...liste, rakipler }, ozel);
}

export async function POST(istek: Request) {
  const g = await istek.json().catch(() => null) as { islem?: unknown; rumuz?: unknown; kabul?: unknown; neden?: unknown; seviye?: unknown } | null;
  const o = await mevcutOyuncu();
  if (!o) return Response.json({ hata: 'Önce ücretsiz kaydol.' }, { status: 401 });
  const rumuz = typeof g?.rumuz === 'string' ? g.rumuz.trim() : '';
  if (!rumuz) return Response.json({ hata: 'Oyuncu seçilmedi.' }, { status: 400 });
  let s;
  switch (g?.islem) {
    case 'istek': s = await istekGonder(o.id, rumuz); break;
    case 'yanitla': s = await istekYanitla(o.id, rumuz, g.kabul === true); break;
    case 'sil': s = await arkadasSil(o.id, rumuz); break;
    case 'engelle': s = await engelle(o.id, rumuz, true); break;
    case 'engelKaldir': s = await engelle(o.id, rumuz, false); break;
    case 'bildir': s = await sikayetEt(o.id, rumuz, typeof g.neden === 'string' ? g.neden : ''); break;
    case 'davet': {
      const seviye = typeof g.seviye === 'string' && seviyeMi(g.seviye) ? g.seviye : 'orta';
      s = await davetEt(o.id, rumuz, seviye); break;
    }
    default: return Response.json({ hata: 'Bilinmeyen işlem.' }, { status: 400 });
  }
  return 'hata' in s ? Response.json({ hata: s.hata }, { status: s.durum }) : Response.json(s);
}
