/**
 * Kazanımlar: kalıcı unvanlar, başarı rozetleri ve genel sıralama rozetleri.
 * - Kazanılan unvan ve rozetler y_kazanim'a yazılır, bir daha silinmez (puan sıfırlansa da unvan kalır).
 * - Özellik açılmadan önce oynamış oyuncuların eski kazanımları ilk bakışta sessizce yazılır (kutlama çıkmaz).
 * - Sıralama rozetleri "Tüm zamanlar" sıralamasından günde bir kez (TSİ günü değişince ilk istekte) hesaplanır.
 */
import { veritabani } from './db.ts';
import { gunAnahtari } from '../lib/tarih.ts';
import { UNVANLAR, unvanBul, unvanSirasi, siraRozeti, type Unvan, type SiraRozeti } from '../lib/unvan.ts';
import type { Rozet } from './profil.ts';

export interface YeniKazanim { kod: string; tur: 'unvan' | 'rozet'; ad: string; simge: string; aciklama?: string }

/** Oyuncunun kazanımlarını eşitler; yeni kazanılanları döndürür */
export async function kazanimlariIsle(oyuncuId: string, puan: number, rozetler: Rozet[]): Promise<{ unvan: Unvan; yeniler: YeniKazanim[]; zamanlar: Record<string, string> }> {
  const vt = await veritabani();
  const kayitli = await vt.sorgu<{ kod: string; zaman: Date }>('SELECT kod, zaman FROM y_kazanim WHERE oyuncu_id = $1', [oyuncuId]);
  const zamanlar: Record<string, string> = Object.fromEntries(kayitli.map((k) => [k.kod, new Date(k.zaman).toISOString()]));
  const enYuksek = kayitli.filter((k) => k.kod.startsWith('unvan:')).map((k) => k.kod.slice(6)).sort((a, b) => unvanSirasi(b) - unvanSirasi(a))[0];
  const unvan = unvanBul(puan, enYuksek);
  const adaylar: YeniKazanim[] = [
    ...UNVANLAR.slice(1, unvanSirasi(unvan.id) + 1).map((u): YeniKazanim => ({ kod: `unvan:${u.id}`, tur: 'unvan', ad: u.ad, simge: u.simge })),
    ...rozetler.filter((r) => r.var).map((r): YeniKazanim => ({ kod: `rozet:${r.id}`, tur: 'rozet', ad: r.ad, simge: r.simge, aciklama: r.aciklama })),
  ].filter((a) => !(a.kod in zamanlar));
  if (!adaylar.length) return { unvan, yeniler: [], zamanlar };

  // Hiç kaydı olmayan ve özellikten önce oynamış oyuncu: geriye dönük, sessiz yazılır
  let sessiz = false;
  if (!kayitli.length) {
    const [eski] = await vt.sorgu("SELECT 1 FROM y_sonuc s, y_surum v WHERE v.ad = 'kazanim_v1' AND s.oyuncu_id = $1 AND s.olusturma < v.zaman LIMIT 1", [oyuncuId]);
    sessiz = !!eski;
  }
  const yazilan = await vt.sorgu<{ kod: string; zaman: Date }>(
    'INSERT INTO y_kazanim (oyuncu_id, kod) SELECT $1, unnest($2::text[]) ON CONFLICT DO NOTHING RETURNING kod, zaman',
    [oyuncuId, `{${adaylar.map((a) => `"${a.kod}"`).join(',')}}`]);
  for (const y of yazilan) zamanlar[y.kod] = sessiz ? new Date(0).toISOString() : new Date(y.zaman).toISOString();
  if (sessiz) await vt.sorgu("UPDATE y_kazanim SET zaman = 'epoch' WHERE oyuncu_id = $1", [oyuncuId]);
  const yeniKod = new Set(yazilan.map((y) => y.kod));
  let yeniler = sessiz ? [] : adaylar.filter((a) => yeniKod.has(a.kod));
  // Aynı anda birden çok unvan atlanırsa yalnızca en yükseği kutlanır
  const unvanlar = yeniler.filter((y) => y.tur === 'unvan');
  if (unvanlar.length > 1) yeniler = yeniler.filter((y) => y.tur !== 'unvan' || y === unvanlar[unvanlar.length - 1]);
  return { unvan, yeniler, zamanlar };
}

