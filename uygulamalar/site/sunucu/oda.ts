/** Arkadaş odaları: aynı bulmaca, aynı anda başlar, ilk bitiren kazanır. İstemci 2 sn'de bir durumu sorar. */
import { randomInt } from 'node:crypto';
import type { SeviyeId } from '@mavisudoku/motor';
import { veritabani } from './db.ts';
import { numaraliBulmaca } from './bulmaca.ts';
import { rastgeleNo, seviyeMi } from '../lib/seviye.ts';
import { puanHesapla } from '../lib/puan.ts';
import { gunAnahtari } from '../lib/tarih.ts';

const HARF = 'ABCDEFGHJKLMNPRSTUVYZ23456789';
export const EN_FAZLA_UYE = 8;
export const kodMu = (k: string) => /^[A-Z0-9]{5}$/.test(k);

export async function odaKur(sahip: string, seviye: SeviyeId, kapasite: number): Promise<string> {
  const kisi = Math.max(2, Math.min(EN_FAZLA_UYE, Math.floor(kapasite) || 2));
  const vt = await veritabani();
  const no = rastgeleNo(seviye, () => randomInt(1_000_000) / 1_000_000);
  for (let k = 0; k < 10; k++) {
    const kod = Array.from({ length: 5 }, () => HARF[randomInt(HARF.length)]).join('');
    const r = await vt.sorgu('INSERT INTO y_oda (kod, no, seviye, sahip, kapasite) VALUES ($1,$2,$3,$4,$5) ON CONFLICT DO NOTHING RETURNING kod', [kod, no, seviye, sahip, kisi]);
    if (r.length) { await katil(kod, sahip); return kod; }
  }
  throw new Error('Oda kurulamadı');
}

export async function katil(kod: string, oyuncu: string): Promise<string | null> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ baslangic: Date | null; kapasite: number }>('SELECT baslangic, kapasite FROM y_oda WHERE kod = $1', [kod]);
  if (!oda) return 'Oda bulunamadı.';
  const [uye] = await vt.sorgu('SELECT 1 FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu]);
  if (uye) return null;
  if (oda.baslangic) return 'Bu odada oyun başladı.';
  const [say] = await vt.sorgu<{ n: string }>('SELECT count(*) AS n FROM y_oda_uye WHERE kod = $1', [kod]);
  if (Number(say.n) >= oda.kapasite) return `Oda dolu (${oda.kapasite} kişilik).`;
  await vt.sorgu('INSERT INTO y_oda_uye (kod, oyuncu_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [kod, oyuncu]);
  return null;
}

export async function baslat(kod: string, oyuncu: string): Promise<string | null> {
  const vt = await veritabani();
  const r = await vt.sorgu("UPDATE y_oda SET baslangic = now() + interval '3 seconds' WHERE kod = $1 AND sahip = $2 AND baslangic IS NULL RETURNING kod", [kod, oyuncu]);
  return r.length ? null : 'Oyunu yalnızca odayı kuran başlatabilir.';
}

export async function ilerleme(kod: string, oyuncu: string, dolu: number, hata: number) {
  const vt = await veritabani();
  await vt.sorgu('UPDATE y_oda_uye SET dolu = GREATEST(dolu, $3), hata = GREATEST(hata, $4), son_gorulme = now() WHERE kod = $1 AND oyuncu_id = $2 AND bitis IS NULL', [kod, oyuncu, Math.max(0, Math.min(81, dolu | 0)), Math.max(0, Math.min(99, hata | 0))]);
}

export async function bitir(kod: string, oyuncu: string, cevap: string, hata: number, ipucu: number): Promise<string | null> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ no: number; seviye: SeviyeId; baslangic: Date | null }>('SELECT no, seviye, baslangic FROM y_oda WHERE kod = $1', [kod]);
  if (!oda?.baslangic) return 'Oyun başlamadı.';
  const b = numaraliBulmaca(oda.no);
  if (!b || b.cozum !== cevap) return 'Çözüm doğru değil.';
  const sure = Math.max(1, Math.round((Date.now() - new Date(oda.baslangic).getTime()) / 1000));
  const puan = puanHesapla(oda.seviye, sure, hata, ipucu);
  const n = b.bulmaca.split('').filter((c) => c === '0').length;
  await vt.sorgu('UPDATE y_oda_uye SET bitis = now(), sure = $3, puan = $4, hata = $5, dolu = $6 WHERE kod = $1 AND oyuncu_id = $2 AND bitis IS NULL', [kod, oyuncu, sure, puan, hata, n]);
  await vt.sorgu('INSERT INTO y_sonuc (oyuncu_id, kimlik, seviye, gunluk, gun, sure, hata, ipucu, puan) VALUES ($1,$2,$3,false,$4,$5,$6,$7,$8) ON CONFLICT DO NOTHING',
    [oyuncu, `no:${oda.no}`, oda.seviye, gunAnahtari(), sure, hata, ipucu, puan]);
  return null;
}

