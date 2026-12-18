/**
 * Yönetim paneli girişi iki yoldan olur:
 * - Ortak şifre (YONETIM_SIFRESI): Sahip olarak girer. Oturum, şifreden türetilen anahtarla imzalı çerezdir (şifre değişince düşer).
 * - Kişisel hesap: Sahip'in eklediği yönetici, davet bağlantısıyla kendi şifresini koyar; rolü (Yönetici, Moderatör, İzleyici) yetkisini belirler.
 * Her yazma işlemi yetki denetiminden geçer ve işlem kaydına yazılır. Çok sayıda yanlış denemede IP kısa süre kilitlenir.
 */
import { cookies, headers } from 'next/headers';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { veritabani } from './db.ts';
import { gunAnahtari } from '../lib/tarih.ts';
import { SEVIYE, seviyeMi } from '../lib/seviye.ts';
import { UNVANLAR, siraRozeti, unvanBul } from '../lib/unvan.ts';
import { SIKAYET_NEDENLERI } from './arkadas.ts';
import { HATA_TURLERI } from '../lib/hata.ts';
import { sifreOzetle, sifreDogru } from './hesap.ts';
import { YETKILER, ROL_AD, rolMu, type Rol, type Yetki } from '../lib/yonetim-rol.ts';

export const YONETIM_CEREZ = 'ms_yonetim';
const SURE_SN = 12 * 3600;
const sifre = () => process.env.YONETIM_SIFRESI ?? '';
export const yonetimAcik = () => sifre().length >= 10;

const imza = (veri: string) => createHmac('sha256', 'ms-yonetim:' + sifre()).update(veri).digest('base64url');
const esit = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };
const ozet = (t: string) => createHash('sha256').update(t).digest('base64url');

export interface Yonetici { id: number | null; ad: string; rol: Rol; ortak: boolean }
export const yetkili = (y: Yonetici | null, yetki: Yetki) => !!y && YETKILER.find((x) => x.id === yetki)!.roller.includes(y.rol);

/** Giriş yapmış yönetici (yoksa null) */
export async function yoneticiAl(): Promise<Yonetici | null> {
  const c = (await cookies()).get(YONETIM_CEREZ)?.value;
  if (!c) return null;
  if (c.startsWith('k.')) {
    const vt = await veritabani();
    const [y] = await vt.sorgu<{ id: number; ad: string; rol: string }>(
      'SELECT y.id, y.ad, y.rol FROM y_yonetim_oturum o JOIN y_yonetici y ON y.id = o.yonetici_id WHERE o.ozet = $1 AND o.bitis > now() AND y.sifre_ozet IS NOT NULL', [ozet(c.slice(2))]);
    return y && rolMu(y.rol) ? { id: Number(y.id), ad: y.ad, rol: y.rol, ortak: false } : null;
  }
  if (!yonetimAcik()) return null;
  const [bitis, im] = c.split('.');
  return bitis && im && Number(bitis) > Date.now() / 1000 && esit(im, imza(bitis)) ? { id: null, ad: 'Sahip', rol: 'sahip', ortak: true } : null;
}
export async function yoneticiMi(): Promise<boolean> { return !!(await yoneticiAl()); }

const cerezYaz = async (deger: string) =>
  (await cookies()).set(YONETIM_CEREZ, deger, { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: SURE_SN });

async function kisiselOturum(id: number) {
  const vt = await veritabani();
  const t = randomBytes(24).toString('base64url');
  await vt.sorgu(`INSERT INTO y_yonetim_oturum (ozet, yonetici_id, bitis) VALUES ($1, $2, now() + interval '${SURE_SN} seconds')`, [ozet(t), id]);
  await vt.sorgu('UPDATE y_yonetici SET son_giris = now() WHERE id = $1', [id]);
  await cerezYaz('k.' + t);
}

const denemeler = new Map<string, { n: number; ilk: number }>();
export async function yonetimGiris(adHam: string, girilen: string): Promise<string | null> {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'yerel';
  const d = denemeler.get(ip);
  if (d && Date.now() - d.ilk < 15 * 60_000 && d.n >= 8) return 'Çok fazla deneme. 15 dakika sonra tekrar dene.';
  const yanlis = (m: string) => { denemeler.set(ip, d && Date.now() - d.ilk < 15 * 60_000 ? { n: d.n + 1, ilk: d.ilk } : { n: 1, ilk: Date.now() }); return m; };
  const ad = adHam.trim();
  if (!ad) {
    if (!yonetimAcik()) return 'Ortak şifre kapalı: YONETIM_SIFRESI ayarlanmamış. Kullanıcı adınla gir.';
    if (!esit(createHmac('sha256', 'k').update(girilen).digest('hex'), createHmac('sha256', 'k').update(sifre()).digest('hex'))) return yanlis('Şifre yanlış.');
    denemeler.delete(ip);
    const bitis = String(Math.floor(Date.now() / 1000) + SURE_SN);
    await cerezYaz(`${bitis}.${imza(bitis)}`);
    return null;
  }
  const vt = await veritabani();
  const [y] = await vt.sorgu<{ id: number; sifre_ozet: string | null }>('SELECT id, sifre_ozet FROM y_yonetici WHERE lower(ad) = lower($1)', [ad]);
  if (!y || !(await sifreDogru(girilen, y.sifre_ozet))) return yanlis('Kullanıcı adı ya da şifre yanlış.');
  denemeler.delete(ip);
  await kisiselOturum(Number(y.id));
  await kayitYaz({ id: Number(y.id), ad, rol: 'izleyici', ortak: false }, 'giris', null, null, true);
  return null;
}

