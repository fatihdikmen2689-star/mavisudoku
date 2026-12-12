import { yoneticiMi, yonetimGiris, yonetimCikis, yonetimIslem } from '../../../sunucu/yonetim.ts';

export async function POST(istek: Request) {
  const g = await istek.json().catch(() => ({})) as Record<string, unknown>;
  if (g.islem === 'giris') { const h = await yonetimGiris(String(g.sifre ?? '')); return h ? Response.json({ hata: h }, { status: 401 }) : Response.json({ tamam: true }); }
  if (g.islem === 'cikis') { await yonetimCikis(); return Response.json({ tamam: true }); }
  if (!(await yoneticiMi())) return Response.json({ hata: 'Yetki yok.' }, { status: 403 });
  const h = await yonetimIslem(String(g.islem), g);
  return h ? Response.json({ hata: h }, { status: 400 }) : Response.json({ tamam: true });
}
