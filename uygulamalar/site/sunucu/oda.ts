/** Arkadaş odaları: aynı bulmaca, aynı anda başlar, ilk bitiren kazanır. İstemci 2 sn'de bir durumu sorar. */
import { randomInt } from 'node:crypto';
import type { SeviyeId } from '@mavisudoku/motor';
import { veritabani } from './db.ts';
import { numaraliBulmaca } from './bulmaca.ts';
import { rastgeleNo, seviyeMi } from '../lib/seviye.ts';
import { puanHesapla } from '../lib/puan.ts';
import { gunAnahtari } from '../lib/tarih.ts';
import { aramizdaki } from './arkadas.ts';
import { filtrele, kopyaMi } from './filtre.ts';
import { SEVIYE } from '../lib/seviye.ts';
import { amblemBilgileri } from './kazanim.ts';
import { RENKLER } from './profil.ts';
import { mucadeleGuncelle, madalyalarim } from './mucadele.ts';
import { seriOzeti } from './seri.ts';
const renkSec = (r: string | null | undefined) => (r && (RENKLER as readonly string[]).includes(r) ? r : RENKLER[0]);

const HARF = 'ABCDEFGHJKLMNPRSTUVYZ23456789';
export const EN_FAZLA_UYE = 8;
/** Rakip arayan boş masa bu kadar dakika sonra listeden kalkar ve kapanır */
export const MASA_DK = 10;
export const kodMu = (k: string) => /^[A-Z0-9]{5}$/.test(k);

/** Odayı kurar; kurucu (sahip) başlatma yetkisini taşır. katilan verilirse (rövanş) kurucu yerine o oturur,
 *  kurucunun yeri ona ayrılır ve kurucu Rövanş'a basınca katılır. */
export async function odaKur(sahip: string, seviye: SeviyeId, kapasite: number, katilan: string = sahip, izlenebilir = false): Promise<string> {
  const kisi = Math.max(2, Math.min(EN_FAZLA_UYE, Math.floor(kapasite) || 2));
  const vt = await veritabani();
  const no = rastgeleNo(seviye, () => randomInt(1_000_000) / 1_000_000);
  for (let k = 0; k < 10; k++) {
    const kod = Array.from({ length: 5 }, () => HARF[randomInt(HARF.length)]).join('');
    const r = await vt.sorgu('INSERT INTO y_oda (kod, no, seviye, sahip, kapasite, izlenebilir) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT DO NOTHING RETURNING kod',
      [kod, no, seviye, sahip, kisi, izlenebilir && !SEVIYE[seviye].cocuk]);
    if (r.length) { await katil(kod, katilan); return kod; }
  }
  throw new Error('Oda kurulamadı');
}

export async function katil(kod: string, oyuncu: string): Promise<string | null> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ baslangic: Date | null; kapasite: number; sahip: string; eslesme: boolean }>('SELECT baslangic, kapasite, sahip, eslesme FROM y_oda WHERE kod = $1', [kod]);
  if (!oda) return 'Oda bulunamadı.';
  const [uye] = await vt.sorgu('SELECT 1 FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu]);
  if (uye) return null;
  if (oda.baslangic) return oda.eslesme ? 'Bu masaya başkası oturdu.' : 'Bu odada oyun başladı.';
  if (oda.eslesme && oyuncu !== oda.sahip) {
    // Rakip arayan masa: ikinci kişi oturunca yarış hemen başlar. Başlangıcı yalnızca bir istek alabilir, iki kişi aynı anda oturamaz.
    const r = await vt.sorgu(
      `UPDATE y_oda SET baslangic = now() + interval '3 seconds'
       WHERE kod = $1 AND baslangic IS NULL AND olusturma > now() - interval '${MASA_DK} minutes'
         AND (SELECT count(*) FROM y_oda_uye WHERE kod = $1) = 1 RETURNING kod`, [kod]);
    if (!r.length) return 'Bu masa artık açık değil.';
    await vt.sorgu('INSERT INTO y_oda_uye (kod, oyuncu_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [kod, oyuncu]);
    return null;
  }
  const [say] = await vt.sorgu<{ n: string; sahip_var: boolean }>('SELECT count(*) AS n, bool_or(oyuncu_id = $2) AS sahip_var FROM y_oda_uye WHERE kod = $1', [kod, oda.sahip]);
  // Rövanş odasında kurucu henüz gelmediyse onun yeri boş tutulur
  const sinir = oyuncu !== oda.sahip && !say.sahip_var ? oda.kapasite - 1 : oda.kapasite;
  if (Number(say.n) >= sinir) return `Oda dolu (${oda.kapasite} kişilik).`;
  await vt.sorgu('INSERT INTO y_oda_uye (kod, oyuncu_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [kod, oyuncu]);
  return null;
}

/** Kurucu, odada ondan başka kimse yokken ve oyun başlamadan odayı (ya da rakip arayan masasını) kapatabilir. */
export async function kapat(kod: string, oyuncu: string): Promise<string | null> {
  const vt = await veritabani();
  const r = await vt.sorgu(
    `DELETE FROM y_oda o WHERE o.kod = $1 AND o.sahip = $2 AND o.baslangic IS NULL
       AND NOT EXISTS (SELECT 1 FROM y_oda_uye u WHERE u.kod = $1 AND u.oyuncu_id <> $2) RETURNING kod`, [kod, oyuncu]);
  return r.length ? null : 'Odada başkası var ya da oyun başladı, kapatılamaz.';
}

export async function baslat(kod: string, oyuncu: string): Promise<string | null> {
  const vt = await veritabani();
  const r = await vt.sorgu("UPDATE y_oda SET baslangic = now() + interval '3 seconds' WHERE kod = $1 AND sahip = $2 AND baslangic IS NULL RETURNING kod", [kod, oyuncu]);
  return r.length ? null : 'Oyunu yalnızca odayı kuran başlatabilir.';
}

/** Dışarıdan izleme ayarı: yalnızca kurucu, oyun başlamadan açıp kapatabilir. Rakip bul masalarında ve çocuk seviyelerinde yoktur. */
export async function izlemeAyarla(kod: string, oyuncu: string, acik: boolean): Promise<string | null> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ seviye: string; eslesme: boolean }>('SELECT seviye, eslesme FROM y_oda WHERE kod = $1 AND sahip = $2 AND baslangic IS NULL', [kod, oyuncu]);
  if (!oda) return 'İzleme ayarını yalnızca odayı kuran, oyun başlamadan değiştirebilir.';
  if (!izlemeTuruMu(oda)) return 'Bu odada izleme yok.';
  await vt.sorgu('UPDATE y_oda SET izlenebilir = $2 WHERE kod = $1', [kod, acik]);
  return null;
}

/** Kurucu, oyun başlamadan seviyeyi ve kişi sayısını değiştirir. Seviye değişirse bulmaca yeniden seçilir;
 *  kişi sayısı odadaki oyuncu sayısının altına inemez. Çocuk seviyesinde izleme kapanır. */
export async function ayarDegistir(kod: string, oyuncu: string, seviye: string, kapasite: number): Promise<string | null> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ seviye: string; eslesme: boolean; izlenebilir: boolean }>('SELECT seviye, eslesme, izlenebilir FROM y_oda WHERE kod = $1 AND sahip = $2 AND baslangic IS NULL', [kod, oyuncu]);
  if (!oda) return 'Ayarları yalnızca odayı kuran, oyun başlamadan değiştirebilir.';
  if (oda.eslesme) return 'Rakip arayan masada ayar değiştirilemez.';
  if (!seviyeMi(seviye)) return 'Geçersiz seviye.';
  const [say] = await vt.sorgu<{ n: string }>('SELECT count(*) AS n FROM y_oda_uye WHERE kod = $1', [kod]);
  const kisi = Math.max(2, Number(say?.n ?? 0), Math.min(EN_FAZLA_UYE, Math.floor(kapasite) || 2));
  const no = seviye === oda.seviye ? null : rastgeleNo(seviye, () => randomInt(1_000_000) / 1_000_000);
  await vt.sorgu('UPDATE y_oda SET seviye = $2, kapasite = $3, no = COALESCE($4, no), izlenebilir = izlenebilir AND NOT $5 WHERE kod = $1 AND baslangic IS NULL',
    [kod, seviye, kisi, no, !!SEVIYE[seviye].cocuk]);
  return null;
}