export async function yonetimCikis() {
  const c = (await cookies()).get(YONETIM_CEREZ)?.value;
  if (c?.startsWith('k.')) await (await veritabani()).sorgu('DELETE FROM y_yonetim_oturum WHERE ozet = $1', [ozet(c.slice(2))]);
  (await cookies()).delete(YONETIM_CEREZ);
}

/** Davet bağlantısıyla şifre belirleme */
export async function davetBilgi(jeton: string): Promise<{ ad: string; rol: Rol } | null> {
  if (!jeton) return null;
  const [y] = await (await veritabani()).sorgu<{ ad: string; rol: string }>('SELECT ad, rol FROM y_yonetici WHERE davet_ozet = $1 AND davet_bitis > now()', [ozet(jeton)]);
  return y && rolMu(y.rol) ? { ad: y.ad, rol: y.rol } : null;
}
export async function davetKabul(jeton: string, yeniSifre: string): Promise<string | null> {
  if (typeof yeniSifre !== 'string' || yeniSifre.length < 10) return 'Şifre en az 10 karakter olmalı.';
  if (yeniSifre.length > 200) return 'Şifre çok uzun.';
  const vt = await veritabani();
  const [y] = await vt.sorgu<{ id: number; ad: string; rol: string }>(
    'UPDATE y_yonetici SET sifre_ozet = $2, davet_ozet = NULL, davet_bitis = NULL WHERE davet_ozet = $1 AND davet_bitis > now() RETURNING id, ad, rol', [ozet(jeton), await sifreOzetle(yeniSifre)]);
  if (!y || !rolMu(y.rol)) return 'Bu davet bağlantısı geçersiz ya da süresi dolmuş. Panel sahibinden yeni bağlantı iste.';
  await vt.sorgu('DELETE FROM y_yonetim_oturum WHERE yonetici_id = $1', [y.id]);
  await kisiselOturum(Number(y.id));
  await kayitYaz({ id: Number(y.id), ad: y.ad, rol: y.rol, ortak: false }, 'davetKabul', null, 'şifresini belirledi', true);
  return null;
}

/** İşlem kaydı */
export async function kayitYaz(y: Yonetici, islem: string, hedef: string | null, ayrinti: string | null, rolOku = false) {
  const vt = await veritabani();
  let rol: string = y.rol;
  if (rolOku && y.id) rol = (await vt.sorgu<{ rol: string }>('SELECT rol FROM y_yonetici WHERE id = $1', [y.id]))[0]?.rol ?? rol;
  await vt.sorgu('INSERT INTO y_yonetim_kayit (kim, rol, islem, hedef, ayrinti) VALUES ($1,$2,$3,$4,$5)', [y.ad, rol, islem, hedef, ayrinti]);
}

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
    (SELECT count(*) FROM y_hata WHERE kapandi IS NULL) AS hata_acik,
    (SELECT count(*) FROM y_hata WHERE zaman > now() - interval '7 days') AS hata7,
    (SELECT count(*) FROM y_hata WHERE kapandi > date_trunc('month', now())) AS hata_kapanan_ay,
    (SELECT count(*) FROM y_sikayet WHERE zaman > now() - interval '7 days') AS sikayet7,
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

/* ---------- Oyuncular ---------- */
export type OyuncuFiltre = 'tumu' | 'cevrimici' | 'google' | 'yeni' | 'susturulmus' | 'sikayetli';
export interface OyuncuSatir { id: string; rumuz: string; hesap: 'google' | 'eposta' | 'misafir'; durum: 'oyunda' | 'cevrimici' | 'cevrimdisi'; olusturma: string; son: string; cozulen: number; puan: number; arkadas: number; sikayet: number; susturma: string | null }
const OYUNCU_SEC = `o.id, o.rumuz, o.google_sub IS NOT NULL AS google, o.eposta IS NOT NULL AS eposta, o.olusturma, o.son_gorulme, o.susturma,
  (SELECT count(*) FROM y_sonuc s WHERE s.oyuncu_id = o.id) AS cozulen, (SELECT coalesce(sum(s.puan), 0) FROM y_sonuc s WHERE s.oyuncu_id = o.id) AS puan,
  CASE WHEN o.oyunda > now() - interval '3 minutes' THEN 'oyunda' WHEN o.aktif > now() - interval '3 minutes' THEN 'cevrimici' ELSE 'cevrimdisi' END AS durum,
  (SELECT count(*) FROM y_arkadas a WHERE a.durum = 'kabul' AND (a.a = o.id OR a.b = o.id)) AS arkadas,
  (SELECT count(*) FROM y_sikayet k WHERE k.hedef = o.id AND k.kapandi IS NULL) AS sikayet`;
