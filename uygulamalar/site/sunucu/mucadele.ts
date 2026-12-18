/**
 * Oda karşılaşmalarının sonucu: kazanan, y_mac kayıtları, mücadele sıralaması ve madalyalar.
 * Kurallar: ilk bitiren kazanır. Kimse bitirmeden rakiplerin hepsi oyundan çıkarsa (ya da 2 dakikadır bağlantısı yoksa)
 * masada kalan son oyuncu kazanır, bitirmesine gerek yoktur. Bitirirse puanı ayrıca genel puanına eklenir (bitir()).
 * Üç ve daha çok kişide çıkan en sona düşer, oyun diğerleri için sürer.
 */
import { veritabani } from './db.ts';
import { GALIBIYET_MADALYALARI, sonrakiMadalya } from '../lib/madalya.ts';
import { amblemBilgileri } from './kazanim.ts';
import { RENKLER } from './profil.ts';

const renkSec = (r: string | null | undefined) => (r && (RENKLER as readonly string[]).includes(r) ? r : RENKLER[0]);
/** 2 dakikadır görülmeyen oyuncu oyunu bırakmış sayılır (odaDurumu ile aynı süre) */
const KOPUK = "interval '2 minutes'";

/**
 * Odanın kazananını belirler (henüz yoksa) ve sonucu kesinleşen oyuncuların y_mac kaydını yazar. Tekrar çağrılması zararsızdır.
 * Dönen değer: kazananın oyuncu kimliği (yoksa null).
 */
export async function mucadeleGuncelle(kod: string): Promise<string | null> {
  const vt = await veritabani();
  const [oda] = await vt.sorgu<{ baslangic: Date | null; kazanan: string | null }>('SELECT baslangic, kazanan FROM y_oda WHERE kod = $1', [kod]);
  if (!oda?.baslangic || new Date(oda.baslangic).getTime() > Date.now()) return oda?.kazanan ?? null;
  const uyeler = await vt.sorgu<{ oyuncu_id: string; bitis: Date | null; ayrildi: Date | null; kopuk: boolean; sure: number | null; hata: number }>(
    `SELECT oyuncu_id, bitis, ayrildi, (son_gorulme < now() - ${KOPUK}) AS kopuk, sure, hata FROM y_oda_uye WHERE kod = $1 ORDER BY bitis ASC NULLS LAST`, [kod]);
  if (uyeler.length < 2) return null;
  let kazanan = oda.kazanan;
  if (!kazanan) {
    const ilk = uyeler.find((u) => u.bitis);
    let aday: string | null = ilk?.oyuncu_id ?? null;
    if (!aday) {
      const masada = uyeler.filter((u) => !u.ayrildi && !u.kopuk);
      if (masada.length === 1) {
        aday = masada[0].oyuncu_id;
        // Bağlantısı kopanlar oyunu bırakmış olarak yazılır; dönseler de sonuç değişmez
        await vt.sorgu(`UPDATE y_oda_uye SET ayrildi = son_gorulme WHERE kod = $1 AND oyuncu_id <> $2 AND bitis IS NULL AND ayrildi IS NULL AND son_gorulme < now() - ${KOPUK}`, [kod, aday]);
      }
    }
    if (!aday) return null;
    // Aynı anda gelen isteklerde kazanan yalnızca bir kez yazılır
    const r = await vt.sorgu<{ kazanan: string }>('UPDATE y_oda SET kazanan = $2 WHERE kod = $1 AND kazanan IS NULL RETURNING kazanan', [kod, aday]);
    kazanan = r[0]?.kazanan ?? (await vt.sorgu<{ kazanan: string | null }>('SELECT kazanan FROM y_oda WHERE kod = $1', [kod]))[0]?.kazanan ?? null;
    if (!kazanan) return null;
  }
  const guncel = await vt.sorgu<{ oyuncu_id: string; bitis: Date | null; ayrildi: Date | null; sure: number | null; hata: number }>(
    'SELECT oyuncu_id, bitis, ayrildi, sure, hata FROM y_oda_uye WHERE kod = $1', [kod]);
  const kisi = guncel.length;
  const k = guncel.find((u) => u.oyuncu_id === kazanan);
  if (k) {
    // Kazanan sonradan bitirirse süresi ve hatası işlenir (hızlı ve hatasız galibiyet yalnızca bitirince sayılır)
    const r = await vt.sorgu<{ yeni: boolean }>(
      `INSERT INTO y_mac (kod, oyuncu_id, kazandi, kisi, sure, hata) VALUES ($1,$2,true,$3,$4,$5)
       ON CONFLICT (kod, oyuncu_id) DO UPDATE SET sure = EXCLUDED.sure, hata = EXCLUDED.hata WHERE y_mac.sure IS NULL AND EXCLUDED.sure IS NOT NULL
       RETURNING (xmax = 0) AS yeni`, [kod, kazanan, kisi, k.bitis ? k.sure : null, k.bitis ? k.hata : null]);
    if (r.length) await madalyaKontrol(kazanan);
  }
  // Kazanan belli olunca diğer herkesin karşılaşması kaybedilmiş olarak yazılır (sekmeyi "Çık"a basmadan kapatan da)
  for (const u of guncel) {
    if (u.oyuncu_id === kazanan) continue;
    await vt.sorgu('INSERT INTO y_mac (kod, oyuncu_id, kazandi, kisi) VALUES ($1,$2,false,$3) ON CONFLICT DO NOTHING', [kod, u.oyuncu_id, kisi]);
  }
  return kazanan;
}

