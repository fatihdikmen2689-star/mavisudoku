/** Profil sayfası ayrıntıları: takvim, son çözümler, oda istatistikleri, günlük seri ve rozetler */
import type { SeviyeId } from '@mavisudoku/motor';
import { veritabani } from './db.ts';
import { gunAnahtari } from '../lib/tarih.ts';
import { kazanimlariIsle, siraRozetim, type YeniKazanim } from './kazanim.ts';
import type { SiraRozeti } from '../lib/unvan.ts';
import { seriGunleri, seriHesapla } from './seri.ts';
import { madalyaKontrol, madalyalarim, macSayilari } from './mucadele.ts';

export const RENKLER = ['#0066D6', '#5B5FE0', '#0E9F8A', '#E0782B', '#D6336C', '#1D1D1F'] as const;

export interface Rozet { id: string; simge: string; ad: string; aciklama: string; var: boolean; /** Kilitliyken ilerleme, ör. "3 / 7" */ ilerleme?: string }
export interface ProfilDetay {
  renk: string;
  takvim: { gun: string; n: number }[];
  son: { seviye: SeviyeId; sure: number; puan: number; gunluk: boolean; tarih: string }[];
  oda: { oynanan: number; kazanilan: number };
  /** gunler: son 7 günde günün sudokusunun çözüldüğü günler */
  seri: { simdi: number; enUzun: number; gunler: string[] };
  rozetler: Rozet[];
  /** Kalıcı unvan (kaybolmaz) ve kazanım zamanları ("rozet:seri" → ISO) */
  unvan: string;
  puan: number;
  zamanlar: Record<string, string>;
  /** Bu bakışta ilk kez fark edilen kazanımlar (ör. oda galibiyeti) */
  yeniler: YeniKazanim[];
  /** Genel sıralamadaki güncel yer ve bu gecenin sıralama rozeti */
  genelSira: number | null;
  siraRozeti: { sira: number; rozet: SiraRozeti } | null;
  /** Mücadele madalyaları (kalıcı) ve bütün zamanlardaki karşılaşma sayıları */
  madalyalar: { id: string; zaman: string }[];
  mac: { galibiyet: number; mac: number };
}

const gunEkle = (gun: string, k: number) => { const t = new Date(`${gun}T12:00:00Z`); t.setUTCDate(t.getUTCDate() + k); return t.toISOString().slice(0, 10); };