const oyuncuSatir = (x: Record<string, unknown>): OyuncuSatir => ({
  id: String(x.id), rumuz: String(x.rumuz), hesap: x.google ? 'google' : x.eposta ? 'eposta' : 'misafir', durum: String(x.durum) as OyuncuSatir['durum'],
  olusturma: new Date(String(x.olusturma)).toISOString(), son: new Date(String(x.son_gorulme)).toISOString(), cozulen: N(x.cozulen), puan: N(x.puan),
  arkadas: N(x.arkadas), sikayet: N(x.sikayet), susturma: x.susturma && new Date(String(x.susturma)) > new Date() ? new Date(String(x.susturma)).toISOString() : null });

export const SAYFA_BOY = 25;
export async function oyuncuListesi(filtre: OyuncuFiltre, arama: string, sayfa: number): Promise<{ satirlar: OyuncuSatir[]; toplam: number; tum: number; yeni7: number }> {
  const vt = await veritabani();
  const kosul: string[] = [], p: (string | number)[] = [];
  if (arama.trim()) { p.push(`%${arama.trim()}%`); kosul.push(`o.rumuz ILIKE $${p.length}`); }
  if (filtre === 'cevrimici') kosul.push(`(o.aktif > now() - interval '3 minutes' OR o.oyunda > now() - interval '3 minutes')`);
  if (filtre === 'google') kosul.push('o.google_sub IS NOT NULL');
  if (filtre === 'yeni') kosul.push(`o.olusturma > now() - interval '7 days'`);
  if (filtre === 'susturulmus') kosul.push('o.susturma > now()');
  if (filtre === 'sikayetli') kosul.push('EXISTS (SELECT 1 FROM y_sikayet k WHERE k.hedef = o.id AND k.kapandi IS NULL)');
  const w = kosul.length ? 'WHERE ' + kosul.join(' AND ') : '';
  const [t] = await vt.sorgu<{ n: string }>(`SELECT count(*) AS n FROM y_oyuncu o ${w}`, p);
  const [g] = await vt.sorgu<{ tum: string; yeni: string }>(`SELECT count(*) AS tum, count(*) FILTER (WHERE olusturma > now() - interval '7 days') AS yeni FROM y_oyuncu`);
  const sira = filtre === 'yeni' ? 'o.olusturma DESC' : filtre === 'cevrimici' ? 'o.aktif DESC NULLS LAST' : 'puan DESC, o.olusturma DESC';
  const satirlar = (await vt.sorgu<Record<string, unknown>>(`SELECT * FROM (SELECT ${OYUNCU_SEC}, o.aktif FROM y_oyuncu o ${w}) o ORDER BY ${sira.replace(/o\./g, '')} LIMIT ${SAYFA_BOY} OFFSET ${Math.max(0, sayfa) * SAYFA_BOY}`, p)).map(oyuncuSatir);
  return { satirlar, toplam: N(t.n), tum: N(g.tum), yeni7: N(g.yeni) };
}