/** Günde bir kez: "Tüm zamanlar" sıralamasının ilk 100'ünü y_sira_rozet'e yazar, dışarıda kalanları siler */
export async function siraRozetleriniGuncelle(): Promise<void> {
  const vt = await veritabani();
  const gun = gunAnahtari();
  const [yeni] = await vt.sorgu('INSERT INTO y_surum (ad) VALUES ($1) ON CONFLICT DO NOTHING RETURNING ad', [`sira_rozet:${gun}`]);
  if (!yeni) return;
  // Eşitlikte sıralama sayfasıyla aynı kural: puan, sonra rumuz
  const yazilan = await vt.sorgu<{ oyuncu_id: string }>(
    `INSERT INTO y_sira_rozet (oyuncu_id, sira, gun)
     SELECT oyuncu_id, sira, $1 FROM (
       SELECT s.oyuncu_id, row_number() OVER (ORDER BY sum(s.puan) DESC, o.rumuz) AS sira
       FROM y_sonuc s JOIN y_oyuncu o ON o.id = s.oyuncu_id GROUP BY s.oyuncu_id, o.rumuz) t
     WHERE sira <= 100
     ON CONFLICT (oyuncu_id) DO UPDATE SET sira = EXCLUDED.sira, gun = EXCLUDED.gun
     RETURNING oyuncu_id`, [gun]);
  // İlk 100'den çıkanların rozeti kalkar
  const dizi = `{${yazilan.map((y) => `"${y.oyuncu_id.replace(/"/g, '')}"`).join(',')}}`;
  await vt.sorgu('DELETE FROM y_sira_rozet WHERE NOT (oyuncu_id = ANY($1::text[]))', [dizi]);
}

/** Verilen oyuncuların unvanı ve sıralama rozeti (sıralama tabloları için) */
export async function oyuncuRozetleri(idler: string[]): Promise<Map<string, { unvan: Unvan; rozet: SiraRozeti | null }>> {
  const sonuc = new Map<string, { unvan: Unvan; rozet: SiraRozeti | null }>();
  if (!idler.length) return sonuc;
  await siraRozetleriniGuncelle().catch((e) => console.error('[sira-rozet]', e));
  const vt = await veritabani();
  const dizi = `{${idler.map((i) => `"${i.replace(/"/g, '')}"`).join(',')}}`;
  const [puanlar, kayitli, siralar] = await Promise.all([
    vt.sorgu<{ oyuncu_id: string; puan: string }>('SELECT oyuncu_id, sum(puan) AS puan FROM y_sonuc WHERE oyuncu_id = ANY($1::text[]) GROUP BY oyuncu_id', [dizi]),
    vt.sorgu<{ oyuncu_id: string; kod: string }>("SELECT oyuncu_id, kod FROM y_kazanim WHERE oyuncu_id = ANY($1::text[]) AND kod LIKE 'unvan:%'", [dizi]),
    vt.sorgu<{ oyuncu_id: string; sira: number }>('SELECT oyuncu_id, sira FROM y_sira_rozet WHERE oyuncu_id = ANY($1::text[])', [dizi]),
  ]);
  const puan = new Map(puanlar.map((p) => [p.oyuncu_id, Number(p.puan)]));
  const enYuksek = new Map<string, string>();
  for (const k of kayitli) { const u = k.kod.slice(6); if (unvanSirasi(u) > unvanSirasi(enYuksek.get(k.oyuncu_id))) enYuksek.set(k.oyuncu_id, u); }
  const sira = new Map(siralar.map((s) => [s.oyuncu_id, Number(s.sira)]));
  for (const id of idler) sonuc.set(id, { unvan: unvanBul(puan.get(id) ?? 0, enYuksek.get(id)), rozet: siraRozeti(sira.get(id)) });
  return sonuc;
}

/** Oyuncunun bugünkü sıralama rozeti ve hesaplandığı sıra */
export async function siraRozetim(oyuncuId: string): Promise<{ sira: number; rozet: SiraRozeti } | null> {
  await siraRozetleriniGuncelle().catch((e) => console.error('[sira-rozet]', e));
  const [x] = await (await veritabani()).sorgu<{ sira: number }>('SELECT sira FROM y_sira_rozet WHERE oyuncu_id = $1', [oyuncuId]);
  const rozet = siraRozeti(x?.sira);
  return x && rozet ? { sira: Number(x.sira), rozet } : null;
}

/** Sık yenilenen ekranlar (masalar, oda) için unvan ve İlk 100 rozeti kimlikleri; oyuncu başına 60 sn bellekte tutulur */
const AMBLEM_SURE = 60_000;
const amblemBellek = new Map<string, { t: number; v: { unvan: string; rozet: string | null } }>();
export async function amblemBilgileri(idler: string[]): Promise<Map<string, { unvan: string; rozet: string | null }>> {
  const simdi = Date.now();
  const sonuc = new Map<string, { unvan: string; rozet: string | null }>();
  const eksik: string[] = [];
  for (const id of new Set(idler)) {
    const b = amblemBellek.get(id);
    if (b && simdi - b.t < AMBLEM_SURE) sonuc.set(id, b.v); else eksik.push(id);
  }
  if (eksik.length) {
    const m = await oyuncuRozetleri(eksik);
    if (amblemBellek.size > 5000) amblemBellek.clear();
    for (const id of eksik) {
      const r = m.get(id);
      const v = { unvan: r?.unvan.id ?? 'caylak', rozet: r?.rozet?.id ?? null };
      amblemBellek.set(id, { t: simdi, v });
      sonuc.set(id, v);
    }
  }
  return sonuc;
}