/** Oyuncu "İzlenmek istemiyorum" der (ya da vazgeçer). Biri istemezse maç kimseye gösterilmez; oyun sırasında da değiştirilebilir. */
/** Oyuncu bu odada sohbeti kapattı ya da yeniden açtı; diğer oyuncular "sohbeti kapattı" görür */
export async function sohbetAyarla(kod: string, oyuncu: string, kapali: boolean): Promise<void> {
  const vt = await veritabani();
  await vt.sorgu('UPDATE y_oda_uye SET sohbet_kapali = $3 WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu, kapali]);
}

export async function izinDegistir(kod: string, oyuncu: string, izlenmesin: boolean): Promise<void> {
  const vt = await veritabani();
  await vt.sorgu('UPDATE y_oda_uye SET izlenmesin = $3 WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu, izlenmesin]);
}

/** Bu tür odada dışarıdan izleme olabilir mi: rakip bul masası değil, çocuk seviyesi değil */
const izlemeTuruMu = (oda: { eslesme: boolean; seviye: string }) => !oda.eslesme && seviyeMi(oda.seviye) && !SEVIYE[oda.seviye].cocuk;
/** İzleyen sayısı: son 15 saniyede izleme sayfasında görülenler */
const IZLEYEN_SAY = `(SELECT count(*) FROM y_oda_izleyen i WHERE i.kod = o.kod AND i.son_gorulme > now() - interval '15 seconds')`;
/** Dışarıdan izlenebilen maç: kurucu açmış, kimse "istemiyorum" dememiş, oyun sürüyor, en az iki kişi */
const CANLI_MAC = `o.izlenebilir AND NOT o.eslesme AND o.baslangic IS NOT NULL AND o.baslangic <= now() AND o.baslangic > now() - interval '3 hours' AND o.kapanis IS NULL
  AND NOT EXISTS (SELECT 1 FROM y_oda_uye u WHERE u.kod = o.kod AND u.izlenmesin)
  AND (SELECT count(*) FROM y_oda_uye u WHERE u.kod = o.kod) >= 2`;
/** İzleyenle odadaki oyunculardan biri arasında (iki yönden biri) engel var mı */
const ENGEL_VAR = `EXISTS (SELECT 1 FROM y_oda_uye u JOIN y_engel e ON (e.engelleyen = u.oyuncu_id AND e.engellenen = $IZ) OR (e.engelleyen = $IZ AND e.engellenen = u.oyuncu_id) WHERE u.kod = o.kod)`;

/** Hâlâ çözen oyuncunun tahtasında yanlış hücreler ('1'), çözümü göndermeden işaretlemek için */
export function yanlisMaske(bulmaca: string, cozum: string, tahta: string): string {
  return [...bulmaca].map((b, i) => (b === '0' && tahta[i] && tahta[i] !== '0' && tahta[i] !== cozum[i] ? '1' : '0')).join('');
}

export interface CanliMac { kod: string; seviye: SeviyeId; dakika: number; izleyen: number; oyuncular: { rumuz: string; yuzde: number; bitti: boolean }[] }

/** "Şu an oynananlar": dışarıdan izlenebilen, süren maçlar. İzleyenin oynadığı maç ve izleyenle oyunculardan biri arasında
 *  engel olan maç listede çıkmaz. Oyuncuların en az biri son 30 sn içinde görülmüş olmalı. */
export async function canliMaclar(izleyen: string | null, adet = 6): Promise<CanliMac[]> {
  const vt = await veritabani();
  const odalar = await vt.sorgu<{ kod: string; no: number; seviye: string; gecen: string; izleyen: string }>(
    `SELECT o.kod, o.no, o.seviye, EXTRACT(EPOCH FROM (now() - o.baslangic)) AS gecen, ${IZLEYEN_SAY} AS izleyen
     FROM y_oda o
     WHERE ${CANLI_MAC}
       AND EXISTS (SELECT 1 FROM y_oda_uye u WHERE u.kod = o.kod AND u.bitis IS NULL AND u.ayrildi IS NULL AND u.son_gorulme > now() - interval '30 seconds')
       AND NOT EXISTS (SELECT 1 FROM y_oda_uye u WHERE u.kod = o.kod AND u.oyuncu_id = $2)
       AND NOT ${ENGEL_VAR.replaceAll('$IZ', '$2')}
     ORDER BY ${IZLEYEN_SAY} DESC, o.baslangic DESC LIMIT $1`, [Math.max(1, Math.min(20, adet)) + 4, izleyen ?? '']);
  const uygun = odalar.filter((o) => seviyeMi(o.seviye) && !SEVIYE[o.seviye].cocuk).slice(0, adet);
  if (!uygun.length) return [];
  const uyeler = await vt.sorgu<{ kod: string; rumuz: string; dolu: number; bitis: Date | null }>(
    `SELECT u.kod, y.rumuz, u.dolu, u.bitis FROM y_oda_uye u JOIN y_oyuncu y ON y.id = u.oyuncu_id
     WHERE u.kod IN (${uygun.map((_, i) => `$${i + 1}`).join(',')}) AND u.ayrildi IS NULL ORDER BY u.bitis ASC NULLS LAST, u.dolu DESC, y.rumuz`, uygun.map((o) => o.kod));
  return uygun.map((o) => {
    const b = numaraliBulmaca(o.no);
    const bos = b ? [...b.bulmaca].filter((c) => c === '0').length : 81;
    return {
      kod: o.kod, seviye: o.seviye as SeviyeId, dakika: Math.max(0, Math.floor(Number(o.gecen) / 60)), izleyen: Number(o.izleyen),
      oyuncular: uyeler.filter((u) => u.kod === o.kod).map((u) => ({ rumuz: u.rumuz, yuzde: u.bitis ? 100 : Math.min(100, Math.round((u.dolu / bos) * 100)), bitti: !!u.bitis })),
    };
  });
}

export type IzlemeDurumu =
  | { durum: 'kapali' }
  | { durum: 'uye' }
  | {
    durum: 'acik' | 'bitti'; kod: string; seviye: SeviyeId; bulmaca: string; izleyen: number;
    /** Hâlâ çözenlerin tahtası ve yanlış hücreleri; bitiren ya da bırakanın tahtası gösterilmez (çözümü ele vermesin) */
    oyuncular: { rumuz: string; yuzde: number; hata: number; bitti: boolean; sure: number | null; birakti: boolean; tahta: string | null; yanlis: string | null }[];
  };

/** Dışarıdan izleyenin gördüğü: yalnızca sudoku tahtaları. Çözüm hiç gönderilmez. İzleyen odadaki bir oyuncuysa oda sayfasına
 *  gönderilir; izlemeye kapalıysa ya da engel varsa yalnızca "kapalı" döner (engellendiği söylenmez). Her istek izleyeni sayar. */
export async function izlemeDurumu(kod: string, izleyen: string): Promise<IzlemeDurumu> {
  const vt = await veritabani();
  const [uye] = await vt.sorgu('SELECT 1 FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2', [kod, izleyen]);
  if (uye) return { durum: 'uye' };
  const [oda] = await vt.sorgu<{ no: number; seviye: string; kapanis: Date | null; uygun: boolean; engel: boolean }>(
    `SELECT o.no, o.seviye, o.kapanis, (${CANLI_MAC.replace('AND o.kapanis IS NULL', '')}) AS uygun, ${ENGEL_VAR.replaceAll('$IZ', '$2')} AS engel
     FROM y_oda o WHERE o.kod = $1`, [kod, izleyen]);
  if (!oda || !oda.uygun || oda.engel || !izlemeTuruMu({ eslesme: false, seviye: oda.seviye })) return { durum: 'kapali' };
  const b = numaraliBulmaca(oda.no);
  if (!b) return { durum: 'kapali' };
  if (!oda.kapanis) {
    await vt.sorgu(`INSERT INTO y_oda_izleyen (kod, oyuncu_id) VALUES ($1,$2) ON CONFLICT (kod, oyuncu_id) DO UPDATE SET son_gorulme = now()`, [kod, izleyen]);
  }
  const [say] = await vt.sorgu<{ n: string }>(`SELECT count(*) AS n FROM y_oda_izleyen WHERE kod = $1 AND son_gorulme > now() - interval '15 seconds'`, [kod]);
  const uyeler = await vt.sorgu<{ rumuz: string; dolu: number; hata: number; bitis: Date | null; ayrildi: Date | null; sure: number | null; tahta: string | null }>(
    `SELECT y.rumuz, u.dolu, u.hata, u.bitis, u.ayrildi, u.sure, u.tahta FROM y_oda_uye u JOIN y_oyuncu y ON y.id = u.oyuncu_id
     WHERE u.kod = $1 ORDER BY u.bitis ASC NULLS LAST, u.ayrildi DESC NULLS FIRST, u.dolu DESC, y.rumuz`, [kod]);
  const bos = [...b.bulmaca].filter((c) => c === '0').length;
  return {
    durum: oda.kapanis ? 'bitti' : 'acik', kod, seviye: oda.seviye as SeviyeId, bulmaca: b.bulmaca, izleyen: Number(say?.n ?? 0),
    oyuncular: uyeler.map((u) => {
      const cozuyor = !oda.kapanis && !u.bitis && !u.ayrildi;
      const tahta = cozuyor && u.tahta && u.tahta.length === b.bulmaca.length ? u.tahta : null;
      return {
        rumuz: u.rumuz, yuzde: u.bitis ? 100 : Math.min(100, Math.round((u.dolu / bos) * 100)), hata: u.hata, bitti: !!u.bitis, sure: u.sure, birakti: !u.bitis && !!u.ayrildi,
        tahta: tahta ?? (cozuyor ? b.bulmaca : null), yanlis: tahta ? yanlisMaske(b.bulmaca, b.cozum, tahta) : null,
      };
    }),
  };
}

/** Tahta: hücre başına bir rakam (0 = boş). Bitiren oyuncular izlerken bunu görür; kısmi puan da bundan hesaplanır. */
const tahtaMi = (t: unknown): t is string => typeof t === 'string' && /^[0-9]{16}$|^[0-9]{36}$|^[0-9]{81}$/.test(t);

export async function ilerleme(kod: string, oyuncu: string, dolu: number, hata: number, ipucu = 0, tahta: unknown = null) {
  const vt = await veritabani();
  await vt.sorgu(
    `UPDATE y_oda_uye SET dolu = GREATEST(dolu, $3), hata = GREATEST(hata, $4), ipucu = GREATEST(ipucu, $5), tahta = COALESCE($6, tahta), son_gorulme = now()
     WHERE kod = $1 AND oyuncu_id = $2 AND bitis IS NULL AND ayrildi IS NULL
       AND NOT EXISTS (SELECT 1 FROM y_oda WHERE kod = $1 AND kapanis IS NOT NULL)`,
    [kod, oyuncu, Math.max(0, Math.min(81, dolu | 0)), Math.max(0, Math.min(99, hata | 0)), Math.max(0, Math.min(99, ipucu | 0)), tahtaMi(tahta) ? tahta : null]);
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
  // Oyun kapandıysa ya da oyuncu bırakmışsa bitiş yazılmaz; puan yalnızca bitiş gerçekten yazıldıysa eklenir
  const r = await vt.sorgu(
    `UPDATE y_oda_uye SET bitis = now(), sure = $3, puan = $4, hata = $5, dolu = $6, ipucu = $7, tahta = $8
     WHERE kod = $1 AND oyuncu_id = $2 AND bitis IS NULL AND ayrildi IS NULL
       AND NOT EXISTS (SELECT 1 FROM y_oda WHERE kod = $1 AND kapanis IS NOT NULL) RETURNING kod`,
    [kod, oyuncu, sure, puan, hata, n, ipucu, cevap]);
  if (!r.length) return 'Bu oyun senin için kapandı.';
  await vt.sorgu('INSERT INTO y_sonuc (oyuncu_id, kimlik, seviye, gunluk, gun, sure, hata, ipucu, puan) VALUES ($1,$2,$3,false,$4,$5,$6,$7,$8) ON CONFLICT DO NOTHING',
    [oyuncu, `no:${oda.no}`, oda.seviye, gunAnahtari(), sure, hata, ipucu, puan]);
  await mucadeleGuncelle(kod).catch((e) => console.error('[mucadele]', e));
  return null;
}

/** "Rakip bitirdi, devam etmek ister misin?" sorusuna "Bitir" denince: oyuncu oyundan çıkar, o ana kadar doğru
 *  doldurduğu hücre oranında puan alır ve bu puan genel puanına eklenir (y_sonuc'ta yarim = true, çözülen sayılmaz).
 *  Yalnızca odada en az bir kişi bitirmişken yapılabilir. Puan sunucuda, kayıtlı tahtadan hesaplanır. */
export async function teslim(kod: string, oyuncu: string, tahta: unknown, hata: number, ipucu: number): Promise<{ puan?: number; hata?: string }> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ no: number; seviye: SeviyeId; baslangic: Date | null; kapanis: Date | null }>('SELECT no, seviye, baslangic, kapanis FROM y_oda WHERE kod = $1', [kod]);
  if (!oda?.baslangic) return { hata: 'Oyun başlamadı.' };
  if (oda.kapanis) return { hata: 'Oyun kapandı.' };
  const [biten] = await vt.sorgu('SELECT 1 FROM y_oda_uye WHERE kod = $1 AND oyuncu_id <> $2 AND bitis IS NOT NULL LIMIT 1', [kod, oyuncu]);
  if (!biten) return { hata: 'Henüz kimse bitirmedi.' };
  await ilerleme(kod, oyuncu, 0, hata, ipucu, tahta);
  const [ben] = await vt.sorgu<{ tahta: string | null; hata: number; ipucu: number }>('SELECT tahta, hata, ipucu FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2 AND bitis IS NULL AND ayrildi IS NULL', [kod, oyuncu]);
  if (!ben) return { hata: 'Bu oyun senin için kapandı.' };
  const b = numaraliBulmaca(oda.no);
  if (!b) return { hata: 'Bulmaca bulunamadı.' };
  let bos = 0, dogru = 0;
  for (let i = 0; i < b.bulmaca.length; i++) if (b.bulmaca[i] === '0') { bos++; if (ben.tahta?.[i] === b.cozum[i]) dogru++; }
  const sure = Math.max(1, Math.round((Date.now() - new Date(oda.baslangic).getTime()) / 1000));
  const puan = bos ? Math.round(puanHesapla(oda.seviye, sure, ben.hata, ben.ipucu) * dogru / bos) : 0;
  const r = await vt.sorgu('UPDATE y_oda_uye SET ayrildi = now(), puan = $3, dolu = $4 WHERE kod = $1 AND oyuncu_id = $2 AND bitis IS NULL AND ayrildi IS NULL RETURNING kod', [kod, oyuncu, puan, dogru]);
  if (!r.length) return { hata: 'Bu oyun senin için kapandı.' };
  if (puan > 0) await vt.sorgu('INSERT INTO y_sonuc (oyuncu_id, kimlik, seviye, gunluk, gun, sure, hata, ipucu, puan, yarim) VALUES ($1,$2,$3,false,$4,$5,$6,$7,$8,true) ON CONFLICT DO NOTHING',
    [oyuncu, `oda:${kod}`, oda.seviye, gunAnahtari(), sure, ben.hata, ben.ipucu, puan]);
  await mucadeleGuncelle(kod).catch((e) => console.error('[mucadele]', e));
  return { puan };
}