export interface OyuncuDetay extends OyuncuSatir {
  sira: number | null; ortHata: number; hizli: number;
  cozumler: { id: number; seviye: string; sure: number; hata: number; ipucu: number; puan: number; zaman: string; yarim: boolean; hizli: boolean }[];
  sikayetler: { id: number; neden: string; zaman: string; sikayetci: string | null }[];
  unvan: string; siraRozeti: string | null; rozetler: string[];
}
export async function oyuncuDetay(id: string): Promise<OyuncuDetay | null> {
  const vt = await veritabani();
  const [x] = await vt.sorgu<Record<string, unknown>>(`SELECT ${OYUNCU_SEC} FROM y_oyuncu o WHERE o.id = $1`, [id]);
  if (!x) return null;
  const temel = oyuncuSatir(x);
  const [ek] = await vt.sorgu<{ hata: string; sira: string | null }>(`SELECT (SELECT avg(hata) FROM y_sonuc WHERE oyuncu_id = $1) AS hata,
    (SELECT count(*) + 1 FROM (SELECT oyuncu_id, sum(puan) AS p FROM y_sonuc GROUP BY oyuncu_id) t WHERE t.p > (SELECT coalesce(sum(puan), 0) FROM y_sonuc WHERE oyuncu_id = $1)) AS sira`, [id]);
  // Hızlı: aynı seviyenin ortalama süresinin dörtte birinden kısa çözüm (inceleme için işaret, otomatik bir şey yapılmaz)
  const cozumler = (await vt.sorgu<Record<string, unknown>>(`SELECT s.id, s.seviye, s.sure, s.hata, s.ipucu, s.puan, s.olusturma, s.yarim,
      (NOT s.yarim AND s.sure < 0.25 * (SELECT avg(z.sure) FROM y_sonuc z WHERE z.seviye = s.seviye AND NOT z.yarim)) AS hizli
    FROM y_sonuc s WHERE s.oyuncu_id = $1 ORDER BY s.olusturma DESC LIMIT 15`, [id]))
    .map((c) => ({ id: N(c.id), seviye: String(c.seviye), sure: N(c.sure), hata: N(c.hata), ipucu: N(c.ipucu), puan: N(c.puan), zaman: new Date(String(c.olusturma)).toISOString(), yarim: !!c.yarim, hizli: !!c.hizli }));
  const nedenAd = (n: string) => (SIKAYET_NEDENLERI as Record<string, string>)[n] ?? n;
  const sikayetler = (await vt.sorgu<Record<string, unknown>>(`SELECT k.id, k.neden, k.zaman, s.rumuz AS sikayetci FROM y_sikayet k LEFT JOIN y_oyuncu s ON s.id = k.sikayetci WHERE k.hedef = $1 AND k.kapandi IS NULL ORDER BY k.zaman DESC LIMIT 10`, [id]))
    .map((k) => ({ id: N(k.id), neden: nedenAd(String(k.neden)), zaman: new Date(String(k.zaman)).toISOString(), sikayetci: k.sikayetci ? String(k.sikayetci) : null }));
  // Unvan ve rozetler: sitedeki kuralla aynı (puana göre, kazanılan unvanın altına inmez); yalnızca gösterilir, elle verilmez
  const kaz = (await vt.sorgu<{ kod: string }>('SELECT kod FROM y_kazanim WHERE oyuncu_id = $1', [id])).map((k) => String(k.kod));
  const enUst = UNVANLAR.map((u) => u.id).filter((u) => kaz.includes('unvan:' + u)).pop() ?? null;
  const un = unvanBul(temel.puan, enUst);
  const [sr] = await vt.sorgu<{ sira: number }>('SELECT sira FROM y_sira_rozet WHERE oyuncu_id = $1', [id]);
  const srz = sr ? siraRozeti(N(sr.sira)) : null;
  const rozetler = kaz.filter((k) => k.startsWith('rozet:')).map((k) => { const [simge, ad] = ROZET_ADLARI[k.slice(6)] ?? ['🏅', k.slice(6)]; return `${simge} ${ad}`; });
  return { ...temel, ortHata: Math.round(N(ek?.hata) * 10) / 10, sira: temel.cozulen ? N(ek?.sira) : null, hizli: cozumler.filter((c) => c.hizli).length, cozumler, sikayetler,
    unvan: `${un.simge} ${un.ad}`, siraRozeti: srz ? `${srz.simge} ${srz.ad}` : null, rozetler };
}

/* ---------- Odalar ve sohbet ---------- */
export type OdaFiltre = 'acik' | 'bugun' | 'filtre';
export interface OdaSatir { kod: string; seviye: string; kapasite: number; eslesme: boolean; uye: number; aktif: number; durum: 'oynaniyor' | 'bekliyor' | 'bitti' | 'kapandi'; filtre: number; olusturma: string; baslangic: string | null }
const ODA_SEC = `d.kod, d.seviye, d.kapasite, d.eslesme, d.baslangic, d.kapanis, d.olusturma, count(u.oyuncu_id) AS uye,
  count(u.oyuncu_id) FILTER (WHERE u.son_gorulme > now() - interval '2 minutes' AND u.ayrildi IS NULL) AS aktif,
  bool_or(u.bitis IS NULL AND u.ayrildi IS NULL) AS suren,
  (SELECT count(*) FROM y_filtre f WHERE f.kod = d.kod) AS filtre`;