/** Oyun sırasında "Oyundan çık": oyuncu tabloda kalır, en sona "çıktı" olarak yazılır. Başlamadan çıkan odadan silinir. */
export async function cik(kod: string, oyuncu: string): Promise<void> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ baslangic: Date | null; sahip: string }>('SELECT baslangic, sahip FROM y_oda WHERE kod = $1', [kod]);
  if (!oda) return;
  if (oda.baslangic) await vt.sorgu('UPDATE y_oda_uye SET ayrildi = now() WHERE kod = $1 AND oyuncu_id = $2 AND bitis IS NULL AND ayrildi IS NULL', [kod, oyuncu]);
  else if (oda.sahip !== oyuncu) await vt.sorgu('DELETE FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu]);
}

/** Rövanş: aynı seviye ve kişi sayısıyla yeni oda. İlk isteyen kurar, diğerleri aynı odaya katılır. */
export async function rovans(kod: string, oyuncu: string): Promise<{ kod?: string; hata?: string }> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ seviye: string; kapasite: number; sonraki: string | null }>('SELECT seviye, kapasite, sonraki FROM y_oda WHERE kod = $1', [kod]);
  if (!oda || !seviyeMi(oda.seviye)) return { hata: 'Oda bulunamadı.' };
  const [uye] = await vt.sorgu('SELECT 1 FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu]);
  if (!uye) return { hata: 'Bu odada değilsin.' };
  const katilVar = async (yeni: string) => { const h = await katil(yeni, oyuncu); return h ? { hata: h } : { kod: yeni }; };
  if (oda.sonraki) return katilVar(oda.sonraki);
  const yeni = await odaKur(oyuncu, oda.seviye, oda.kapasite);
  const r = await vt.sorgu('UPDATE y_oda SET sonraki = $2 WHERE kod = $1 AND sonraki IS NULL RETURNING kod', [kod, yeni]);
  if (r.length) return { kod: yeni };
  // Aynı anda başkası da kurdu: kendi odamızı silip onunkine katılırız
  await vt.sorgu('DELETE FROM y_oda WHERE kod = $1', [yeni]);
  const [s] = await vt.sorgu<{ sonraki: string }>('SELECT sonraki FROM y_oda WHERE kod = $1', [kod]);
  return katilVar(s.sonraki);
}

export interface OdaDurumu {
  kod: string; seviye: SeviyeId; no: number; kapasite: number; sahipBen: boolean; uyeyim: boolean;
  baslangic: string | null; simdi: string; bosHucre: number;
  /** Oyun başladı ve herkes ya bitirdi ya oyundan çıktı */
  herkesBitti: boolean;
  /** Rövanş odası kurulduysa kodu ve kuranın rumuzu */
  sonraki: { kod: string; kuran: string } | null;
  uyeler: { rumuz: string; dolu: number; hata: number; sure: number | null; puan: number | null; ben: boolean; sahip: boolean; cevrimici: boolean; ayrildi: boolean }[];
}