/** Oyun sırasında "Oyundan çık": oyuncu tabloda kalır, en sona "çıktı" olarak yazılır. Başlamadan çıkan odadan silinir.
 *  Kimse bitirmeden çıkan karşılaşmayı kaybeder; masada tek kişi kalırsa o kazanır (mucadele.ts). */
export async function cik(kod: string, oyuncu: string): Promise<void> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ baslangic: Date | null; sahip: string }>('SELECT baslangic, sahip FROM y_oda WHERE kod = $1', [kod]);
  if (!oda) return;
  if (oda.baslangic) {
    await vt.sorgu('UPDATE y_oda_uye SET ayrildi = now() WHERE kod = $1 AND oyuncu_id = $2 AND bitis IS NULL AND ayrildi IS NULL', [kod, oyuncu]);
    await mucadeleGuncelle(kod).catch((e) => console.error('[mucadele]', e));
  } else if (oda.sahip !== oyuncu) await vt.sorgu('DELETE FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu]);
}

/** Rövanş: aynı seviye ve kişi sayısıyla yeni oda; diğerleri aynı odaya katılır. Kurucu, Rövanş'a ilk basan değil
 *  önceki odanın kurucusudur. Önceki kurucu oyundan çıktıysa ya da 2 dakikadır görünmüyorsa ilk basan kurucu olur. */
