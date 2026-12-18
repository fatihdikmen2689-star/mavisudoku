import { yoneticiAl, yonetimGiris, yonetimCikis, yonetimIslem, davetKabul } from '../../../sunucu/yonetim.ts';

export async function POST(istek: Request) {
  const g = await istek.json().catch(() => ({})) as Record<string, unknown>;
  if (g.islem === 'giris') { const h = await yonetimGiris(String(g.ad ?? ''), String(g.sifre ?? '')); return h ? Response.json({ hata: h }, { status: 401 }) : Response.json({ tamam: true }); }
  if (g.islem === 'cikis') { await yonetimCikis(); return Response.json({ tamam: true }); }
  if (g.islem === 'davetKabul') { const h = await davetKabul(String(g.jeton ?? ''), String(g.sifre ?? '')); return h ? Response.json({ hata: h }, { status: 400 }) : Response.json({ tamam: true }); }
  const y = await yoneticiAl();
  if (!y) return Response.json({ hata: 'Oturum kapandı, yeniden giriş yap.' }, { status: 403 });
  const r = await yonetimIslem(y, String(g.islem), g);
  return r.hata ? Response.json({ hata: r.hata }, { status: 400 }) : Response.json({ tamam: true, baglanti: r.baglanti });
}