const odaSatir = (x: Record<string, unknown>): OdaSatir => {
  const aktif = N(x.aktif);
  const durum: OdaSatir['durum'] = x.kapanis ? 'bitti' : !x.baslangic ? (aktif ? 'bekliyor' : 'kapandi') : x.suren && aktif ? 'oynaniyor' : 'bitti';
  return { kod: String(x.kod), seviye: String(x.seviye), kapasite: N(x.kapasite), eslesme: !!x.eslesme, uye: N(x.uye), aktif, durum, filtre: N(x.filtre),
    olusturma: new Date(String(x.olusturma)).toISOString(), baslangic: x.baslangic ? new Date(String(x.baslangic)).toISOString() : null };
};
export async function odaListesi(filtre: OdaFiltre, arama: string): Promise<{ odalar: OdaSatir[]; sayi: Record<OdaFiltre, number>; odadaKisi: number }> {
  const vt = await veritabani();
  const kod = arama.trim().toUpperCase();
  const kosul = kod ? `WHERE d.kod = $1` : filtre === 'filtre' ? 'WHERE EXISTS (SELECT 1 FROM y_filtre f WHERE f.kod = d.kod)' : filtre === 'bugun' ? `WHERE d.olusturma > now() - interval '1 day'` : `WHERE d.kapanis IS NULL AND d.olusturma > now() - interval '3 hours'`;
  const sahip = filtre === 'acik' && !kod ? `HAVING max(u.son_gorulme) > now() - interval '2 minutes'` : '';
  const odalar = (await vt.sorgu<Record<string, unknown>>(`SELECT ${ODA_SEC} FROM y_oda d LEFT JOIN y_oda_uye u ON u.kod = d.kod ${kosul} GROUP BY d.kod ${sahip} ORDER BY d.olusturma DESC LIMIT 60`, kod ? [kod] : [])).map(odaSatir);
  const [s] = await vt.sorgu<Record<string, unknown>>(`SELECT
    (SELECT count(DISTINCT u.kod) FROM y_oda_uye u JOIN y_oda d ON d.kod = u.kod WHERE d.kapanis IS NULL AND u.son_gorulme > now() - interval '2 minutes') AS acik,
    (SELECT count(*) FROM y_oda_uye u JOIN y_oda d ON d.kod = u.kod WHERE d.kapanis IS NULL AND u.son_gorulme > now() - interval '2 minutes' AND u.ayrildi IS NULL) AS kisi,
    (SELECT count(*) FROM y_oda WHERE olusturma > now() - interval '1 day') AS bugun,
    (SELECT count(DISTINCT kod) FROM y_filtre) AS filtre`);
  return { odalar, sayi: { acik: N(s.acik), bugun: N(s.bugun), filtre: N(s.filtre) }, odadaKisi: N(s.kisi) };
}

export interface OdaDetay extends OdaSatir {
  kuran: string; sohbet: 'serbest' | 'hazir';
  oyuncular: { id: string; rumuz: string; dolu: number; hata: number; bitti: boolean; ayrildi: boolean; cevrimici: boolean; susturma: string | null }[];
  akis: { tur: 'mesaj' | 'filtre'; rumuz: string; oyuncuId: string; metin: string; zaman: string }[];
  filtreKisi: { rumuz: string; sayi: number }[];
}
const FILTRE_AD: Record<string, string> = { agir: 'küfür ya da hakaret', hafif: 'kaba söz', iletisim: 'iletişim bilgisi paylaşımı' };
export async function odaDetay(kod: string): Promise<OdaDetay | null> {
  const vt = await veritabani();
  const [x] = await vt.sorgu<Record<string, unknown>>(`SELECT ${ODA_SEC}, (SELECT rumuz FROM y_oyuncu WHERE id = d.sahip) AS kuran FROM y_oda d LEFT JOIN y_oda_uye u ON u.kod = d.kod WHERE d.kod = $1 GROUP BY d.kod`, [kod]);
  if (!x) return null;
  const temel = odaSatir(x);
  const oyuncular = (await vt.sorgu<Record<string, unknown>>(`SELECT o.id, o.rumuz, u.dolu, u.hata, u.bitis IS NOT NULL AS bitti, u.ayrildi IS NOT NULL AS ayrildi,
      u.son_gorulme > now() - interval '2 minutes' AS cevrimici, CASE WHEN o.susturma > now() THEN o.susturma END AS susturma
    FROM y_oda_uye u JOIN y_oyuncu o ON o.id = u.oyuncu_id WHERE u.kod = $1 ORDER BY u.katilma`, [kod]))
    .map((o) => ({ id: String(o.id), rumuz: String(o.rumuz), dolu: N(o.dolu), hata: N(o.hata), bitti: !!o.bitti, ayrildi: !!o.ayrildi, cevrimici: !!o.cevrimici, susturma: o.susturma ? new Date(String(o.susturma)).toISOString() : null }));
  const mesajlar = (await vt.sorgu<Record<string, unknown>>(`SELECT m.metin, m.zaman, o.rumuz, o.id FROM y_oda_mesaj m JOIN y_oyuncu o ON o.id = m.oyuncu_id WHERE m.kod = $1 ORDER BY m.id DESC LIMIT 150`, [kod]))
    .map((m) => ({ tur: 'mesaj' as const, rumuz: String(m.rumuz), oyuncuId: String(m.id), metin: String(m.metin), zaman: new Date(String(m.zaman)).toISOString() }));
  const filtreler = (await vt.sorgu<Record<string, unknown>>(`SELECT f.tur, f.zaman, o.rumuz, o.id FROM y_filtre f JOIN y_oyuncu o ON o.id = f.oyuncu_id WHERE f.kod = $1 ORDER BY f.id DESC LIMIT 50`, [kod]))
    .map((m) => ({ tur: 'filtre' as const, rumuz: String(m.rumuz), oyuncuId: String(m.id), metin: FILTRE_AD[String(m.tur)] ?? String(m.tur), zaman: new Date(String(m.zaman)).toISOString() }));
  const akis = [...mesajlar, ...filtreler].sort((a, b) => a.zaman.localeCompare(b.zaman));
  const sayac = new Map<string, number>();
  for (const f of filtreler) sayac.set(f.rumuz, (sayac.get(f.rumuz) ?? 0) + 1);
  const sv = String(x.seviye);
  const eslesmeVeyaCocuk = !!x.eslesme || (seviyeMi(sv) && SEVIYE[sv].cocuk);
  return { ...temel, kuran: String(x.kuran ?? ''), sohbet: eslesmeVeyaCocuk ? 'hazir' : 'serbest', oyuncular, akis,
    filtreKisi: [...sayac].map(([rumuz, sayi]) => ({ rumuz, sayi })).filter((f) => f.sayi >= 2) };
}