export async function rovans(kod: string, oyuncu: string): Promise<{ kod?: string; hata?: string }> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ seviye: string; kapasite: number; sonraki: string | null; sahip: string; izlenebilir: boolean }>('SELECT seviye, kapasite, sonraki, sahip, izlenebilir FROM y_oda WHERE kod = $1', [kod]);
  if (!oda || !seviyeMi(oda.seviye)) return { hata: 'Oda bulunamadı.' };
  const [uye] = await vt.sorgu('SELECT 1 FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu]);
  if (!uye) return { hata: 'Bu odada değilsin.' };
  const katilVar = async (yeni: string) => { const h = await katil(yeni, oyuncu); return h ? { hata: h } : { kod: yeni }; };
  if (oda.sonraki) return katilVar(oda.sonraki);
  const [kurucuBurada] = oda.sahip === oyuncu ? [] : await vt.sorgu(
    "SELECT 1 FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2 AND ayrildi IS NULL AND son_gorulme > now() - interval '2 minutes'", [kod, oda.sahip]);
  const yeni = await odaKur(kurucuBurada ? oda.sahip : oyuncu, oda.seviye, oda.kapasite, oyuncu, oda.izlenebilir);
  const r = await vt.sorgu('UPDATE y_oda SET sonraki = $2 WHERE kod = $1 AND sonraki IS NULL RETURNING kod', [kod, yeni]);
  if (r.length) return { kod: yeni };
  // Aynı anda başkası da kurdu: kendi odamızı silip onunkine katılırız
  await vt.sorgu('DELETE FROM y_oda WHERE kod = $1', [yeni]);
  const [s] = await vt.sorgu<{ sonraki: string }>('SELECT sonraki FROM y_oda WHERE kod = $1', [kod]);
  return katilVar(s.sonraki);
}

/** Rastgele rakip: aynı seviyede, tek kişinin beklediği ve o kişinin şu an sayfada olduğu bir eşleşme odası varsa
 *  oraya katılır ve oyun hemen başlar; yoksa yeni bir eşleşme odası açılır ve rakip beklenir. */
