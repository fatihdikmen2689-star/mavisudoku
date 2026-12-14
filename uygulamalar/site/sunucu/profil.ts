/** Profil sayfası ayrıntıları: takvim, son çözümler, oda istatistikleri, günlük seri ve rozetler */
import type { SeviyeId } from '@mavisudoku/motor';
import { veritabani } from './db.ts';
import { gunAnahtari } from '../lib/tarih.ts';

export const RENKLER = ['#0066D6', '#5B5FE0', '#0E9F8A', '#E0782B', '#D6336C', '#1D1D1F'] as const;

export interface Rozet { id: string; simge: string; ad: string; aciklama: string; var: boolean }
export interface ProfilDetay {
  renk: string;
  takvim: { gun: string; n: number }[];
  son: { seviye: SeviyeId; sure: number; puan: number; gunluk: boolean; tarih: string }[];
  oda: { oynanan: number; kazanilan: number };
  seri: { simdi: number; enUzun: number };
  rozetler: Rozet[];
}

const gunEkle = (gun: string, k: number) => { const t = new Date(`${gun}T12:00:00Z`); t.setUTCDate(t.getUTCDate() + k); return t.toISOString().slice(0, 10); };

export async function profilDetay(oyuncuId: string): Promise<ProfilDetay> {
  const vt = await veritabani();
  const bugun = gunAnahtari();
  const bas = gunEkle(bugun, -83); // 12 hafta
  const [[oy], takvimHam, son, gunlukGunler, [oda], [ozel]] = await Promise.all([
    vt.sorgu<{ renk: string | null }>('SELECT renk FROM y_oyuncu WHERE id = $1', [oyuncuId]),
    vt.sorgu<{ gun: string; n: string }>('SELECT gun, count(*) AS n FROM y_sonuc WHERE oyuncu_id = $1 AND gun >= $2 GROUP BY gun', [oyuncuId, bas]),
    vt.sorgu<{ seviye: SeviyeId; sure: number; puan: number; gunluk: boolean; olusturma: Date }>('SELECT seviye, sure, puan, gunluk, olusturma FROM y_sonuc WHERE oyuncu_id = $1 ORDER BY olusturma DESC LIMIT 8', [oyuncuId]),
    vt.sorgu<{ gun: string }>('SELECT DISTINCT gun FROM y_sonuc WHERE oyuncu_id = $1 AND gunluk ORDER BY gun', [oyuncuId]),
    vt.sorgu<{ oynanan: string; kazanilan: string }>(
      `WITH odalar AS (SELECT u.kod FROM y_oda_uye u JOIN y_oda o ON o.kod = u.kod WHERE o.baslangic IS NOT NULL
                        AND u.kod IN (SELECT kod FROM y_oda_uye WHERE oyuncu_id = $1) GROUP BY u.kod HAVING count(*) >= 2),
            kazanan AS (SELECT DISTINCT ON (u.kod) u.kod, u.oyuncu_id FROM y_oda_uye u JOIN odalar USING (kod) WHERE u.bitis IS NOT NULL ORDER BY u.kod, u.bitis)
       SELECT (SELECT count(*) FROM odalar) AS oynanan, (SELECT count(*) FROM kazanan WHERE oyuncu_id = $1) AS kazanilan`, [oyuncuId]),
    vt.sorgu<{ toplam: string; kusursuz: string; zor: string; simsek: string }>(
      `SELECT count(*) AS toplam, count(*) FILTER (WHERE hata = 0 AND ipucu = 0) AS kusursuz,
         count(*) FILTER (WHERE seviye IN ('uzman', 'usta', 'ekstrem')) AS zor,
         count(*) FILTER (WHERE seviye = 'kolay' AND sure < 180) AS simsek
       FROM y_sonuc WHERE oyuncu_id = $1`, [oyuncuId]),
  ]);

  // Günlük seri: art arda günlerde çözülen günün sudokusu (bugün ya da dün biten seri sayılır)
  let enUzun = 0, sure = 0, onceki = '';
  for (const { gun } of gunlukGunler) { sure = onceki && gunEkle(onceki, 1) === gun ? sure + 1 : 1; enUzun = Math.max(enUzun, sure); onceki = gun; }
  const simdi = onceki === bugun || onceki === gunEkle(bugun, -1) ? sure : 0;

  const harita = new Map(takvimHam.map((t) => [t.gun, Number(t.n)]));
  const takvim = Array.from({ length: 84 }, (_, i) => { const gun = gunEkle(bas, i); return { gun, n: harita.get(gun) ?? 0 }; });
  const toplam = Number(ozel?.toplam ?? 0), kazanilan = Number(oda?.kazanilan ?? 0);
  const rozetler: Rozet[] = [
    { id: 'ilk', simge: '🎯', ad: 'İlk adım', aciklama: 'İlk bulmacanı çöz', var: toplam >= 1 },
    { id: 'on', simge: '🔟', ad: 'On bulmaca', aciklama: '10 bulmaca çöz', var: toplam >= 10 },
    { id: 'yuz', simge: '💯', ad: 'Yüz bulmaca', aciklama: '100 bulmaca çöz', var: toplam >= 100 },
    { id: 'seri', simge: '🔥', ad: 'Bir hafta', aciklama: 'Günün sudokusunu 7 gün üst üste çöz', var: enUzun >= 7 },
    { id: 'kusursuz', simge: '✨', ad: 'Kusursuz', aciklama: 'Hatasız ve ipucusuz çöz', var: Number(ozel?.kusursuz ?? 0) >= 1 },
    { id: 'simsek', simge: '⚡', ad: 'Şimşek', aciklama: 'Kolay bir bulmacayı 3 dakikadan kısa sürede çöz', var: Number(ozel?.simsek ?? 0) >= 1 },
    { id: 'zor', simge: '🧠', ad: 'Zorlu', aciklama: 'Uzman ya da daha zor bir bulmaca çöz', var: Number(ozel?.zor ?? 0) >= 1 },
    { id: 'galibiyet', simge: '🏆', ad: 'İlk galibiyet', aciklama: 'Bir odada ilk bitiren ol', var: kazanilan >= 1 },
    { id: 'oda10', simge: '👑', ad: 'Oda ustası', aciklama: '10 oda kazan', var: kazanilan >= 10 },
  ];
  return {
    renk: oy?.renk && (RENKLER as readonly string[]).includes(oy.renk) ? oy.renk : RENKLER[0],
    takvim, rozetler, seri: { simdi, enUzun },
    oda: { oynanan: Number(oda?.oynanan ?? 0), kazanilan },
    son: son.map((x) => ({ seviye: x.seviye, sure: x.sure, puan: x.puan, gunluk: x.gunluk, tarih: new Date(x.olusturma).toISOString() })),
  };
}
