/** Çözüm kaydı ve sıralamalar. Cevap sunucuda doğrulanır, puan sunucuda hesaplanır; her bulmacada ilk deneme sayılır. */
import { SEVIYELER, type SeviyeId } from '@mavisudoku/motor';
import { veritabani } from './db.ts';
import { gununBulmacasi, numaraliBulmaca, type OyunBulmacasi } from './bulmaca.ts';
import { gunAnahtari } from '../lib/tarih.ts';
import { puanHesapla } from '../lib/puan.ts';
import { oyuncuRozetleri } from './kazanim.ts';
import { RENKLER } from './profil.ts';
import { seriGunuYaz } from './seri.ts';
const renkSec = (r: string | null | undefined) => (r && (RENKLER as readonly string[]).includes(r) ? r : RENKLER[0]);

/** "gun:2026-12-12" (bugün ya da dün) veya "no:318" */
export function kimliktenBulmaca(kimlik: string): OyunBulmacasi | null {
  const g = /^gun:(\d{4}-\d{2}-\d{2})$/.exec(kimlik);
  if (g) {
    const bugun = gunAnahtari(), dun = gunAnahtari(new Date(Date.now() - 86_400_000));
    return g[1] === bugun || g[1] === dun ? gununBulmacasi(g[1]) : null;
  }
  const n = /^no:(\d{1,7})$/.exec(kimlik);
  return n ? numaraliBulmaca(Number(n[1])) : null;
}

export interface SonucGirdisi { kimlik: string; cevap: string; sure: number; hata: number; ipucu: number }
export interface SonucCevabi { puan: number; sira: number | null; toplam: number; ilk: boolean; siralamada: boolean }

export async function sonucKaydet(oyuncuId: string, g: SonucGirdisi): Promise<SonucCevabi | { hata: string }> {
  const b = kimliktenBulmaca(g.kimlik);
  if (!b) return { hata: 'Bulmaca bulunamadı.' };
  if (g.cevap !== b.cozum) return { hata: 'Çözüm doğru değil.' };
  const sure = Math.max(0, Math.min(86_400, Math.floor(g.sure)));
  const hata = Math.max(0, Math.min(999, Math.floor(g.hata))), ipucu = Math.max(0, Math.min(999, Math.floor(g.ipucu)));
  const puan = puanHesapla(b.seviye, sure, hata, ipucu);
  const siralamada = sure >= SEVIYELER[b.seviye].enAzSaniye * 0.6;
  const vt = await veritabani();
  const gunluk = g.kimlik.startsWith('gun:');
  const r = siralamada ? await vt.sorgu('INSERT INTO y_sonuc (oyuncu_id, kimlik, seviye, gunluk, gun, sure, hata, ipucu, puan) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (oyuncu_id, kimlik) DO NOTHING RETURNING id',
    [oyuncuId, g.kimlik, b.seviye, gunluk, gunAnahtari(), sure, hata, ipucu, puan]) : [];
  // Doğru çözülen günlük bulmaca seriye sayılır (sıralamaya girmeyecek kadar hızlı olsa da)
  if (gunluk) await seriGunuYaz(oyuncuId).catch((e) => console.error('[seri]', e));
  const [benim] = await vt.sorgu<{ puan: number; sure: number }>('SELECT puan, sure FROM y_sonuc WHERE oyuncu_id = $1 AND kimlik = $2', [oyuncuId, g.kimlik]);
  const [say] = await vt.sorgu<{ toplam: string; once: string }>(
    'SELECT count(*) AS toplam, count(*) FILTER (WHERE puan > $2 OR (puan = $2 AND sure < $3)) AS once FROM y_sonuc WHERE kimlik = $1',
    [g.kimlik, benim?.puan ?? -1, benim?.sure ?? 0]);
  return { puan: benim?.puan ?? puan, sira: benim ? Number(say.once) + 1 : null, toplam: Number(say.toplam), ilk: r.length > 0, siralamada: !!benim };
}

export interface SiraSatiri { sira: number; rumuz: string; puan: number; sure?: number; cozulen?: number; ben: boolean; /** Kalıcı unvan adı ve genel sıralama rozeti (simge + ad) */ unvan?: string; rozet?: { simge: string; ad: string };
  /** Amblem için: unvan ve rozet kimliği, profil rengi (sunucu hesaplar) */ unvanId?: string; rozetId?: string; renk?: string }