export async function rakipBul(oyuncu: string, seviye: SeviyeId): Promise<string> {
  const vt = await veritabani();
  const adaylar = await vt.sorgu<{ kod: string }>(
    `SELECT o.kod FROM y_oda o JOIN y_oda_uye u ON u.kod = o.kod
     WHERE o.eslesme AND o.baslangic IS NULL AND o.seviye = $1 AND o.sahip <> $2
       AND o.olusturma > now() - interval '${MASA_DK} minutes'
     GROUP BY o.kod HAVING count(*) = 1 AND max(u.son_gorulme) > now() - interval '10 seconds'
     ORDER BY min(o.olusturma) LIMIT 3`, [seviye, oyuncu]);
  for (const a of adaylar) {
    // Aynı odaya iki kişi aynı anda girmesin: başlangıcı yalnızca bir istek alabilir
    const r = await vt.sorgu("UPDATE y_oda SET baslangic = now() + interval '3 seconds' WHERE kod = $1 AND baslangic IS NULL RETURNING kod", [a.kod]);
    if (!r.length) continue;
    await vt.sorgu('INSERT INTO y_oda_uye (kod, oyuncu_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [a.kod, oyuncu]);
    return a.kod;
  }
  const kod = await odaKur(oyuncu, seviye, 2);
  await vt.sorgu('UPDATE y_oda SET eslesme = true WHERE kod = $1', [kod]);
  return kod;
}

export interface Masa { kod: string; seviye: SeviyeId; rumuz: string; beklemeSn: number; benim: boolean; /** Avatar: profil rengi, unvan ve İlk 100 rozeti kimliği (sunucu hesaplar) */ renk: string; unvan: string; rozet: string | null }

/** Rakip arayan masalar (en yeni üstte): oyun başlamamış, kurucusundan başka kimse yok, kurucusu son 30 sn içinde sayfada
 *  görülmüş ve masa MASA_DK dakikadan eski değil. Rakip Bul'a basan herkesin masası burada görünür, başkası gelip oturabilir.
 *  gizle: bu oyuncuların masaları listelenmez (engellenenler için). */
export async function acikMasalar(oyuncu: string | null, adet = 8, gizle: string[] = []): Promise<Masa[]> {
  const vt = await veritabani();
  const r = await vt.sorgu<{ kod: string; seviye: string; rumuz: string; renk: string | null; sahip: string; bekleme: string }>(
    `SELECT o.kod, o.seviye, y.rumuz, y.renk, o.sahip, EXTRACT(EPOCH FROM (now() - o.olusturma)) AS bekleme
     FROM y_oda o JOIN y_oda_uye u ON u.kod = o.kod JOIN y_oyuncu y ON y.id = o.sahip
     WHERE o.eslesme AND o.baslangic IS NULL AND o.olusturma > now() - interval '${MASA_DK} minutes'
       AND NOT EXISTS (SELECT 1 FROM y_engel e WHERE (e.engelleyen = o.sahip AND e.engellenen = $2) OR (e.engelleyen = $2 AND e.engellenen = o.sahip))
     GROUP BY o.kod, o.seviye, y.rumuz, y.renk, o.sahip, o.olusturma
     HAVING count(*) = 1 AND max(u.son_gorulme) > now() - interval '30 seconds'
     ORDER BY o.olusturma DESC LIMIT $1`, [adet + gizle.length, oyuncu ?? '']);
  const liste = r.filter((m) => seviyeMi(m.seviye) && !gizle.includes(m.sahip)).slice(0, adet);
  const amb = await amblemBilgileri(liste.map((m) => m.sahip)).catch((e) => { console.error('[amblem]', e); return null; });
  return liste.map((m) => ({ kod: m.kod, seviye: m.seviye as SeviyeId, rumuz: m.rumuz, beklemeSn: Math.floor(Number(m.bekleme)), benim: m.sahip === oyuncu,
    renk: renkSec(m.renk), unvan: amb?.get(m.sahip)?.unvan ?? 'caylak', rozet: amb?.get(m.sahip)?.rozet ?? null }));
}

export const TEPKILER = ['👋', '👏', '🔥', '😮', '😅', '😂', '💪', '😎', '🍀'] as const;
/** Hızlı emoji tepkisi: bekleme salonunda ve oyun sırasında (birkaç saniye görünür) */
export async function tepkiVer(kod: string, oyuncu: string, emoji: string): Promise<void> {
  if (!(TEPKILER as readonly string[]).includes(emoji)) return;
  const vt = await veritabani();
  await vt.sorgu('UPDATE y_oda_uye SET tepki = $3, tepki_zaman = now() WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu, emoji]);
}

/** Bu haftanın (pazartesiden beri, TSİ) oda şampiyonları: en az iki kişilik odalarda galibiyet sayısı
 *  (ilk bitiren ya da rakipleri çıkınca masada kalan kazanır, bkz. mucadele.ts) */
export async function haftaninSampiyonlari(adet = 5): Promise<{ rumuz: string; galibiyet: number; oda: number }[]> {
  const vt = await veritabani();
  const r = await vt.sorgu<{ rumuz: string; galibiyet: string; oda: string }>(
    `WITH hafta AS (SELECT (date_trunc('week', now() AT TIME ZONE 'Europe/Istanbul') AT TIME ZONE 'Europe/Istanbul') AS bas),
     odalar AS (SELECT o.kod, o.kazanan FROM y_oda o JOIN y_oda_uye u ON u.kod = o.kod, hafta
                WHERE o.baslangic >= hafta.bas AND o.kazanan IS NOT NULL GROUP BY o.kod, o.kazanan HAVING count(*) >= 2)
     SELECT y.rumuz, count(*) FILTER (WHERE d.kazanan = u.oyuncu_id) AS galibiyet, count(DISTINCT u.kod) AS oda
     FROM y_oda_uye u JOIN odalar d USING (kod) JOIN y_oyuncu y ON y.id = u.oyuncu_id
     GROUP BY y.rumuz HAVING count(*) FILTER (WHERE d.kazanan = u.oyuncu_id) > 0
     ORDER BY count(*) FILTER (WHERE d.kazanan = u.oyuncu_id) DESC, count(DISTINCT u.kod) ASC, y.rumuz LIMIT $1`, [Math.max(1, Math.min(20, adet))]);
  return r.map((x) => ({ rumuz: x.rumuz, galibiyet: Number(x.galibiyet), oda: Number(x.oda) }));
}

/** Oda sohbeti. Rastgele eşleşme odalarında ve çocuk seviyelerinde yalnızca hazır mesajlar yazılabilir. */
export const HAZIR_MESAJLAR = ['Merhaba! 👋', 'Hazırım', 'İyi şanslar! 🍀', 'Hadi başlayalım', 'Bir dakika bekleyin', 'Tebrikler! 🎉', 'Güzel yarıştı', 'Rövanş? 🔁'] as const;
export const MESAJ_UZUNLUK = 120;
const sohbetModu = (oda: { eslesme: boolean; seviye: string }): 'serbest' | 'hazir' =>
  oda.eslesme || (seviyeMi(oda.seviye) && SEVIYE[oda.seviye].cocuk) ? 'hazir' : 'serbest';

export async function mesajGonder(kod: string, oyuncu: string, ham: string): Promise<string | null> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ eslesme: boolean; seviye: string }>('SELECT eslesme, seviye FROM y_oda WHERE kod = $1', [kod]);
  if (!oda) return 'Oda bulunamadı.';
  const [uye] = await vt.sorgu('SELECT 1 FROM y_oda_uye WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu]);
  if (!uye) return 'Yazmak için odada olmalısın.';
  const [sus] = await vt.sorgu('SELECT 1 FROM y_oyuncu WHERE id = $1 AND susturma > now()', [oyuncu]);
  if (sus) return 'Sohbette yazman bir süreliğine kapatıldı. Oynamaya devam edebilirsin.';
  const metin = ham.replace(/\s+/g, ' ').trim().slice(0, MESAJ_UZUNLUK);
  if (!metin) return null;
  if (sohbetModu(oda) === 'hazir' && !(HAZIR_MESAJLAR as readonly string[]).includes(metin)) return 'Bu odada yalnızca hazır mesajlar gönderilebilir.';
  const f = filtrele(metin);
  if (f !== 'temiz') await vt.sorgu('INSERT INTO y_filtre (kod, oyuncu_id, tur) VALUES ($1,$2,$3)', [kod, oyuncu, f]).catch(() => {});
  if (f === 'iletisim') return 'Güvenliğin için bağlantı, telefon numarası ya da e-posta paylaşılamaz.';
  if (f !== 'temiz') return 'Bu mesaj gönderilemedi. Lütfen nazik ol.';
  // Bitiren (ya da bırakan) oyuncu, başkaları hâlâ çözerken sayı ya da yer tarif edemez; hazır mesajlar serbest
  if (!(HAZIR_MESAJLAR as readonly string[]).includes(metin) && kopyaMi(metin)) {
    const [izleyen] = await vt.sorgu(
      `SELECT 1 FROM y_oda o JOIN y_oda_uye u ON u.kod = o.kod AND u.oyuncu_id = $2
       WHERE o.kod = $1 AND o.baslangic IS NOT NULL AND o.kapanis IS NULL AND (u.bitis IS NOT NULL OR u.ayrildi IS NOT NULL)
         AND EXISTS (SELECT 1 FROM y_oda_uye x WHERE x.kod = $1 AND x.bitis IS NULL AND x.ayrildi IS NULL)`, [kod, oyuncu]);
    if (izleyen) return 'Oyun sürerken sayı ya da yer tarif edemezsin. Bitince yazabilirsin.';
  }
  const [say] = await vt.sorgu<{ son: string; dakika: string }>(
    `SELECT count(*) FILTER (WHERE zaman > now() - interval '2 seconds') AS son, count(*) FILTER (WHERE zaman > now() - interval '1 minute') AS dakika
     FROM y_oda_mesaj WHERE kod = $1 AND oyuncu_id = $2`, [kod, oyuncu]);
  if (Number(say.son) > 0 || Number(say.dakika) >= 15) return 'Biraz yavaş: çok hızlı yazıyorsun.';
  await vt.sorgu('INSERT INTO y_oda_mesaj (kod, oyuncu_id, metin) VALUES ($1,$2,$3)', [kod, oyuncu, metin]);
  return null;
}

export interface OdaDurumu {
  kod: string; seviye: SeviyeId; no: number; kapasite: number; sahipBen: boolean; uyeyim: boolean;
  baslangic: string | null; simdi: string; bosHucre: number;
  /** Oyun başladı ve herkes ya bitirdi ya oyundan çıktı */
  herkesBitti: boolean;
  /** Son oyuncu da bitirdi ya da ayrıldı: oyun kapandı, sıralama kesinleşti, artık bitiş yazılmaz */
  kapandi: boolean;
  /** Karşılaşmanın kazananının rumuzu (ilk bitiren ya da rakipleri çıkınca masada kalan); henüz yoksa null */
  kazanan: string | null;
  kazananBen: boolean;
  /** Ben kazandıysam bu karşılaşmayla gelen madalya kimlikleri (lib/madalya.ts) */
  yeniMadalyalar: string[];
  /** Oyun başladıysa bana ait ilerleme: kazanılmış madalya kimlikleri, günlük seri (gün), haftanın oda şampiyonlarındaki yerim */
  benim: { madalyalar: string[]; seri: number; haftaSira: number | null } | null;
  /** Ben bitirdim (ya da bıraktım) ve hâlâ çözen var: diğerlerinin tahtasını izleyebilirim, sohbette kopya süzgeci var */
  izleyici: boolean;
  /** İki kişilik odada oyun başlayınca: bu iki kişinin bütün oda karşılaşmalarındaki galibiyet sayıları (profil ile aynı hesap) */
  aramizda: { ben: number; rakip: number; rakipRumuz: string } | null;
  /** Sohbet: serbest yazı ya da yalnızca hazır mesajlar; son 50 mesaj */
  sohbet: 'serbest' | 'hazir';
  mesajlar: { id: number; rumuz: string; metin: string; ben: boolean }[];
  /** Rastgele rakip eşleşmesi için açılmış oda */
  eslesme: boolean;
  /** Rakip arayan masa için kapanmasına kalan saniye (oyun başlamadıysa); 0 ise masa kapandı */
  masaKalanSn: number | null;
  /** Dışarıdan izleme: bu tür odada yoksa null. acik: kurucu açtı ve kimse "istemiyorum" demedi. izleyen: şu an izleyen sayısı */
  izleme: { ayar: boolean; acik: boolean; benIstemiyorum: boolean; izleyen: number } | null;
  /** Rövanş odası kurulduysa kodu ve kuranın rumuzu */
  sonraki: { kod: string; kuran: string } | null;
  uyeler: {
    rumuz: string; dolu: number; hata: number; sure: number | null; puan: number | null; ben: boolean; sahip: boolean; cevrimici: boolean; ayrildi: boolean; tepki: string | null;
    /** Karşılaşmanın kazananı (bitirmeden de olabilir: rakipleri oyundan çıktı) */
    kazandi: boolean;
    /** Avatar: profil rengi, unvan ve İlk 100 rozeti kimliği (sunucu hesaplar) */
    renk: string; unvan: string; rozet: string | null;
    /** Bütün oda karşılaşmalarındaki galibiyet sayısı (oyun başlamadıysa null) */
    galibiyet: number | null;
    /** "Rakip bitirdi" sorusunda Bitir'e bastı: puan o ana kadarki kısmi puandır */
    yarim: boolean;
    /** Bağlantısı koptu, 2 dakika dolmadı: dönmesi için kalan saniye ("Rakip bekleniyor") */
    bekleniyorSn: number | null;
    /** Yalnızca izleyiciye ve yalnızca hâlâ çözen oyuncular için: güncel tahtası */
    tahta: string | null;
    /** Dışarıdan izlenmek istemiyor */
    izlenmesin: boolean;
    /** Bu odada sohbeti kapattı: mesajları görmüyor */
    sohbetKapali: boolean;
  }[];
}

/** Bu haftanın oda şampiyonları sıralamasında oyuncunun yeri (haftaninSampiyonlari ile aynı hesap); listede yoksa null */
export async function haftalikSiram(oyuncu: string): Promise<number | null> {
  const vt = await veritabani();
  const [r] = await vt.sorgu<{ sira: string }>(
    `WITH hafta AS (SELECT (date_trunc('week', now() AT TIME ZONE 'Europe/Istanbul') AT TIME ZONE 'Europe/Istanbul') AS bas),
     odalar AS (SELECT o.kod, o.kazanan FROM y_oda o JOIN y_oda_uye u ON u.kod = o.kod, hafta
                WHERE o.baslangic >= hafta.bas AND o.kazanan IS NOT NULL GROUP BY o.kod, o.kazanan HAVING count(*) >= 2),
     t AS (SELECT u.oyuncu_id, y.rumuz, count(*) FILTER (WHERE d.kazanan = u.oyuncu_id) AS g, count(DISTINCT u.kod) AS oda
           FROM y_oda_uye u JOIN odalar d USING (kod) JOIN y_oyuncu y ON y.id = u.oyuncu_id
           GROUP BY u.oyuncu_id, y.rumuz HAVING count(*) FILTER (WHERE d.kazanan = u.oyuncu_id) > 0),
     s AS (SELECT oyuncu_id, row_number() OVER (ORDER BY g DESC, oda ASC, rumuz) AS sira FROM t)
     SELECT sira FROM s WHERE oyuncu_id = $1`, [oyuncu]);
  return r ? Number(r.sira) : null;
}

/** Oda ekranındaki özet: oyuncuların karşılaşma galibiyetleri (profildeki ile aynı), iki kişilik odada aranızdaki skor ve
 *  bana ait ilerleme (madalyalar, günlük seri, haftanın oda şampiyonlarındaki yerim). Oda 2 sn'de bir yenilendiği için
 *  60 sn bellekten gelir; kazanan ya da kapanış değişince anahtar değişir, yeniden hesaplanır. */
interface OdaOzeti {
  galibiyet: Record<string, number>;
  aramizda: { sen: number; o: number } | null;
  benim: { madalyalar: string[]; seri: number; haftaSira: number | null } | null;
}
const OZET_SURE = 60_000;
const ozetBellek = new Map<string, { t: number; v: OdaOzeti }>();
async function odaOzeti(anahtar: string, idler: string[], ben: string | null, rakip: string | null): Promise<OdaOzeti> {
  const b = ozetBellek.get(anahtar);
  if (b && Date.now() - b.t < OZET_SURE) return b.v;
  const vt = await veritabani();
  const yer = idler.map((_, i) => '$' + (i + 1)).join(',');
  const [g, ara, mad, seri, hafta] = await Promise.all([
    idler.length
      ? vt.sorgu<{ oyuncu_id: string; g: string }>(`SELECT oyuncu_id, count(*) FILTER (WHERE kazandi) AS g FROM y_mac WHERE oyuncu_id IN (${yer}) GROUP BY oyuncu_id`, idler)
      : Promise.resolve([] as { oyuncu_id: string; g: string }[]),
    ben && rakip ? aramizdaki(ben, rakip).catch((e: unknown) => { console.error('[aramizda]', e); return null; }) : Promise.resolve(null),
    ben ? madalyalarim(ben).catch(() => [] as { id: string; zaman: string }[]) : Promise.resolve([] as { id: string; zaman: string }[]),
    ben ? seriOzeti(ben).then((x) => x.simdi).catch(() => 0) : Promise.resolve(0),
    ben ? haftalikSiram(ben).catch(() => null) : Promise.resolve(null),
  ]);
  const v: OdaOzeti = {
    galibiyet: Object.fromEntries(idler.map((id) => [id, Number(g.find((x) => x.oyuncu_id === id)?.g ?? 0)])),
    aramizda: ara ? { sen: ara.sen, o: ara.o } : null,
    benim: ben ? { madalyalar: mad.map((m) => m.id), seri, haftaSira: hafta } : null,
  };
  if (ozetBellek.size > 2000) ozetBellek.clear();
  ozetBellek.set(anahtar, { t: Date.now(), v });
  return v;
}

export async function odaDurumu(kod: string, oyuncu: string | null): Promise<OdaDurumu | null> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ no: number; seviye: string; sahip: string; baslangic: Date | null; kapanis: Date | null; kapasite: number; sonraki: string | null; sonraki_kuran: string | null; eslesme: boolean; yas: string; izlenebilir: boolean; izleyen: string; kazanan: string | null }>(
    `SELECT o.no, o.seviye, o.sahip, o.baslangic, o.kapanis, o.kazanan, o.kapasite, o.sonraki, o.eslesme, EXTRACT(EPOCH FROM (now() - o.olusturma)) AS yas, o.izlenebilir, ${IZLEYEN_SAY} AS izleyen,
       (SELECT y.rumuz FROM y_oda s JOIN y_oyuncu y ON y.id = s.sahip WHERE s.kod = o.sonraki) AS sonraki_kuran
     FROM y_oda o WHERE o.kod = $1`, [kod]);
  if (!oda || !seviyeMi(oda.seviye)) return null;
  if (oyuncu) await vt.sorgu('UPDATE y_oda_uye SET son_gorulme = now() WHERE kod = $1 AND oyuncu_id = $2', [kod, oyuncu]);
  // Başlatma yetkisi her zaman odayı kurandadır; kurucu bir süre görünmese de (ör. daveti paylaşırken) başkasına geçmez.
  // Tek istisna rövanş odası: önceki kurucu 2 dakika içinde Rövanş'a basıp masaya hiç oturmadıysa yetki ilk oturana geçer.
  if (!oda.baslangic) {
    const yeni = await vt.sorgu<{ oyuncu_id: string }>(
      `UPDATE y_oda SET sahip = (SELECT u.oyuncu_id FROM y_oda_uye u WHERE u.kod = $1 ORDER BY u.katilma LIMIT 1)
       WHERE kod = $1 AND sahip = $2 AND baslangic IS NULL AND olusturma < now() - interval '2 minutes'
         AND NOT EXISTS (SELECT 1 FROM y_oda_uye k WHERE k.kod = $1 AND k.oyuncu_id = $2)
         AND EXISTS (SELECT 1 FROM y_oda_uye u WHERE u.kod = $1)
       RETURNING sahip AS oyuncu_id`, [kod, oda.sahip]);
    if (yeni.length) oda.sahip = yeni[0].oyuncu_id;
  }
  const uyeleriOku = () => vt.sorgu<{ oyuncu_id: string; rumuz: string; renk: string | null; dolu: number; hata: number; sure: number | null; puan: number | null; bitis: Date | null; ayrildi: Date | null; canli: boolean; kopuk: boolean; gecen: string; tepki: string | null; tahta: string | null; beni_engelledi: boolean; izlenmesin: boolean; sohbet_kapali: boolean }>(
    `SELECT u.oyuncu_id, o.rumuz, o.renk, u.dolu, u.hata, u.sure, u.puan, u.bitis, u.ayrildi, u.tahta, u.izlenmesin, u.sohbet_kapali, CASE WHEN u.tepki_zaman > now() - interval '4 seconds' THEN u.tepki END AS tepki, (u.son_gorulme > now() - interval '15 seconds') AS canli, (u.son_gorulme < now() - interval '2 minutes') AS kopuk,
       EXTRACT(EPOCH FROM (now() - u.son_gorulme)) AS gecen,
       EXISTS (SELECT 1 FROM y_engel e WHERE e.engelleyen = u.oyuncu_id AND e.engellenen = $3) AS beni_engelledi
     FROM y_oda_uye u JOIN y_oyuncu o ON o.id = u.oyuncu_id WHERE u.kod = $1
     ORDER BY u.bitis ASC NULLS LAST,
       -- Oyunu yarıda bırakanlar (Oyundan çık'a basan ya da 2 dakikadır bağlantısı olmayan) en sonda; önce çıkan daha aşağıda
       COALESCE(u.ayrildi, CASE WHEN $2::timestamptz IS NOT NULL AND u.son_gorulme < now() - interval '2 minutes' THEN u.son_gorulme END) DESC NULLS FIRST,
       u.dolu DESC, o.rumuz`, [kod, oda.baslangic, oyuncu ?? '']);
  let uyeler = await uyeleriOku();
  // Karşılaşmanın kazananı: ilk bitiren ya da rakipleri çıkınca (ya da 2 dakikadır dönmeyince) masada kalan son oyuncu.
  // Çıkış ve bitişte zaten yazılır; burada yalnızca bağlantısı kopan rakip için gerekir.
  let kazanan = oda.kazanan;
  if (oda.baslangic && new Date(oda.baslangic).getTime() <= Date.now() && !oda.kapanis && !kazanan && uyeler.length >= 2
    && (uyeler.some((u) => u.bitis) || uyeler.filter((u) => !u.ayrildi && !u.kopuk).length === 1)) {
    kazanan = await mucadeleGuncelle(kod).catch((e) => { console.error('[mucadele]', e); return null; });
    if (kazanan) uyeler = await uyeleriOku();
  }
  // Son oyuncu da bitirdi ya da ayrıldı: oyun kapanır, sıralama kesinleşir. 2 dakikadır dönmeyenler "yarıda bıraktı" olarak
  // yazılır (ayrildi = son görüldüğü an), böylece sonradan dönseler de sıralama değişmez. Koşullu güncellemeler aynı anda gelen
  // isteklerde oyunu yalnızca bir kez kapatır; hâlâ çözen biri varsa hiçbir şey değişmez.
  let kapanis = oda.kapanis;
  if (oda.baslangic && !kapanis && uyeler.length > 0 && uyeler.every((u) => u.bitis || u.ayrildi || u.kopuk)) {
    await vt.sorgu(
      `UPDATE y_oda_uye SET ayrildi = son_gorulme WHERE kod = $1 AND bitis IS NULL AND ayrildi IS NULL AND son_gorulme < now() - interval '2 minutes'
         AND NOT EXISTS (SELECT 1 FROM y_oda_uye x WHERE x.kod = $1 AND x.bitis IS NULL AND x.ayrildi IS NULL AND x.son_gorulme >= now() - interval '2 minutes')`, [kod]);
    const k = await vt.sorgu<{ kapanis: Date }>(
      `UPDATE y_oda SET kapanis = now() WHERE kod = $1 AND baslangic IS NOT NULL AND kapanis IS NULL
         AND NOT EXISTS (SELECT 1 FROM y_oda_uye x WHERE x.kod = $1 AND x.bitis IS NULL AND x.ayrildi IS NULL) RETURNING kapanis`, [kod]);
    if (k.length) {
      kapanis = k[0].kapanis;
      // Kapanışta bağlantısı kopanlar "bıraktı" yazıldı: kaybettikleri karşılaşma kaydedilir
      kazanan = await mucadeleGuncelle(kod).catch((e) => { console.error('[mucadele]', e); return kazanan; });
    } else [{ kapanis }] = await vt.sorgu<{ kapanis: Date | null }>('SELECT kapanis FROM y_oda WHERE kod = $1', [kod]);
    uyeler = await uyeleriOku();
  }
  const benUye = uyeler.find((u) => u.oyuncu_id === oyuncu);
  const cozenVar = uyeler.some((u) => !u.bitis && !u.ayrildi && !u.kopuk);
  const izleyici = !!oda.baslangic && !kapanis && !!benUye && !!(benUye.bitis || benUye.ayrildi) && cozenVar;
  // Engellediğim kişilerin mesajları bana gösterilmez
  const mesajlar = await vt.sorgu<{ id: number; rumuz: string; metin: string; oyuncu_id: string }>(
    `SELECT * FROM (SELECT m.id, y.rumuz, m.metin, m.oyuncu_id FROM y_oda_mesaj m JOIN y_oyuncu y ON y.id = m.oyuncu_id
     WHERE m.kod = $1 AND NOT EXISTS (SELECT 1 FROM y_engel e WHERE e.engelleyen = $2 AND e.engellenen = m.oyuncu_id)
     ORDER BY m.id DESC LIMIT 50) x ORDER BY id`, [kod, oyuncu ?? '']);
  const herkesBitti = !!kapanis || (!!oda.baslangic && uyeler.length > 0 && uyeler.every((u) => u.bitis || u.ayrildi || u.kopuk));
  const rakip = uyeler.find((u) => u.oyuncu_id !== oyuncu);
  const ikili = !!benUye && !!rakip && uyeler.length === 2;
  // Oyun başladıysa özet (galibiyetler, aranızdaki skor, ilerlemem); hata olursa oda yine gelir
  // Bekleme salonunda da (masadakilerin galibiyetleri, aranızdaki skor, günlük serim) gösterilir
  const ozet = oda.baslangic || benUye
    ? await odaOzeti(`${kod}|${oyuncu ?? ''}|${kazanan ?? ''}|${kapanis ? 1 : 0}|${uyeler.map((u) => u.oyuncu_id).join(',')}`,
      uyeler.map((u) => u.oyuncu_id), benUye ? benUye.oyuncu_id : null, ikili && rakip ? rakip.oyuncu_id : null)
      .catch((e: unknown) => { console.error('[oda-ozet]', e); return null; })
    : null;
  const aramizda: OdaDurumu['aramizda'] = ikili && rakip && ozet?.aramizda ? { ben: ozet.aramizda.sen, rakip: ozet.aramizda.o, rakipRumuz: rakip.rumuz } : null;
  const b = numaraliBulmaca(oda.no);
  // Kazanana bu karşılaşmayla gelen madalyalar (sonuç penceresinde gösterilir)
  const yeniMadalyalar = kazanan && kazanan === oyuncu && oda.baslangic
    ? (await vt.sorgu<{ kod: string }>("SELECT kod FROM y_kazanim WHERE oyuncu_id = $1 AND kod LIKE 'madalya:%' AND zaman >= $2 ORDER BY zaman", [oyuncu, oda.baslangic])).map((x) => x.kod.slice('madalya:'.length))
    : [];
  // Unvan/rozet: oda sık yenilenir, bu yüzden 60 sn bellekten; hata olursa oda yine gelir
  const amb = await amblemBilgileri(uyeler.map((u) => u.oyuncu_id)).catch((e: unknown) => { console.error('[amblem]', e); return null; });
  return {
    aramizda,
    sohbet: sohbetModu(oda),
    mesajlar: mesajlar.map((m) => ({ id: m.id, rumuz: m.rumuz, metin: m.metin, ben: m.oyuncu_id === oyuncu })),
    kod, seviye: oda.seviye, no: oda.no, kapasite: oda.kapasite, sahipBen: oda.sahip === oyuncu, uyeyim: uyeler.some((u) => u.oyuncu_id === oyuncu),
    baslangic: oda.baslangic ? new Date(oda.baslangic).toISOString() : null, simdi: new Date().toISOString(),
    bosHucre: b ? [...b.bulmaca].filter((c) => c === '0').length : 81,
    eslesme: oda.eslesme,
    izleme: izlemeTuruMu(oda) ? {
      ayar: oda.izlenebilir, acik: oda.izlenebilir && !uyeler.some((u) => u.izlenmesin),
      benIstemiyorum: !!benUye?.izlenmesin, izleyen: oda.izlenebilir && oda.baslangic && !kapanis ? Number(oda.izleyen) : 0,
    } : null,
    masaKalanSn: oda.eslesme && !oda.baslangic ? Math.max(0, Math.floor(MASA_DK * 60 - Number(oda.yas))) : null,
    sonraki: oda.sonraki && oda.sonraki_kuran ? { kod: oda.sonraki, kuran: oda.sonraki_kuran } : null,
    herkesBitti,
    kapandi: !!kapanis,
    kazanan: uyeler.find((u) => u.oyuncu_id === kazanan)?.rumuz ?? null,
    kazananBen: !!kazanan && kazanan === oyuncu,
    yeniMadalyalar,
    benim: ozet?.benim ?? null,
    izleyici,
    uyeler: uyeler.map((u) => {
      const a = amb?.get(u.oyuncu_id);
      const cozuyor = !u.bitis && !u.ayrildi;
      return {
        rumuz: u.rumuz, dolu: u.dolu, hata: u.hata, sure: u.sure, puan: u.puan, ben: u.oyuncu_id === oyuncu, sahip: u.oyuncu_id === oda.sahip, cevrimici: u.canli, ayrildi: !u.bitis && !!u.ayrildi, tepki: u.tepki,
        kazandi: !!kazanan && u.oyuncu_id === kazanan,
        renk: renkSec(u.renk), unvan: a?.unvan ?? 'caylak', rozet: a?.rozet ?? null,
        galibiyet: ozet?.galibiyet[u.oyuncu_id] ?? null,
        yarim: !u.bitis && !!u.ayrildi && u.puan != null,
        bekleniyorSn: oda.baslangic && !kapanis && cozuyor && !u.canli && !u.kopuk ? Math.max(0, Math.ceil(120 - Number(u.gecen))) : null,
        // İzlenen tahtayı yalnızca bitirmiş oyuncu görür; beni engelleyen oyuncunun tahtası gösterilmez
        tahta: izleyici && cozuyor && u.oyuncu_id !== oyuncu && !u.beni_engelledi ? u.tahta : null,
        izlenmesin: u.izlenmesin,
        sohbetKapali: u.sohbet_kapali,
      };
    }),
  };
}