/** Oyuncunun hak ettiği madalyaları yazar (kazanılan bir daha silinmez). Yeni kazanılanların kimliklerini döner. */
export async function madalyaKontrol(oyuncu: string): Promise<string[]> {
  const vt = await veritabani();
  const [s] = await vt.sorgu<{ galibiyet: string; hizli: boolean; hatasiz: boolean; kalabalik: boolean; seri: boolean }>(
    `SELECT count(*) FILTER (WHERE kazandi) AS galibiyet,
       bool_or(kazandi AND sure IS NOT NULL AND sure < 300) AS hizli,
       bool_or(kazandi AND sure IS NOT NULL AND hata = 0) AS hatasiz,
       bool_or(kazandi AND kisi >= 4) AS kalabalik,
       (SELECT count(*) = 5 AND bool_and(kazandi) FROM (SELECT kazandi FROM y_mac WHERE oyuncu_id = $1 ORDER BY zaman DESC LIMIT 5) son) AS seri
     FROM y_mac WHERE oyuncu_id = $1`, [oyuncu]);
  if (!s) return [];
  const g = Number(s.galibiyet);
  const hak = [
    ...GALIBIYET_MADALYALARI.filter((m) => g >= (m.esik ?? 0)).map((m) => m.id),
    ...(s.seri ? ['seri'] : []), ...(s.hizli ? ['hizli'] : []), ...(s.hatasiz ? ['hatasiz'] : []), ...(s.kalabalik ? ['kalabalik'] : []),
  ];
  if (!hak.length) return [];
  const yeni = await vt.sorgu<{ kod: string }>(
    `INSERT INTO y_kazanim (oyuncu_id, kod) VALUES ${hak.map((_, i) => `($1, $${i + 2})`).join(', ')} ON CONFLICT DO NOTHING RETURNING kod`,
    [oyuncu, ...hak.map((x) => `madalya:${x}`)]);
  return yeni.map((x) => x.kod.slice('madalya:'.length));
}

/** Oyuncunun kazandığı madalyalar ve kazanma zamanları */
export async function madalyalarim(oyuncu: string): Promise<{ id: string; zaman: string }[]> {
  const vt = await veritabani();
  const r = await vt.sorgu<{ kod: string; zaman: Date }>("SELECT kod, zaman FROM y_kazanim WHERE oyuncu_id = $1 AND kod LIKE 'madalya:%' ORDER BY zaman", [oyuncu]);
  return r.map((x) => ({ id: x.kod.slice('madalya:'.length), zaman: new Date(x.zaman).toISOString() }));
}

/** Karşılaşma sayıları (bütün zamanlar) */
export async function macSayilari(oyuncu: string): Promise<{ galibiyet: number; mac: number }> {
  const vt = await veritabani();
  const [r] = await vt.sorgu<{ g: string; m: string }>('SELECT count(*) FILTER (WHERE kazandi) AS g, count(*) AS m FROM y_mac WHERE oyuncu_id = $1', [oyuncu]);
  return { galibiyet: Number(r?.g ?? 0), mac: Number(r?.m ?? 0) };
}