/* ---------- Genel bakış uyarıları ---------- */
export async function uyariVerisi(): Promise<{ sikayetAcik: number; hataAcik: number; filtre24: number; hizli24: number; filtreOda: string | null }> {
  const vt = await veritabani();
  const [u] = await vt.sorgu<Record<string, unknown>>(`SELECT
    (SELECT count(*) FROM y_sikayet WHERE kapandi IS NULL) AS sikayet,
    (SELECT count(*) FROM y_hata WHERE kapandi IS NULL) AS hata,
    (SELECT count(*) FROM y_filtre WHERE zaman > now() - interval '1 day') AS filtre,
    (SELECT kod FROM y_filtre WHERE zaman > now() - interval '1 day' ORDER BY id DESC LIMIT 1) AS filtre_oda,
    (SELECT count(*) FROM y_sonuc s WHERE s.olusturma > now() - interval '1 day' AND NOT s.yarim
       AND s.sure < 0.25 * (SELECT avg(z.sure) FROM y_sonuc z WHERE z.seviye = s.seviye AND NOT z.yarim)) AS hizli`);
  return { sikayetAcik: N(u.sikayet), hataAcik: N(u.hata), filtre24: N(u.filtre), hizli24: N(u.hizli), filtreOda: u.filtre_oda ? String(u.filtre_oda) : null };
}
export async function hizliSonuclar(): Promise<{ id: number; oyuncuId: string; rumuz: string; seviye: string; sure: number; ort: number; zaman: string }[]> {
  const vt = await veritabani();
  return (await vt.sorgu<Record<string, unknown>>(`SELECT s.id, s.oyuncu_id, o.rumuz, s.seviye, s.sure, a.ort, s.olusturma FROM y_sonuc s JOIN y_oyuncu o ON o.id = s.oyuncu_id
      JOIN (SELECT seviye, avg(sure) AS ort FROM y_sonuc WHERE NOT yarim GROUP BY seviye) a ON a.seviye = s.seviye
      WHERE s.olusturma > now() - interval '7 days' AND NOT s.yarim AND s.sure < 0.25 * a.ort ORDER BY s.olusturma DESC LIMIT 30`))
    .map((x) => ({ id: N(x.id), oyuncuId: String(x.oyuncu_id), rumuz: String(x.rumuz), seviye: String(x.seviye), sure: N(x.sure), ort: Math.round(N(x.ort)), zaman: new Date(String(x.olusturma)).toISOString() }));
}

/* ---------- İşlem kaydı ve yöneticiler ---------- */
export async function kayitListesi(): Promise<{ id: number; zaman: string; kim: string; rol: string; islem: string; hedef: string | null; ayrinti: string | null }[]> {
  return (await (await veritabani()).sorgu<Record<string, unknown>>('SELECT * FROM y_yonetim_kayit ORDER BY id DESC LIMIT 200'))
    .map((x) => ({ id: N(x.id), zaman: new Date(String(x.zaman)).toISOString(), kim: String(x.kim), rol: String(x.rol), islem: String(x.islem), hedef: x.hedef ? String(x.hedef) : null, ayrinti: x.ayrinti ? String(x.ayrinti) : null }));
}
export async function yoneticiListesi(): Promise<{ id: number; ad: string; rol: Rol; bekliyor: boolean; davetBitti: boolean; olusturma: string; sonGiris: string | null; ekleyen: string | null }[]> {
  return (await (await veritabani()).sorgu<Record<string, unknown>>('SELECT * FROM y_yonetici ORDER BY id'))
    .map((x) => ({ id: N(x.id), ad: String(x.ad), rol: (rolMu(x.rol) ? x.rol : 'izleyici') as Rol, bekliyor: !x.sifre_ozet, davetBitti: !x.sifre_ozet && (!x.davet_bitis || new Date(String(x.davet_bitis)) < new Date()),
      olusturma: new Date(String(x.olusturma)).toISOString(), sonGiris: x.son_giris ? new Date(String(x.son_giris)).toISOString() : null, ekleyen: x.ekleyen ? String(x.ekleyen) : null }));
}