/** Oyuncunun sürmekte olan oda maçı: oyun başlamış, oyuncu bitirmemiş, "Oyundan çık"a basmamış ve son 2 dakika içinde
 *  odada görülmüş. 2 dakikayı geçen oyuncu odaDurumu'nda oyunu yarıda bırakmış sayılır, o yüzden şerit de o an kaybolur.
 *  kalanSn: bu süreye kalan saniye. Son görülmeyi güncellemez (başka sayfada gezinmek odada olmak sayılmaz). */
export async function aktifKarsilasma(oyuncu: string): Promise<{ kod: string; seviye: SeviyeId; kalanSn: number } | null> {
  const vt = await veritabani();
  const [r] = await vt.sorgu<{ kod: string; seviye: string; kalan: string }>(
    `SELECT u.kod, o.seviye, EXTRACT(EPOCH FROM (u.son_gorulme + interval '2 minutes' - now())) AS kalan
     FROM y_oda_uye u JOIN y_oda o ON o.kod = u.kod
     WHERE u.oyuncu_id = $1 AND o.baslangic IS NOT NULL AND o.baslangic > now() - interval '3 hours'
       AND u.bitis IS NULL AND u.ayrildi IS NULL AND u.son_gorulme > now() - interval '2 minutes'
     ORDER BY o.baslangic DESC LIMIT 1`, [oyuncu]);
  if (!r || !seviyeMi(r.seviye)) return null;
  return { kod: r.kod, seviye: r.seviye, kalanSn: Math.max(0, Math.floor(Number(r.kalan))) };
}