export async function odaDurumu(kod: string, oyuncu: string | null): Promise<OdaDurumu | null> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ no: number; seviye: string; sahip: string; baslangic: Date | null; kapasite: number; sonraki: string | null; sonraki_kuran: string | null }>(
    `SELECT o.no, o.seviye, o.sahip, o.baslangic, o.kapasite, o.sonraki,
       (SELECT y.rumuz FROM y_oda s JOIN y_oyuncu y ON y.id = s.sahip WHERE s.kod = o.sonraki) AS sonraki_kuran
     FROM y_oda o WHERE o.kod = $1`, [kod]);
  if (!oda || !seviyeMi(oda.seviye)) return null;
  if (oyuncu) await vt.sorgu('UPDATE y_oda_uye SET son_gorulme = now() WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu]);
  const uyeler = await vt.sorgu<{ oyuncu_id: string; rumuz: string; dolu: number; hata: number; sure: number | null; puan: number | null; bitis: Date | null; ayrildi: Date | null; canli: boolean }>(
    `SELECT u.oyuncu_id, o.rumuz, u.dolu, u.hata, u.sure, u.puan, u.bitis, u.ayrildi, (u.son_gorulme > now() - interval '15 seconds') AS canli
     FROM y_oda_uye u JOIN y_oyuncu o ON o.id = u.oyuncu_id WHERE u.kod = $1 ORDER BY u.bitis ASC NULLS LAST, (u.ayrildi IS NOT NULL), u.dolu DESC, o.rumuz`, [kod]);
  const b = numaraliBulmaca(oda.no);
  return {
    kod, seviye: oda.seviye, no: oda.no, kapasite: oda.kapasite, sahipBen: oda.sahip === oyuncu, uyeyim: uyeler.some((u) => u.oyuncu_id === oyuncu),
    baslangic: oda.baslangic ? new Date(oda.baslangic).toISOString() : null, simdi: new Date().toISOString(),
    bosHucre: b ? [...b.bulmaca].filter((c) => c === '0').length : 81,
    sonraki: oda.sonraki && oda.sonraki_kuran ? { kod: oda.sonraki, kuran: oda.sonraki_kuran } : null,
    herkesBitti: !!oda.baslangic && uyeler.length > 0 && uyeler.every((u) => u.bitis || u.ayrildi),
    uyeler: uyeler.map((u) => ({ rumuz: u.rumuz, dolu: u.dolu, hata: u.hata, sure: u.sure, puan: u.puan, ben: u.oyuncu_id === oyuncu, sahip: u.oyuncu_id === oda.sahip, cevrimici: u.canli, ayrildi: !u.bitis && !!u.ayrildi })),
  };
}

export interface Mucadele {
  kod: string; seviye: SeviyeId; kisi: number; bitti: boolean; dakikaOnce: number;
  /** Bitirenler, bitiriş sırasıyla (ilki kazanan); en çok 3 */
  ilkler: { rumuz: string; sure: number; puan: number | null }[];
}

/** "Arkadaşınla oyna" sayfası için son mücadeleler: en az iki kişilik, en az biri bitirmiş odalar (son 7 gün) */
export async function sonMucadeleler(adet = 8): Promise<Mucadele[]> {
  const vt = await veritabani();
  const odalar = await vt.sorgu<{ kod: string; seviye: string; kisi: string; acik: string; son: Date }>(
    `SELECT o.kod, o.seviye, count(*) AS kisi, count(*) FILTER (WHERE u.bitis IS NULL AND u.ayrildi IS NULL) AS acik, max(u.bitis) AS son
     FROM y_oda o JOIN y_oda_uye u ON u.kod = o.kod
     WHERE o.baslangic IS NOT NULL AND o.baslangic > now() - interval '7 days'
     GROUP BY o.kod, o.seviye HAVING count(*) >= 2 AND count(u.bitis) >= 1
     ORDER BY max(u.bitis) DESC LIMIT $1`, [Math.max(1, Math.min(20, adet))]);
  if (!odalar.length) return [];
  const kodlar = odalar.map((o) => o.kod);
  const bitenler = await vt.sorgu<{ kod: string; rumuz: string; sure: number; puan: number | null }>(
    `SELECT u.kod, y.rumuz, u.sure, u.puan FROM y_oda_uye u JOIN y_oyuncu y ON y.id = u.oyuncu_id
     WHERE u.kod IN (${kodlar.map((_, i) => `$${i + 1}`).join(',')}) AND u.bitis IS NOT NULL ORDER BY u.bitis ASC`, kodlar);
  return odalar.filter((o) => seviyeMi(o.seviye)).map((o) => ({
    kod: o.kod, seviye: o.seviye as SeviyeId, kisi: Number(o.kisi), bitti: Number(o.acik) === 0,
    dakikaOnce: Math.max(0, Math.round((Date.now() - new Date(o.son).getTime()) / 60000)),
    ilkler: bitenler.filter((b) => b.kod === o.kod).slice(0, 3).map(({ rumuz, sure, puan }) => ({ rumuz, sure, puan })),
  }));
}
