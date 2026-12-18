/**
 * Yönetim paneli: YONETIM_SIFRESI ortam değişkeniyle giriş. Oturum, şifreden türetilen anahtarla imzalı bir çerezdir
 * (şifre değişince bütün oturumlar düşer). Çok sayıda yanlış denemede IP kısa süre kilitlenir.
 */
import { cookies, headers } from 'next/headers';
import { HATA_TURLERI } from '../lib/hata.ts';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { veritabani } from './db.ts';
import { gunAnahtari } from '../lib/tarih.ts';
import { UNVANLAR, siraRozeti } from '../lib/unvan.ts';
import { SIKAYET_NEDENLERI } from './arkadas.ts';

export const YONETIM_CEREZ = 'ms_yonetim';
const SURE_SN = 12 * 3600;
const sifre = () => process.env.YONETIM_SIFRESI ?? '';
export const yonetimAcik = () => sifre().length >= 10;

const imza = (veri: string) => createHmac('sha256', 'ms-yonetim:' + sifre()).update(veri).digest('base64url');
const esit = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

export async function yoneticiMi(): Promise<boolean> {
  if (!yonetimAcik()) return false;
  const c = (await cookies()).get(YONETIM_CEREZ)?.value;
  if (!c) return false;
  const [bitis, im] = c.split('.');
  return !!bitis && !!im && Number(bitis) > Date.now() / 1000 && esit(im, imza(bitis));
}

const denemeler = new Map<string, { n: number; ilk: number }>();
export async function yonetimGiris(girilen: string): Promise<string | null> {
  if (!yonetimAcik()) return 'Yönetim paneli kapalı: YONETIM_SIFRESI ayarlanmamış.';
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'yerel';
  const d = denemeler.get(ip);
  if (d && Date.now() - d.ilk < 15 * 60_000 && d.n >= 8) return 'Çok fazla deneme. 15 dakika sonra tekrar dene.';
  if (!esit(createHmac('sha256', 'k').update(girilen).digest('hex'), createHmac('sha256', 'k').update(sifre()).digest('hex'))) {
    denemeler.set(ip, d && Date.now() - d.ilk < 15 * 60_000 ? { n: d.n + 1, ilk: d.ilk } : { n: 1, ilk: Date.now() });
    return 'Şifre yanlış.';
  }
  denemeler.delete(ip);
  const bitis = String(Math.floor(Date.now() / 1000) + SURE_SN);
  (await cookies()).set(YONETIM_CEREZ, `${bitis}.${imza(bitis)}`, { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: SURE_SN });
  return null;
}

export async function yonetimCikis() { (await cookies()).delete(YONETIM_CEREZ); }

const gunEksi = (n: number) => gunAnahtari(new Date(Date.now() - n * 86_400_000));
const N = (x: unknown) => Number(x ?? 0);

export interface Panel {
  ozet: Record<string, number>;
  gunluk: { gun: string; sayfa: number; basla: number; cozum: number; yeni: number; pdf: number }[];
  saatler: { saat: number; cozum: number; sayfa: number }[];
  seviyeler: { seviye: string; basla7: number; cozum7: number; cozumTum: number; ortSure: number; ortHata: number; ortIpucu: number; ortPuan: number }[];
  sayfalar: { yol: string; sayi: number }[];
  pdfler: { tur: string; sayi: number }[];
  sonCozumler: { id: number; rumuz: string; kimlik: string; seviye: string; sure: number; hata: number; ipucu: number; puan: number; zaman: string; yarim: boolean }[];
  oyuncular: { id: string; rumuz: string; google: boolean; hesap: 'google' | 'eposta' | 'misafir'; durum: 'oyunda' | 'cevrimici' | 'cevrimdisi'; olusturma: string; son: string; cozulen: number; puan: number; arkadas: number; sikayet: number }[];
  odalar: { kod: string; seviye: string; kapasite: number; uye: number; biten: number; baslangic: string | null; olusturma: string }[];
}