export interface MucadeleSatiri {
  sira: number; rumuz: string; ben: boolean; galibiyet: number; mac: number; renk: string; unvan: string; rozet: string | null;
  /** Kazanılmış madalya kimlikleri (galibiyet madalyaları ve özel başarılar) */
  madalyalar: string[];
}

/** Mücadele sıralaması: bütün zamanlarda en çok karşılaşma kazananlar. Eşitlikte daha az maçta kazanan öne geçer. */
export async function mucadeleSiralamasi(oyuncu: string | null, limit = 50): Promise<{ satirlar: MucadeleSatiri[]; ben: (MucadeleSatiri & { sonraki: { ad: string; simge: string; kalan: number } | null }) | null; toplam: number }> {
  const vt = await veritabani();
  const sirali = `SELECT t.*, y.rumuz, y.renk, row_number() OVER (ORDER BY t.galibiyet DESC, t.mac ASC, y.rumuz) AS sira
    FROM (SELECT oyuncu_id, count(*) FILTER (WHERE kazandi) AS galibiyet, count(*) AS mac FROM y_mac GROUP BY oyuncu_id) t
    JOIN y_oyuncu y ON y.id = t.oyuncu_id WHERE t.galibiyet > 0`;
  const ust = await vt.sorgu<{ oyuncu_id: string; rumuz: string; renk: string | null; galibiyet: string; mac: string; sira: string }>(`${sirali} ORDER BY sira LIMIT ${Math.max(1, Math.min(100, limit))}`);
  let benHam = ust.find((x) => x.oyuncu_id === oyuncu);
  if (!benHam && oyuncu) [benHam] = await vt.sorgu(`SELECT * FROM (${sirali}) u WHERE oyuncu_id = $1`, [oyuncu]);
  const [say] = await vt.sorgu<{ n: string }>(`SELECT count(*) AS n FROM (${sirali}) u`);
  const idler = [...new Set([...ust.map((x) => x.oyuncu_id), ...(benHam ? [benHam.oyuncu_id] : [])])];
  const [amb, mad] = await Promise.all([
    amblemBilgileri(idler).catch((e) => { console.error('[amblem]', e); return null; }),
    idler.length ? vt.sorgu<{ oyuncu_id: string; kod: string }>(
      `SELECT oyuncu_id, kod FROM y_kazanim WHERE kod LIKE 'madalya:%' AND oyuncu_id IN (${idler.map((_, i) => `$${i + 1}`).join(',')}) ORDER BY zaman`, idler) : Promise.resolve([]),
  ]);
  const satir = (x: { oyuncu_id: string; rumuz: string; renk: string | null; galibiyet: string; mac: string; sira: string }): MucadeleSatiri => ({
    sira: Number(x.sira), rumuz: x.rumuz, ben: x.oyuncu_id === oyuncu, galibiyet: Number(x.galibiyet), mac: Number(x.mac), renk: renkSec(x.renk),
    unvan: amb?.get(x.oyuncu_id)?.unvan ?? 'caylak', rozet: amb?.get(x.oyuncu_id)?.rozet ?? null,
    madalyalar: mad.filter((m) => m.oyuncu_id === x.oyuncu_id).map((m) => m.kod.slice('madalya:'.length)),
  });
  let ben: Awaited<ReturnType<typeof mucadeleSiralamasi>>['ben'] = null;
  if (benHam) {
    const b = satir(benHam); const s = sonrakiMadalya(b.galibiyet);
    ben = { ...b, sonraki: s ? { ad: s.madalya.ad, simge: s.madalya.simge, kalan: s.kalan } : null };
  } else if (oyuncu) {
    // Henüz galibiyeti olmayan oyuncu sıralamada yok; yine de maç sayısı ve ilk madalyaya kalan gösterilir
    const m = await macSayilari(oyuncu);
    const s = sonrakiMadalya(0)!;
    const [o] = m.mac > 0 ? await vt.sorgu<{ rumuz: string }>('SELECT rumuz FROM y_oyuncu WHERE id = $1', [oyuncu]) : [];
    if (o) ben = { sira: 0, rumuz: o.rumuz, ben: true, galibiyet: 0, mac: m.mac, renk: RENKLER[0], unvan: 'caylak', rozet: null, madalyalar: [], sonraki: { ad: s.madalya.ad, simge: s.madalya.simge, kalan: s.kalan } };
  }
  return { satirlar: ust.map(satir), ben, toplam: Number(say?.n ?? 0) };
}
