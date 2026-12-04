/**
 * Instagram hikâyesi görseli için oyuncunun bir bulmacadaki GERÇEK sonucu.
 * Veriler istemciden değil veritabanından gelir: kimse sahte süreyle görsel üretemez.
 */
import type { SeviyeId } from '@mavisudoku/motor';
import type { Veritabani } from './db.ts';
import type { Oyuncu } from './kimlik.ts';
import { OyunHatasi, seriHesapla, siralamaAdi, type AdSatiri } from './oyun.ts';

export interface HikayeVerisi {
  bulmacaId: number; seviye: SeviyeId; bulmaca: string; ad: string;
  sure: number; puan: number; hata: number; siralamada: boolean;
  sira: number | null; toplam: number; seri: number;
}

export async function hikayeVerisi(db: Veritabani, o: Oyuncu | null, bulmacaId: number): Promise<HikayeVerisi> {
  if (!o) throw new OyunHatasi('Bu bulmacanın sonucunu paylaşmak için önce çözmelisin.', 401);
  const sutun = o.tip === 'uye' ? 'kullanici_id' : 'misafir_id';
  const r = await db.sorgu<AdSatiri & { id: number; seviye: SeviyeId; bulmaca: string; sure: number; puan: number; hata: number; siralamada: boolean }>(
    `SELECT o.id, b.seviye, b.bulmaca, o.sure, o.puan, o.hata, o.siralamada,
            o.kullanici_id, k.rumuz, k.ad, k.soyad, k.dogum_yili, k.gorunen, k.yas_goster, m.ad AS misafir_ad
     FROM oyunlar o JOIN bulmacalar b ON b.id = o.bulmaca_id
     LEFT JOIN kullanicilar k ON k.id = o.kullanici_id LEFT JOIN misafirler m ON m.id = o.misafir_id
     WHERE o.bulmaca_id = $1 AND o.${sutun} = $2 AND o.bitis IS NOT NULL`, [bulmacaId, o.id]);
  if (!r.length) throw new OyunHatasi('Bu bulmacanın sonucunu paylaşmak için önce çözmelisin.', 404);
  const g = r[0];
  // Sıra, sıralama listesiyle aynı düzene göre: puan büyükten, eşitse süre küçükten, eşitse önce bitiren
  const [s] = await db.sorgu<{ once: number; toplam: number }>(
    `SELECT count(*) FILTER (WHERE puan > $2 OR (puan = $2 AND sure < $3) OR (puan = $2 AND sure = $3 AND id < $4))::int AS once,
            count(*)::int AS toplam
     FROM oyunlar WHERE bulmaca_id = $1 AND siralamada`, [bulmacaId, g.puan, g.sure, g.id]);
  return {
    bulmacaId, seviye: g.seviye, bulmaca: g.bulmaca, ad: siralamaAdi(g).ad,
    sure: g.sure, puan: g.puan, hata: g.hata, siralamada: g.siralamada,
    sira: g.siralamada ? s.once + 1 : null, toplam: s.toplam, seri: await seriHesapla(db, o),
  };
}