export type SiralamaTuru = 'gun' | 'hafta' | 'tum';

/** gun: günlük sıralamanın günü (bugün ya da dün; başka diller kendi saat dilimlerinde bir gün geride olabilir) */
export async function siralama(tur: SiralamaTuru, oyuncuId: string | null, limit = 20, gun?: string): Promise<{ satirlar: SiraSatiri[]; ben: SiraSatiri | null; toplam: number }> {
  const vt = await veritabani();
  let alt: string; const p: (string | number)[] = [];
  if (tur === 'gun') {
    const bugun = gunAnahtari(), dun = gunAnahtari(new Date(Date.now() - 86_400_000));
    p.push(`gun:${gun === dun ? dun : bugun}`);
    alt = `SELECT s.oyuncu_id, o.rumuz, o.renk, s.puan, s.sure, 1 AS cozulen FROM y_sonuc s JOIN y_oyuncu o ON o.id = s.oyuncu_id WHERE s.kimlik = $1`;
  } else {
    const kosul = tur === 'hafta' ? `WHERE s.olusturma > now() - interval '7 days'` : '';
    alt = `SELECT s.oyuncu_id, o.rumuz, o.renk, sum(s.puan)::int AS puan, NULL::int AS sure, (count(*) FILTER (WHERE NOT s.yarim))::int AS cozulen FROM y_sonuc s JOIN y_oyuncu o ON o.id = s.oyuncu_id ${kosul} GROUP BY s.oyuncu_id, o.rumuz, o.renk`;
  }
  const sirali = `SELECT *, row_number() OVER (ORDER BY puan DESC, sure ASC NULLS LAST, rumuz) AS sira FROM (${alt}) t`;
  const idler = new Map<SiraSatiri, string>();
  const satir = (x: Record<string, unknown>): SiraSatiri => { const s: SiraSatiri = { sira: Number(x.sira), rumuz: String(x.rumuz), puan: Number(x.puan), sure: x.sure == null ? undefined : Number(x.sure), cozulen: Number(x.cozulen), ben: x.oyuncu_id === oyuncuId, renk: renkSec(x.renk as string | null) }; idler.set(s, String(x.oyuncu_id)); return s; };
  const ust = (await vt.sorgu(`${sirali} ORDER BY sira LIMIT ${Math.min(100, limit)}`, p)).map(satir);
  const [toplam] = await vt.sorgu<{ n: string }>(`SELECT count(*) AS n FROM (${alt}) t`, p);
  let ben: SiraSatiri | null = ust.find((x) => x.ben) ?? null;
  if (!ben && oyuncuId) {
    const [x] = await vt.sorgu(`SELECT * FROM (${sirali}) u WHERE oyuncu_id = $${p.length + 1}`, [...p, oyuncuId]);
    if (x) ben = satir(x);
  }
  // Unvan ve sıralama rozeti: tablo yine de gelsin diye hata yutulur
  const rozetler = await oyuncuRozetleri([...new Set(idler.values())]).catch((e) => { console.error('[rozet]', e); return null; });
  for (const [s, id] of idler) { const r = rozetler?.get(id); if (r) { s.unvan = r.unvan.ad; s.unvanId = r.unvan.id; if (r.rozet) { s.rozet = { simge: r.rozet.simge, ad: r.rozet.ad }; s.rozetId = r.rozet.id; } } }
  return { satirlar: ust, ben, toplam: Number(toplam?.n ?? 0) };
}

export async function oyuncuOzeti(oyuncuId: string) {
  const vt = await veritabani();
  const [o] = await vt.sorgu<{ cozulen: string; puan: string | null }>('SELECT count(*) FILTER (WHERE NOT yarim) AS cozulen, sum(puan) AS puan FROM y_sonuc WHERE oyuncu_id = $1', [oyuncuId]);
  const seviyeler = await vt.sorgu<{ seviye: SeviyeId; n: string; en_iyi: number }>('SELECT seviye, count(*) AS n, min(sure) AS en_iyi FROM y_sonuc WHERE oyuncu_id = $1 AND NOT yarim GROUP BY seviye', [oyuncuId]);
  return { cozulen: Number(o?.cozulen ?? 0), puan: Number(o?.puan ?? 0), seviyeler: seviyeler.map((s) => ({ seviye: s.seviye, cozulen: Number(s.n), enIyi: Number(s.en_iyi) })) };
}
