import { oyuncuyuGetirYaDaAc, misafirMi } from '../../../sunucu/oyuncu.ts';
import { cihazGunleriniEkle, seriOzeti } from '../../../sunucu/seri.ts';
import { sonucKaydet } from '../../../sunucu/sonuc.ts';
import { profilDetay } from '../../../sunucu/profil.ts';

export async function POST(istek: Request) {
  const g = await istek.json().catch(() => null) as { kimlik?: unknown; cevap?: unknown; sure?: unknown; hata?: unknown; ipucu?: unknown; gunler?: unknown } | null;
  if (!g || typeof g.kimlik !== 'string' || typeof g.cevap !== 'string') return Response.json({ hata: 'Eksik bilgi.' }, { status: 400 });
  const o = await oyuncuyuGetirYaDaAc();
  const r = await sonucKaydet(o.id, { kimlik: g.kimlik, cevap: g.cevap, sure: Number(g.sure) || 0, hata: Number(g.hata) || 0, ipucu: Number(g.ipucu) || 0 });
  if ('hata' in r) return Response.json(r, { status: 400 });
  const hesap = !misafirMi(o);
  if (hesap) await cihazGunleriniEkle(o.id, g.gunler).catch((e) => console.error('[seri-cihaz]', e));
  // Unvan ve rozetler: yeni kazanılanlar sonuç penceresinde kutlanır (hata olursa sonuç yine döner)
  const kazanim = await profilDetay(o.id).then((d) => ({ unvan: d.unvan, puan: d.puan, yeniler: d.yeniler })).catch((e) => { console.error('[kazanim]', e); return null; });
  // Hesaba bağlı seri: giriş yapmış oyuncuda bu cihazın günleri de hesaba eklenir; misafirde seri cihazda kalır
  const seri = hesap ? await seriOzeti(o.id).catch((e) => { console.error('[seri]', e); return null; }) : null;
  return Response.json({ ...r, rumuz: o.rumuz, kazanim, seri });
}
