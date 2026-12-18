import { mevcutOyuncu, oyuncuyuGetirYaDaAc } from '../../../../sunucu/oyuncu.ts';
import { odaDurumu, katil, kapat, baslat, ilerleme, bitir, teslim, cik, rovans, tepkiVer, mesajGonder, kodMu, izlemeAyarla, izinDegistir, sohbetAyarla, ayarDegistir } from '../../../../sunucu/oda.ts';
import { numaraliBulmaca } from '../../../../sunucu/bulmaca.ts';
import { profilDetay } from '../../../../sunucu/profil.ts';
import { odayaDavet } from '../../../../sunucu/arkadas.ts';

const bas = { 'Cache-Control': 'no-store' };

export async function GET(_: Request, { params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  if (!kodMu(kod)) return Response.json({ hata: 'Geçersiz kod.' }, { status: 404, headers: bas });
  const o = await mevcutOyuncu();
  const d = await odaDurumu(kod, o?.id ?? null);
  if (!d) return Response.json({ hata: 'Oda bulunamadı.' }, { status: 404, headers: bas });
  // Bulmaca yalnızca oyun başladıktan sonra ve odadakilere verilir
  const b = d.baslangic && d.uyeyim && new Date(d.baslangic).getTime() <= Date.now() + 4000 ? numaraliBulmaca(d.no) : null;
  return Response.json({ ...d, rumuz: o?.rumuz ?? null, bulmaca: b ? { bulmaca: b.bulmaca, cozum: b.cozum } : null }, { headers: bas });
}

export async function POST(istek: Request, { params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  if (!kodMu(kod)) return Response.json({ hata: 'Geçersiz kod.' }, { status: 404 });
  const g = await istek.json().catch(() => ({})) as { islem?: string; dolu?: number; hata?: number; ipucu?: number; cevap?: string; emoji?: string; metin?: string; tahta?: unknown; rumuz?: string; acik?: unknown; seviye?: string; kapasite?: number };
  const o = await oyuncuyuGetirYaDaAc();
  let sorun: string | null = null;
  if (g.islem === 'rovans') {
    const r = await rovans(kod, o.id);
    return r.hata ? Response.json({ hata: r.hata }, { status: 400 }) : Response.json({ kod: r.kod });
  }
  if (g.islem === 'teslim') {
    // İki kişilik odada rakip bitirdikten sonra "Bitir, puanımı al": o ana kadarki doğru hücrelerin puanı
    const r = await teslim(kod, o.id, g.tahta, Number(g.hata) || 0, Number(g.ipucu) || 0);
    return r.hata ? Response.json({ hata: r.hata }, { status: 400 }) : Response.json({ puan: r.puan ?? 0 });
  }
  if (g.islem === 'katil') sorun = await katil(kod, o.id);
  else if (g.islem === 'kapat') sorun = await kapat(kod, o.id);
  else if (g.islem === 'davet') { const d = await odayaDavet(o.id, String(g.rumuz ?? ''), kod); if ('hata' in d) sorun = d.hata; }
  else if (g.islem === 'basla') sorun = await baslat(kod, o.id);
  else if (g.islem === 'ilerleme') await ilerleme(kod, o.id, Number(g.dolu) || 0, Number(g.hata) || 0, Number(g.ipucu) || 0, g.tahta);
  else if (g.islem === 'cik') await cik(kod, o.id);
  else if (g.islem === 'mesaj') sorun = await mesajGonder(kod, o.id, String(g.metin ?? ''));
  else if (g.islem === 'tepki') await tepkiVer(kod, o.id, String(g.emoji ?? ''));
  // Dışarıdan izleme: kurucu açar/kapatır, her oyuncu "İzlenmek istemiyorum" diyebilir
  else if (g.islem === 'izleme') sorun = await izlemeAyarla(kod, o.id, g.acik === true);
  else if (g.islem === 'izin') await izinDegistir(kod, o.id, g.acik !== true);
  else if (g.islem === 'sohbet') await sohbetAyarla(kod, o.id, g.acik !== true);
  else if (g.islem === 'ayar') sorun = await ayarDegistir(kod, o.id, String(g.seviye ?? ''), Number(g.kapasite) || 2);
  else if (g.islem === 'bitti') {
    sorun = await bitir(kod, o.id, String(g.cevap ?? ''), Number(g.hata) || 0, Number(g.ipucu) || 0);
    // Oda galibiyeti gibi kazanımlar hemen kaydedilir; profilde "Yeni" olarak görünür
    if (!sorun) await profilDetay(o.id).catch((e) => console.error('[kazanim]', e));
  }
  else sorun = 'Bilinmeyen işlem.';
  return sorun ? Response.json({ hata: sorun }, { status: 400 }) : Response.json({ tamam: true });
}