export async function panelVerisi(arama = ''): Promise<Panel> {
  const vt = await veritabani();
  const bugun = gunAnahtari(), g7 = gunEksi(6), g30 = gunEksi(29);

  const [o] = await vt.sorgu(`SELECT
    (SELECT count(*) FROM y_oyuncu) AS oyuncu,
    (SELECT count(*) FROM y_oyuncu WHERE olusturma > now() - interval '1 day') AS oyuncu_24s,
    (SELECT count(*) FROM y_oyuncu WHERE olusturma > now() - interval '7 days') AS oyuncu_7g,
    (SELECT count(*) FROM y_oyuncu WHERE google_sub IS NOT NULL) AS google,
    (SELECT count(DISTINCT oyuncu_id) FROM y_sonuc WHERE olusturma > now() - interval '1 day') AS aktif_24s,
    (SELECT count(DISTINCT oyuncu_id) FROM y_sonuc WHERE olusturma > now() - interval '7 days') AS aktif_7g,
    (SELECT count(*) FROM y_sonuc) AS cozum,
    (SELECT count(*) FROM y_sonuc WHERE gun = $1) AS cozum_bugun,
    (SELECT count(*) FROM y_sonuc WHERE gun >= $2) AS cozum_7g,
    (SELECT count(*) FROM y_sonuc WHERE kimlik = 'gun:' || $1) AS gunluk_bugun,
    (SELECT count(*) FROM y_oda WHERE olusturma > now() - interval '1 day') AS oda_24s,
    (SELECT count(*) FROM y_oda) AS oda,
    (SELECT count(DISTINCT kod) FROM y_oda_uye WHERE son_gorulme > now() - interval '2 minutes') AS oda_simdi,
    (SELECT count(*) FROM y_oda_uye WHERE son_gorulme > now() - interval '2 minutes') AS odada_simdi`, [bugun, g7]);
  const olaylar = await vt.sorgu<{ tur: string; bugun: string; hafta: string; ay: string }>(
    `SELECT tur, sum(sayi) FILTER (WHERE gun = $1) AS bugun, sum(sayi) FILTER (WHERE gun >= $2) AS hafta, sum(sayi) AS ay FROM y_olay WHERE gun >= $3 GROUP BY tur`, [bugun, g7, g30]);
  const ol = (t: string, k: 'bugun' | 'hafta' | 'ay') => N(olaylar.find((x) => x.tur === t)?.[k]);

  const ozet: Record<string, number> = {
    oyuncu: N(o.oyuncu), oyuncu24: N(o.oyuncu_24s), oyuncu7: N(o.oyuncu_7g), google: N(o.google), aktif24: N(o.aktif_24s), aktif7: N(o.aktif_7g),
    cozum: N(o.cozum), cozumBugun: N(o.cozum_bugun), cozum7: N(o.cozum_7g), gunlukBugun: N(o.gunluk_bugun),
    oda24: N(o.oda_24s), oda: N(o.oda), odaSimdi: N(o.oda_simdi), odadaSimdi: N(o.odada_simdi),
    sayfaBugun: ol('sayfa', 'bugun'), sayfa7: ol('sayfa', 'hafta'), sayfa30: ol('sayfa', 'ay'),
    baslaBugun: ol('basla', 'bugun'), basla7: ol('basla', 'hafta'), pdfBugun: ol('pdf', 'bugun'), pdf7: ol('pdf', 'hafta'), pdf30: ol('pdf', 'ay'),
  };

  const ol30 = await vt.sorgu<{ gun: string; tur: string; s: string }>('SELECT gun, tur, sum(sayi) AS s FROM y_olay WHERE gun >= $1 GROUP BY gun, tur', [g30]);
  const coz30 = await vt.sorgu<{ gun: string; s: string }>('SELECT gun, count(*) AS s FROM y_sonuc WHERE gun >= $1 GROUP BY gun', [g30]);
  const yeni30 = await vt.sorgu<{ gun: string; s: string }>(`SELECT to_char(olusturma AT TIME ZONE 'Europe/Istanbul', 'YYYY-MM-DD') AS gun, count(*) AS s FROM y_oyuncu WHERE olusturma > now() - interval '31 days' GROUP BY 1`);
  const gunluk = Array.from({ length: 30 }, (_, k) => {
    const gun = gunEksi(29 - k);
    const t = (tur: string) => N(ol30.find((x) => x.gun === gun && x.tur === tur)?.s);
    return { gun, sayfa: t('sayfa'), basla: t('basla'), pdf: t('pdf'), cozum: N(coz30.find((x) => x.gun === gun)?.s), yeni: N(yeni30.find((x) => x.gun === gun)?.s) };
  });

  const saatC = await vt.sorgu<{ saat: number; s: string }>(`SELECT extract(hour FROM olusturma AT TIME ZONE 'Europe/Istanbul')::int AS saat, count(*) AS s FROM y_sonuc WHERE olusturma > now() - interval '30 days' GROUP BY 1`);
  const saatS = await vt.sorgu<{ saat: number; s: string }>(`SELECT saat, sum(sayi) AS s FROM y_olay_saat WHERE gun >= $1 AND tur = 'sayfa' GROUP BY saat`, [g30]);
  const saatler = Array.from({ length: 24 }, (_, h) => ({ saat: h, cozum: N(saatC.find((x) => N(x.saat) === h)?.s), sayfa: N(saatS.find((x) => N(x.saat) === h)?.s) }));

  const sv = await vt.sorgu<Record<string, unknown>>(`SELECT seviye, count(*) AS tum, count(*) FILTER (WHERE gun >= $1) AS hafta, avg(sure) AS sure, avg(hata) AS hata, avg(ipucu) AS ipucu, avg(puan) AS puan FROM y_sonuc GROUP BY seviye`, [g7]);
  const bas7 = await vt.sorgu<{ anahtar: string; s: string }>(`SELECT anahtar, sum(sayi) AS s FROM y_olay WHERE tur = 'basla' AND gun >= $1 GROUP BY anahtar`, [g7]);
  const seviyeler = ['mini4', 'mini6', 'kolay', 'orta', 'zor', 'uzman', 'usta', 'ekstrem'].map((s) => {
    const x = sv.find((y) => y.seviye === s);
    return { seviye: s, basla7: N(bas7.find((y) => y.anahtar === s)?.s), cozum7: N(x?.hafta), cozumTum: N(x?.tum), ortSure: Math.round(N(x?.sure)), ortHata: Math.round(N(x?.hata) * 10) / 10, ortIpucu: Math.round(N(x?.ipucu) * 10) / 10, ortPuan: Math.round(N(x?.puan)) };
  });

  const sayfalar = (await vt.sorgu<{ anahtar: string; s: string }>(`SELECT anahtar, sum(sayi) AS s FROM y_olay WHERE tur = 'sayfa' AND gun >= $1 GROUP BY anahtar ORDER BY 2 DESC LIMIT 25`, [g7])).map((x) => ({ yol: x.anahtar, sayi: N(x.s) }));
  const pdfler = (await vt.sorgu<{ anahtar: string; s: string }>(`SELECT anahtar, sum(sayi) AS s FROM y_olay WHERE tur = 'pdf' AND gun >= $1 GROUP BY anahtar ORDER BY 2 DESC`, [g30])).map((x) => ({ tur: x.anahtar, sayi: N(x.s) }));

  const sonCozumler = (await vt.sorgu<Record<string, unknown>>(`SELECT s.id, o.rumuz, s.kimlik, s.seviye, s.sure, s.hata, s.ipucu, s.puan, s.olusturma, s.yarim FROM y_sonuc s JOIN y_oyuncu o ON o.id = s.oyuncu_id ORDER BY s.olusturma DESC LIMIT 40`))
    .map((x) => ({ id: N(x.id), rumuz: String(x.rumuz), kimlik: String(x.kimlik), seviye: String(x.seviye), sure: N(x.sure), hata: N(x.hata), ipucu: N(x.ipucu), puan: N(x.puan), zaman: new Date(String(x.olusturma)).toISOString(), yarim: !!x.yarim }));

  const ara = arama.trim();
  const oyuncular = (await vt.sorgu<Record<string, unknown>>(`SELECT o.id, o.rumuz, o.google_sub IS NOT NULL AS google, o.eposta IS NOT NULL AS eposta, o.olusturma, o.son_gorulme, count(s.id) AS cozulen, coalesce(sum(s.puan), 0) AS puan,
      CASE WHEN o.oyunda > now() - interval '3 minutes' THEN 'oyunda' WHEN o.aktif > now() - interval '3 minutes' THEN 'cevrimici' ELSE 'cevrimdisi' END AS durum,
      (SELECT count(*) FROM y_arkadas a WHERE a.durum = 'kabul' AND (a.a = o.id OR a.b = o.id)) AS arkadas,
      (SELECT count(*) FROM y_sikayet k WHERE k.hedef = o.id AND k.kapandi IS NULL) AS sikayet
    FROM y_oyuncu o LEFT JOIN y_sonuc s ON s.oyuncu_id = o.id ${ara ? 'WHERE o.rumuz ILIKE $1' : ''} GROUP BY o.id ORDER BY ${ara ? 'o.rumuz' : 'puan DESC, o.olusturma DESC'} LIMIT 50`, ara ? [`%${ara}%`] : []))
    .map((x) => ({ id: String(x.id), rumuz: String(x.rumuz), google: !!x.google, hesap: (x.google ? 'google' : x.eposta ? 'eposta' : 'misafir') as 'google' | 'eposta' | 'misafir',
      durum: String(x.durum) as 'oyunda' | 'cevrimici' | 'cevrimdisi', olusturma: new Date(String(x.olusturma)).toISOString(), son: new Date(String(x.son_gorulme)).toISOString(),
      cozulen: N(x.cozulen), puan: N(x.puan), arkadas: N(x.arkadas), sikayet: N(x.sikayet) }));

  const odalar = (await vt.sorgu<Record<string, unknown>>(`SELECT d.kod, d.seviye, d.kapasite, d.baslangic, d.olusturma, count(u.oyuncu_id) AS uye, count(u.bitis) AS biten FROM y_oda d LEFT JOIN y_oda_uye u ON u.kod = d.kod GROUP BY d.kod ORDER BY d.olusturma DESC LIMIT 20`))
    .map((x) => ({ kod: String(x.kod), seviye: String(x.seviye), kapasite: N(x.kapasite), uye: N(x.uye), biten: N(x.biten), baslangic: x.baslangic ? new Date(String(x.baslangic)).toISOString() : null, olusturma: new Date(String(x.olusturma)).toISOString() }));

  return { ozet, gunluk, saatler, seviyeler, sayfalar, pdfler, sonCozumler, oyuncular, odalar };
}