export interface Mucadele {
  kod: string; seviye: SeviyeId; kisi: number; bitti: boolean; dakikaOnce: number;
  /** Kazanan (ilk bitiren ya da rakipleri çıkınca masada kalan) */
  kazanan: string;
  /** Kazanan bitirmeden kazandı: rakipleri oyundan çıktı */
  cekilme: boolean;
  /** Kazanan başta, sonra bitirenler bitiriş sırasıyla; en çok 3. Bitirmeden kazananın süresi yoktur */
  ilkler: { rumuz: string; sure: number | null; puan: number | null }[];
}

/** "Arkadaşınla oyna" sayfası için son mücadeleler: en az iki kişilik, kazananı belli odalar (son 7 gün) */
export async function sonMucadeleler(adet = 8): Promise<Mucadele[]> {
  const vt = await veritabani();
  const odalar = await vt.sorgu<{ kod: string; seviye: string; kisi: string; acik: string; son: Date | null; kazanan: string }>(
    `SELECT o.kod, o.seviye, o.kazanan, count(*) AS kisi, count(*) FILTER (WHERE u.bitis IS NULL AND u.ayrildi IS NULL AND u.son_gorulme > now() - interval '2 minutes' AND o.baslangic > now() - interval '2 hours') AS acik,
       GREATEST(max(u.bitis), max(u.ayrildi)) AS son
     FROM y_oda o JOIN y_oda_uye u ON u.kod = o.kod
     WHERE o.baslangic IS NOT NULL AND o.baslangic > now() - interval '7 days' AND o.kazanan IS NOT NULL
     GROUP BY o.kod, o.seviye, o.kazanan HAVING count(*) >= 2
     ORDER BY GREATEST(max(u.bitis), max(u.ayrildi)) DESC NULLS LAST LIMIT $1`, [Math.max(1, Math.min(20, adet))]);
  if (!odalar.length) return [];
  const kodlar = odalar.map((o) => o.kod);
  const uyeler = await vt.sorgu<{ kod: string; oyuncu_id: string; rumuz: string; sure: number | null; puan: number | null; bitis: Date | null }>(
    `SELECT u.kod, u.oyuncu_id, y.rumuz, u.sure, u.puan, u.bitis FROM y_oda_uye u JOIN y_oyuncu y ON y.id = u.oyuncu_id
     WHERE u.kod IN (${kodlar.map((_, i) => `$${i + 1}`).join(',')}) ORDER BY u.bitis ASC NULLS LAST`, kodlar);
  return odalar.filter((o) => seviyeMi(o.seviye)).map((o) => {
    const bu = uyeler.filter((u) => u.kod === o.kod);
    const k = bu.find((u) => u.oyuncu_id === o.kazanan);
    const sira = [...(k ? [k] : []), ...bu.filter((u) => u.bitis && u.oyuncu_id !== o.kazanan)].slice(0, 3);
    return {
      kod: o.kod, seviye: o.seviye as SeviyeId, kisi: Number(o.kisi), bitti: Number(o.acik) === 0,
      dakikaOnce: Math.max(0, Math.round((Date.now() - new Date(o.son ?? Date.now()).getTime()) / 60000)),
      kazanan: k?.rumuz ?? '', cekilme: !k?.bitis,
      ilkler: sira.map((u) => ({ rumuz: u.rumuz, sure: u.bitis ? u.sure : null, puan: u.bitis ? u.puan : null })),
    };
  }).filter((m) => m.kazanan);
}