/* ---------- İşlemler: her biri yetki denetiminden geçer ve kayda yazılır ---------- */
const ISLEM_YETKI: Record<string, Yetki> = {
  sonucSil: 'sonuc', sikayetKapat: 'sikayet', sikayetAc: 'sikayet', hataKapat: 'sikayet', hataAc: 'sikayet', rumuz: 'rumuz', sustur: 'sustur', susturKaldir: 'sustur',
  odaKapat: 'oda', oyuncuSil: 'hesapSil', yoneticiEkle: 'yoneticiler', yoneticiRol: 'yoneticiler', yoneticiDavet: 'yoneticiler', yoneticiKaldir: 'yoneticiler',
};
const SUSTUR_SURE: Record<string, [string, string]> = { '24s': ["interval '1 day'", '24 saat'], '7g': ["interval '7 days'", '7 gün'], 'suresiz': ["interval '100 years'", 'süresiz'] };
const rumuzAl = async (id: string) => (await (await veritabani()).sorgu<{ rumuz: string }>('SELECT rumuz FROM y_oyuncu WHERE id = $1', [id]))[0]?.rumuz ?? null;

export async function yonetimIslem(y: Yonetici, islem: string, g: Record<string, unknown>): Promise<{ hata?: string; baglanti?: string }> {
  const yetki = ISLEM_YETKI[islem];
  if (!yetki) return { hata: 'Bilinmeyen işlem.' };
  if (!yetkili(y, yetki)) return { hata: `Bu işlem için yetkin yok (${ROL_AD[y.rol]}).` };
  const vt = await veritabani();
  const id = String(g.id ?? '');

  if (islem === 'sonucSil') {
    const [s] = await vt.sorgu<{ rumuz: string; seviye: string; sure: number }>('DELETE FROM y_sonuc s USING y_oyuncu o WHERE s.id = $1 AND o.id = s.oyuncu_id RETURNING o.rumuz, s.seviye, s.sure', [Number(id)]);
    if (s) await kayitYaz(y, 'Sonucu sıralamadan çıkardı', s.rumuz, `${s.seviye}, ${Math.floor(N(s.sure) / 60)} dk ${N(s.sure) % 60} sn`);
    return {};
  }
  if (islem === 'hataKapat' || islem === 'hataAc') {
    const [h] = await vt.sorgu<{ tur: string }>(`UPDATE y_hata SET kapandi = ${islem === 'hataKapat' ? 'now()' : 'NULL'} WHERE id = $1 ${islem === 'hataKapat' ? 'AND kapandi IS NULL' : ''} RETURNING tur`, [Number(id)]);
    if (h) await kayitYaz(y, islem === 'hataKapat' ? 'Hata bildirimini kapattı' : 'Hata bildirimini yeniden açtı', `#${Number(id)}`, (HATA_TURLERI as Record<string, string>)[h.tur] ?? h.tur);
    return {};
  }
  if (islem === 'sikayetKapat' || islem === 'sikayetAc') {
    const [k] = await vt.sorgu<{ rumuz: string }>(`UPDATE y_sikayet k SET kapandi = ${islem === 'sikayetKapat' ? 'now()' : 'NULL'} FROM y_oyuncu o WHERE k.id = $1 AND o.id = k.hedef RETURNING o.rumuz`, [Number(id)]);
    if (k) await kayitYaz(y, islem === 'sikayetKapat' ? 'Şikâyeti kapattı' : 'Şikâyeti yeniden açtı', k.rumuz, null);
    return {};
  }
  if (islem === 'rumuz') {
    const r = String(g.rumuz ?? '').trim();
    if (!/^[\p{L}\p{N}_.-]{3,20}$/u.test(r)) return { hata: 'Rumuz 3–20 karakter olmalı (harf, rakam, _ . -).' };
    const eski = await rumuzAl(id);
    const x = await vt.sorgu('UPDATE y_oyuncu SET rumuz = $2 WHERE id = $1 AND NOT EXISTS (SELECT 1 FROM y_oyuncu WHERE lower(rumuz) = lower($2) AND id <> $1) RETURNING id', [id, r]);
    if (!x.length) return { hata: 'Bu rumuz alınmış.' };
    await kayitYaz(y, 'Rumuzu değiştirdi', r, `eski ad: ${eski}`);
    return {};
  }
  if (islem === 'sustur') {
    const sure = SUSTUR_SURE[String(g.sure)];
    if (!sure) return { hata: 'Süre seç.' };
    const x = await vt.sorgu<{ rumuz: string }>(`UPDATE y_oyuncu SET susturma = now() + ${sure[0]} WHERE id = $1 RETURNING rumuz`, [id]);
    if (x[0]) await kayitYaz(y, 'Sohbette susturdu', x[0].rumuz, sure[1]);
    return {};
  }
  if (islem === 'susturKaldir') {
    const x = await vt.sorgu<{ rumuz: string }>('UPDATE y_oyuncu SET susturma = NULL WHERE id = $1 RETURNING rumuz', [id]);
    if (x[0]) await kayitYaz(y, 'Susturmayı kaldırdı', x[0].rumuz, null);
    return {};
  }
  if (islem === 'odaKapat') {
    const x = await vt.sorgu<{ kod: string }>('UPDATE y_oda SET kapanis = now() WHERE kod = $1 AND kapanis IS NULL RETURNING kod', [id.toUpperCase()]);
    if (x[0]) await kayitYaz(y, 'Odayı kapattı', x[0].kod, null);
    return {};
  }
  if (islem === 'oyuncuSil') {
    const rumuz = await rumuzAl(id);
    if (!rumuz) return {};
    if (String(g.onay ?? '').trim() !== rumuz) return { hata: 'Onay için oyuncunun rumuzunu aynen yazmalısın.' };
    await vt.sorgu('DELETE FROM y_oyuncu WHERE id = $1', [id]);
    await kayitYaz(y, 'Oyuncu hesabını sildi', rumuz, null);
    return {};
  }

  // Yöneticiler (yalnızca Sahip). Sahip rolü verilmez: Sahip ortak şifreyle girer.
  const rol = String(g.rol ?? '');
  const rolUygun = rolMu(rol) && rol !== 'sahip';
  const davetUret = async (yid: number) => {
    const t = randomBytes(24).toString('base64url');
    await vt.sorgu(`UPDATE y_yonetici SET davet_ozet = $2, davet_bitis = now() + interval '7 days' WHERE id = $1`, [yid, ozet(t)]);
    return `/yonetim/davet?t=${t}`;
  };
  if (islem === 'yoneticiEkle') {
    const ad = String(g.ad ?? '').trim();
    if (!/^[\p{L}\p{N}_.-]{3,30}$/u.test(ad)) return { hata: 'Kullanıcı adı 3–30 karakter olmalı (harf, rakam, _ . -).' };
    if (!rolUygun) return { hata: 'Rol seç.' };
    const x = await vt.sorgu<{ id: number }>('INSERT INTO y_yonetici (ad, rol, ekleyen) SELECT $1, $2, $3 WHERE NOT EXISTS (SELECT 1 FROM y_yonetici WHERE lower(ad) = lower($1)) RETURNING id', [ad, rol, y.ad]);
    if (!x[0]) return { hata: 'Bu kullanıcı adı zaten var.' };
    await kayitYaz(y, 'Yönetici ekledi', ad, ROL_AD[rol as Rol]);
    return { baglanti: await davetUret(Number(x[0].id)) };
  }
  const [hedef] = await vt.sorgu<{ id: number; ad: string; rol: string }>('SELECT id, ad, rol FROM y_yonetici WHERE id = $1', [Number(id)]);
  if (!hedef) return { hata: 'Yönetici bulunamadı.' };
  if (islem === 'yoneticiRol') {
    if (!rolUygun) return { hata: 'Geçersiz rol.' };
    await vt.sorgu('UPDATE y_yonetici SET rol = $2 WHERE id = $1', [hedef.id, rol]);
    await kayitYaz(y, 'Rolünü değiştirdi', hedef.ad, `${rolMu(hedef.rol) ? ROL_AD[hedef.rol] : hedef.rol} → ${ROL_AD[rol as Rol]}`);
    return {};
  }
  if (islem === 'yoneticiDavet') {
    await vt.sorgu('DELETE FROM y_yonetim_oturum WHERE yonetici_id = $1', [hedef.id]);
    await kayitYaz(y, 'Yeni giriş bağlantısı oluşturdu', hedef.ad, null);
    return { baglanti: await davetUret(hedef.id) };
  }
  if (islem === 'yoneticiKaldir') {
    await vt.sorgu('DELETE FROM y_yonetici WHERE id = $1', [hedef.id]);
    await kayitYaz(y, 'Yöneticiyi kaldırdı', hedef.ad, null);
    return {};
  }
  return { hata: 'Bilinmeyen işlem.' };
}