/** Yeni özellikler: üyelik, arkadaşlık, şikâyet, unvan/rozet ve canlı masalar */
export interface Topluluk {
  ozet: Record<string, number>;
  sikayetler: { id: number; neden: string; zaman: string; kapandi: string | null; hedefId: string; hedef: string; sikayetci: string | null; hedefAcik: number }[];
  hatalar: { id: number; tur: string; metin: string; sayfa: string; cihaz: string; zaman: string; kapandi: string | null }[];
  unvanlar: { id: string; ad: string; simge: string; sayi: number }[];
  rozetler: { kod: string; ad: string; simge: string; sayi: number }[];
  siralama: { sira: number; rumuz: string; rozet: string }[];
  canli: { kod: string; seviye: string; tur: 'masa' | 'mac'; eslesme: boolean; oyuncular: string; zaman: string }[];
  enCokArkadas: { rumuz: string; sayi: number }[];
}

const ROZET_ADLARI: Record<string, [string, string]> = {
  ilk: ['👣', 'İlk adım'], on: ['🔟', 'On bulmaca'], yuz: ['💯', 'Yüz bulmaca'], seri: ['🔥', 'Bir hafta'], kusursuz: ['✨', 'Kusursuz'],
  simsek: ['⚡', 'Şimşek'], ipucusuz: ['🦉', 'Kendi başına'], zor: ['🏔️', 'Zorlu'], 'hizli-uzman': ['⏱️', 'Hızlı uzman'], ekstrem: ['🌋', 'Ekstrem'],
  galibiyet: ['🏆', 'İlk galibiyet'], oda10: ['🎖️', 'Oda ustası'],
};