export async function profilDetay(oyuncuId: string): Promise<ProfilDetay> {
  const vt = await veritabani();
  const bugun = gunAnahtari();
  const bas = gunEkle(bugun, -83); // 12 hafta
  const [[oy], takvimHam, son, gunlukGunler, [oda], [ozel]] = await Promise.all([
    vt.sorgu<{ renk: string | null }>('SELECT renk FROM y_oyuncu WHERE id = $1', [oyuncuId]),
    vt.sorgu<{ gun: string; n: string }>('SELECT gun, count(*) AS n FROM y_sonuc WHERE oyuncu_id = $1 AND gun >= $2 AND NOT yarim GROUP BY gun', [oyuncuId, bas]),
    vt.sorgu<{ seviye: SeviyeId; sure: number; puan: number; gunluk: boolean; olusturma: Date }>('SELECT seviye, sure, puan, gunluk, olusturma FROM y_sonuc WHERE oyuncu_id = $1 AND NOT yarim ORDER BY olusturma DESC LIMIT 8', [oyuncuId]),
    seriGunleri(oyuncuId),
    vt.sorgu<{ oynanan: string; kazanilan: string }>(
      `WITH odalar AS (SELECT u.kod FROM y_oda_uye u JOIN y_oda o ON o.kod = u.kod WHERE o.baslangic IS NOT NULL
                        AND u.kod IN (SELECT kod FROM y_oda_uye WHERE oyuncu_id = $1) GROUP BY u.kod HAVING count(*) >= 2),
            kazanan AS (SELECT DISTINCT ON (u.kod) u.kod, u.oyuncu_id FROM y_oda_uye u JOIN odalar USING (kod) WHERE u.bitis IS NOT NULL ORDER BY u.kod, u.bitis)
       SELECT (SELECT count(*) FROM odalar) AS oynanan, (SELECT count(*) FROM kazanan WHERE oyuncu_id = $1) AS kazanilan`, [oyuncuId]),
    vt.sorgu<{ toplam: string; puan: string | null; kusursuz: string; zor: string; simsek: string; ipucusuz_zor: string; hizli_uzman: string; ekstrem: string }>(
      `SELECT count(*) FILTER (WHERE NOT yarim) AS toplam, sum(puan) AS puan, count(*) FILTER (WHERE NOT yarim AND hata = 0 AND ipucu = 0) AS kusursuz,
         count(*) FILTER (WHERE NOT yarim AND seviye IN ('uzman', 'usta', 'ekstrem')) AS zor,
         count(*) FILTER (WHERE NOT yarim AND seviye = 'kolay' AND sure < 180) AS simsek,
         count(*) FILTER (WHERE NOT yarim AND seviye IN ('zor', 'uzman', 'usta', 'ekstrem') AND ipucu = 0) AS ipucusuz_zor,
         count(*) FILTER (WHERE NOT yarim AND seviye = 'uzman' AND sure < 600) AS hizli_uzman,
         count(*) FILTER (WHERE NOT yarim AND seviye = 'ekstrem') AS ekstrem
       FROM y_sonuc WHERE oyuncu_id = $1`, [oyuncuId]),
  ]);

  // Günlük seri: art arda günlerde çözülen günün sudokusu (bugün ya da dün biten seri sayılır)
  // Günler: sunucudaki günlük sonuçlar + hesaba eklenen seri günleri (bkz. seri.ts)
  const { simdi, enUzun } = seriHesapla(gunlukGunler, bugun);

  const harita = new Map(takvimHam.map((t) => [t.gun, Number(t.n)]));
  const takvim = Array.from({ length: 84 }, (_, i) => { const gun = gunEkle(bas, i); return { gun, n: harita.get(gun) ?? 0 }; });
  const toplam = Number(ozel?.toplam ?? 0), kazanilan = Number(oda?.kazanilan ?? 0);
  const n = (x: string | null | undefined) => Number(x ?? 0);
  const ilerleme = (v: number, hedef: number) => (v > 0 && v < hedef ? `${v} / ${hedef}` : undefined);
  const rozetler: Rozet[] = [
    { id: 'ilk', simge: '👣', ad: 'İlk adım', aciklama: 'İlk bulmacanı çöz', var: toplam >= 1 },
    { id: 'on', simge: '🔟', ad: 'On bulmaca', aciklama: '10 bulmaca çöz', var: toplam >= 10, ilerleme: ilerleme(toplam, 10) },
    { id: 'yuz', simge: '💯', ad: 'Yüz bulmaca', aciklama: '100 bulmaca çöz', var: toplam >= 100, ilerleme: ilerleme(toplam, 100) },
    { id: 'seri', simge: '🔥', ad: 'Bir hafta', aciklama: 'Günün sudokusunu 7 gün üst üste çöz', var: enUzun >= 7, ilerleme: ilerleme(Math.max(simdi, enUzun), 7) },
    { id: 'kusursuz', simge: '✨', ad: 'Kusursuz', aciklama: 'Hatasız ve ipucusuz çöz', var: n(ozel?.kusursuz) >= 1 },
    { id: 'simsek', simge: '⚡', ad: 'Şimşek', aciklama: 'Kolay bir bulmacayı 3 dakikadan kısa sürede çöz', var: n(ozel?.simsek) >= 1 },
    { id: 'ipucusuz', simge: '🦉', ad: 'Kendi başına', aciklama: 'Zor ya da daha zor bir bulmacayı ipucusuz çöz', var: n(ozel?.ipucusuz_zor) >= 1 },
    { id: 'zor', simge: '🏔️', ad: 'Zorlu', aciklama: 'Uzman ya da daha zor bir bulmaca çöz', var: n(ozel?.zor) >= 1 },
    { id: 'hizli-uzman', simge: '⏱️', ad: 'Hızlı uzman', aciklama: 'Uzman bir bulmacayı 10 dakikadan kısa sürede çöz', var: n(ozel?.hizli_uzman) >= 1 },
    { id: 'ekstrem', simge: '🌋', ad: 'Ekstrem', aciklama: 'İlk Ekstrem bulmacanı çöz', var: n(ozel?.ekstrem) >= 1 },
    { id: 'galibiyet', simge: '🏆', ad: 'İlk galibiyet', aciklama: 'Arkadaşınla oynadığın bir odada ilk bitiren ol', var: kazanilan >= 1 },
    { id: 'oda10', simge: '🎖️', ad: 'Oda ustası', aciklama: '10 oda kazan', var: kazanilan >= 10, ilerleme: ilerleme(kazanilan, 10) },
  ];
  const puan = n(ozel?.puan);
  // Madalya kontrolü: kayıtlar açılmadan önce kazanılan karşılaşmalar da madalyaya sayılır (hata olursa profil yine gelir)
  await madalyaKontrol(oyuncuId).catch((e) => console.error('[madalya]', e));
  const [kz, siraRozeti, [gs], madalyalar, mac] = await Promise.all([
    kazanimlariIsle(oyuncuId, puan, rozetler),
    siraRozetim(oyuncuId),
    puan > 0 ? vt.sorgu<{ sira: string }>('SELECT count(*) + 1 AS sira FROM (SELECT sum(puan) AS p FROM y_sonuc GROUP BY oyuncu_id) t WHERE p > $1', [puan]) : Promise.resolve([]),
    madalyalarim(oyuncuId).catch(() => []),
    macSayilari(oyuncuId).catch(() => ({ galibiyet: 0, mac: 0 })),
  ]);
  return {
    renk: oy?.renk && (RENKLER as readonly string[]).includes(oy.renk) ? oy.renk : RENKLER[0],
    takvim, rozetler, seri: { simdi, enUzun, gunler: gunlukGunler.filter((g) => g >= gunEkle(bugun, -6) && g <= bugun) },
    unvan: kz.unvan.id, puan, zamanlar: kz.zamanlar, yeniler: kz.yeniler,
    genelSira: gs ? Number(gs.sira) : null, siraRozeti, madalyalar, mac,
    // Mücadeleler kartı madalya rafıyla aynı kaynaktan (y_mac): iki yerde aynı sayı görünür, eski odalar silinse de sayı düşmez
    oda: { oynanan: mac.mac, kazanilan: mac.galibiyet },
    son: son.map((x) => ({ seviye: x.seviye, sure: x.sure, puan: x.puan, gunluk: x.gunluk, tarih: new Date(x.olusturma).toISOString() })),
  };
}
