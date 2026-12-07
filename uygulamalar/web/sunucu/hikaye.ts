/**
 * Instagram hikâyesi görseli için oyuncunun bir bulmacadaki GERÇEK sonucu.
 * Veriler istemciden değil veritabanından gelir: kimse sahte süreyle görsel üretemez.
 */
import type { SeviyeId } from '@mavisudoku/motor';
import type { Veritabani } from './db.ts';
import type { Oyuncu } from './kimlik.ts';
import { OyunHatasi, seriHesapla, siralamaAdi, type AdSatiri } from './oyun.ts';
import { macDurumu } from './mac.ts';
import { rakiplerim } from './mucadele.ts';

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
  // Sıra, sonuç ekranındakiyle aynı kural: puanı büyük ya da eşit puanda süresi kısa olanlar öndedir
  const [s] = await db.sorgu<{ once: number; toplam: number }>(
    `SELECT count(*) FILTER (WHERE id <> $4 AND (puan > $2 OR (puan = $2 AND sure < $3)))::int AS once,
            count(*)::int AS toplam
     FROM oyunlar WHERE bulmaca_id = $1 AND siralamada`, [bulmacaId, g.puan, g.sure, g.id]);
  return {
    bulmacaId, seviye: g.seviye, bulmaca: g.bulmaca, ad: siralamaAdi(g).ad,
    sure: g.sure, puan: g.puan, hata: g.hata, siralamada: g.siralamada,
    sira: g.siralamada ? s.once + 1 : null, toplam: s.toplam, seri: await seriHesapla(db, o),
  };
}

export interface MacHikayesi { macId: number; ben: string; rakip: string; seviye: SeviyeId; kazandi: boolean; sure: number | null; rakipSure: number | null; skorBen: number; skorRakip: number }

/** Maç hikâyesi: maç sonuçlanınca iki oyuncu da (kazanan da kaybeden de) veritabanındaki gerçek sonuçla üretebilir */
export async function macHikayesiVerisi(db: Veritabani, o: Oyuncu | null, macId: number): Promise<MacHikayesi> {
  const d = await macDurumu(db, o, macId);
  const kazandi = d.sonuc === 'kazandin' && d.ben.sure != null;
  if (!kazandi && d.sonuc !== 'kaybettin') throw new OyunHatasi('Bu görsel maç sonuçlanınca hazırlanır.', 403);
  const skor = (await rakiplerim(db, o, 200)).find((r) => r.rumuz === d.rakip.rumuz);
  return {
    macId, ben: d.ben.rumuz, rakip: d.rakip.rumuz, seviye: d.seviye, kazandi, sure: d.ben.bitti ? d.ben.sure : null, rakipSure: d.rakip.bitti ? d.rakip.sure : null,
    skorBen: skor?.ben ?? (kazandi ? 1 : 0), skorRakip: skor?.o ?? (kazandi ? 0 : 1),
  };
}