export async function toplulukVerisi(): Promise<Topluluk> {
  const vt = await veritabani();
  const [o] = await vt.sorgu(`SELECT
    (SELECT count(*) FROM y_oyuncu WHERE aktif > now() - interval '3 minutes' OR oyunda > now() - interval '3 minutes') AS cevrimici,
    (SELECT count(*) FROM y_oyuncu WHERE oyunda > now() - interval '3 minutes') AS oyunda,
    (SELECT count(*) FROM y_oyuncu WHERE google_sub IS NOT NULL OR eposta IS NOT NULL) AS uye,
    (SELECT count(*) FROM y_oyuncu WHERE google_sub IS NULL AND eposta IS NOT NULL) AS eposta,
    (SELECT count(*) FROM y_oyuncu WHERE google_sub IS NULL AND eposta IS NULL) AS misafir,
    (SELECT count(*) FROM y_arkadas WHERE durum = 'kabul') AS arkadaslik,
    (SELECT count(*) FROM y_arkadas WHERE durum = 'bekliyor') AS bekleyen,
    (SELECT count(*) FROM y_arkadas WHERE zaman > now() - interval '1 day') AS istek24,
    (SELECT count(*) FROM y_engel) AS engel,
    (SELECT count(*) FROM y_sikayet WHERE kapandi IS NULL) AS sikayet_acik,
    (SELECT count(*) FROM y_sikayet WHERE zaman > now() - interval '7 days') AS sikayet7,
    (SELECT count(*) FROM y_hata WHERE kapandi IS NULL) AS hata_acik,
    (SELECT count(*) FROM y_hata WHERE zaman > now() - interval '7 days') AS hata7,
    (SELECT count(*) FROM y_hata WHERE kapandi > date_trunc('month', now())) AS hata_kapanan_ay,
    (SELECT count(*) FROM y_bildirim WHERE tur = 'davet' AND zaman > now() - interval '1 day') AS davet24,
    (SELECT count(*) FROM y_sonuc WHERE yarim AND olusturma > now() - interval '7 days') AS yarim7,
    (SELECT count(*) FROM y_oda WHERE eslesme AND olusturma > now() - interval '1 day') AS eslesme24`);
  const ozet: Record<string, number> = {
    cevrimici: N(o.cevrimici), oyunda: N(o.oyunda), uye: N(o.uye), eposta: N(o.eposta), misafir: N(o.misafir),
    arkadaslik: N(o.arkadaslik), bekleyen: N(o.bekleyen), istek24: N(o.istek24), engel: N(o.engel),
    sikayetAcik: N(o.sikayet_acik), sikayet7: N(o.sikayet7), hataAcik: N(o.hata_acik), hata7: N(o.hata7), hataKapananAy: N(o.hata_kapanan_ay), davet24: N(o.davet24), yarim7: N(o.yarim7), eslesme24: N(o.eslesme24),
  };

  const nedenAd = (n: string) => (SIKAYET_NEDENLERI as Record<string, string>)[n] ?? n;
  const sikayetler = (await vt.sorgu<Record<string, unknown>>(`SELECT k.id, k.neden, k.zaman, k.kapandi, h.id AS hedef_id, h.rumuz AS hedef, s.rumuz AS sikayetci,
      (SELECT count(*) FROM y_sikayet x WHERE x.hedef = k.hedef AND x.kapandi IS NULL) AS hedef_acik
    FROM y_sikayet k JOIN y_oyuncu h ON h.id = k.hedef LEFT JOIN y_oyuncu s ON s.id = k.sikayetci
    ORDER BY (k.kapandi IS NULL) DESC, k.zaman DESC LIMIT 40`))
    .map((x) => ({ id: N(x.id), neden: nedenAd(String(x.neden)), zaman: new Date(String(x.zaman)).toISOString(), kapandi: x.kapandi ? new Date(String(x.kapandi)).toISOString() : null,
      hedefId: String(x.hedef_id), hedef: String(x.hedef), sikayetci: x.sikayetci ? String(x.sikayetci) : null, hedefAcik: N(x.hedef_acik) }));

  // Unvan: toplam puana göre, daha önce kazanılan unvanın altına inmez (sitedeki kuralla aynı)
  const puanSira = `CASE ${UNVANLAR.map((u, i) => ({ u, i })).reverse().map(({ u, i }) => `WHEN p.puan >= ${u.esik} THEN ${i}`).join(' ')} ELSE 0 END`;
  const kazSira = `coalesce(max(CASE k.kod ${UNVANLAR.map((u, i) => `WHEN 'unvan:${u.id}' THEN ${i}`).join(' ')} END), 0)`;
  const ud = await vt.sorgu<{ i: number; s: string }>(`SELECT greatest(t.ps, t.ks) AS i, count(*) AS s FROM (
      SELECT p.id, ${puanSira} AS ps, ${kazSira} AS ks
      FROM (SELECT o.id, coalesce(sum(s.puan), 0) AS puan FROM y_oyuncu o LEFT JOIN y_sonuc s ON s.oyuncu_id = o.id GROUP BY o.id) p
      LEFT JOIN y_kazanim k ON k.oyuncu_id = p.id AND k.kod LIKE 'unvan:%' GROUP BY p.id, p.puan) t GROUP BY 1`);
  const unvanlar = UNVANLAR.map((u, i) => ({ id: u.id, ad: u.ad, simge: u.simge, sayi: N(ud.find((x) => N(x.i) === i)?.s) }));

  const rozetler = (await vt.sorgu<{ kod: string; s: string }>(`SELECT kod, count(*) AS s FROM y_kazanim WHERE kod LIKE 'rozet:%' GROUP BY kod ORDER BY 2 DESC`))
    .map((x) => { const id = x.kod.slice(6); const [simge, ad] = ROZET_ADLARI[id] ?? ['🏅', id]; return { kod: id, ad, simge, sayi: N(x.s) }; });

  const siralama = (await vt.sorgu<{ sira: number; rumuz: string }>('SELECT r.sira, o.rumuz FROM y_sira_rozet r JOIN y_oyuncu o ON o.id = r.oyuncu_id ORDER BY r.sira LIMIT 10'))
    .map((x) => { const r = siraRozeti(N(x.sira)); return { sira: N(x.sira), rumuz: String(x.rumuz), rozet: r ? `${r.simge} ${r.ad}` : '' }; });

  // Rakip arayan masalar ve şu an süren maçlar (bir oyuncusu son 2 dakikada sayfada görülmüş)
  const canli = (await vt.sorgu<Record<string, unknown>>(`SELECT d.kod, d.seviye, d.eslesme, d.baslangic, d.olusturma, string_agg(y.rumuz, ', ' ORDER BY u.katilma) AS oyuncular
    FROM y_oda d JOIN y_oda_uye u ON u.kod = d.kod JOIN y_oyuncu y ON y.id = u.oyuncu_id
    WHERE d.kapanis IS NULL AND d.olusturma > now() - interval '3 hours'
    GROUP BY d.kod HAVING max(u.son_gorulme) > now() - interval '2 minutes' AND (d.baslangic IS NOT NULL OR d.eslesme) AND bool_or(u.bitis IS NULL AND u.ayrildi IS NULL)
    ORDER BY d.olusturma DESC LIMIT 20`))
    .map((x) => ({ kod: String(x.kod), seviye: String(x.seviye), tur: (x.baslangic ? 'mac' : 'masa') as 'masa' | 'mac', eslesme: !!x.eslesme, oyuncular: String(x.oyuncular ?? ''),
      zaman: new Date(String(x.baslangic ?? x.olusturma)).toISOString() }));

  const enCokArkadas = (await vt.sorgu<{ rumuz: string; s: string }>(`SELECT o.rumuz, count(*) AS s FROM y_arkadas a JOIN y_oyuncu o ON o.id = a.a OR o.id = a.b
    WHERE a.durum = 'kabul' GROUP BY o.id, o.rumuz ORDER BY 2 DESC, o.rumuz LIMIT 10`)).map((x) => ({ rumuz: String(x.rumuz), sayi: N(x.s) }));

  const hatalar = (await vt.sorgu<Record<string, unknown>>(`SELECT id, tur, metin, sayfa, cihaz, zaman, kapandi FROM y_hata
    ORDER BY (kapandi IS NULL) DESC, zaman DESC LIMIT 60`))
    .map((x) => ({ id: N(x.id), tur: (HATA_TURLERI as Record<string, string>)[String(x.tur)] ?? String(x.tur), metin: String(x.metin), sayfa: String(x.sayfa), cihaz: String(x.cihaz),
      zaman: new Date(String(x.zaman)).toISOString(), kapandi: x.kapandi ? new Date(String(x.kapandi)).toISOString() : null }));

  return { ozet, sikayetler, hatalar, unvanlar, rozetler, siralama, canli, enCokArkadas };
}

/** Moderasyon işlemleri */
export async function yonetimIslem(islem: string, g: Record<string, unknown>): Promise<string | null> {
  const vt = await veritabani();
  if (islem === 'sonucSil') { await vt.sorgu('DELETE FROM y_sonuc WHERE id = $1', [Number(g.id)]); return null; }
  if (islem === 'sikayetKapat') { await vt.sorgu('UPDATE y_sikayet SET kapandi = now() WHERE id = $1 AND kapandi IS NULL', [Number(g.id)]); return null; }
  if (islem === 'hataKapat') { await vt.sorgu('UPDATE y_hata SET kapandi = now() WHERE id = $1 AND kapandi IS NULL', [Number(g.id)]); return null; }
  if (islem === 'hataAc') { await vt.sorgu('UPDATE y_hata SET kapandi = NULL WHERE id = $1', [Number(g.id)]); return null; }
  if (islem === 'sikayetAc') { await vt.sorgu('UPDATE y_sikayet SET kapandi = NULL WHERE id = $1', [Number(g.id)]); return null; }
  if (islem === 'oyuncuSil') { await vt.sorgu('DELETE FROM y_oyuncu WHERE id = $1', [String(g.id)]); return null; }
  if (islem === 'rumuz') {
    const r = String(g.rumuz ?? '').trim();
    if (!/^[\p{L}\p{N}_.-]{3,20}$/u.test(r)) return 'Rumuz 3–20 karakter olmalı.';
    const x = await vt.sorgu('UPDATE y_oyuncu SET rumuz = $2 WHERE id = $1 AND NOT EXISTS (SELECT 1 FROM y_oyuncu WHERE lower(rumuz) = lower($2) AND id <> $1) RETURNING id', [String(g.id), r]);
    return x.length ? null : 'Bu rumuz alınmış.';
  }
  return 'Bilinmeyen işlem.';
}
