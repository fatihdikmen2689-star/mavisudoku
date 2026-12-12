/**
 * Yönetim paneli: YONETIM_SIFRESI ortam değişkeniyle giriş. Oturum, şifreden türetilen anahtarla imzalı bir çerezdir
 * (şifre değişince bütün oturumlar düşer). Çok sayıda yanlış denemede IP kısa süre kilitlenir.
 */
import { cookies, headers } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { veritabani } from './db.ts';
import { gunAnahtari } from '../lib/tarih.ts';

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
  sonCozumler: { id: number; rumuz: string; kimlik: string; seviye: string; sure: number; hata: number; ipucu: number; puan: number; zaman: string }[];
  oyuncular: { id: string; rumuz: string; google: boolean; olusturma: string; son: string; cozulen: number; puan: number }[];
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

  const sonCozumler = (await vt.sorgu<Record<string, unknown>>(`SELECT s.id, o.rumuz, s.kimlik, s.seviye, s.sure, s.hata, s.ipucu, s.puan, s.olusturma FROM y_sonuc s JOIN y_oyuncu o ON o.id = s.oyuncu_id ORDER BY s.olusturma DESC LIMIT 40`))
    .map((x) => ({ id: N(x.id), rumuz: String(x.rumuz), kimlik: String(x.kimlik), seviye: String(x.seviye), sure: N(x.sure), hata: N(x.hata), ipucu: N(x.ipucu), puan: N(x.puan), zaman: new Date(String(x.olusturma)).toISOString() }));

  const ara = arama.trim();
  const oyuncular = (await vt.sorgu<Record<string, unknown>>(`SELECT o.id, o.rumuz, o.google_sub IS NOT NULL AS google, o.olusturma, o.son_gorulme, count(s.id) AS cozulen, coalesce(sum(s.puan), 0) AS puan
    FROM y_oyuncu o LEFT JOIN y_sonuc s ON s.oyuncu_id = o.id ${ara ? 'WHERE o.rumuz ILIKE $1' : ''} GROUP BY o.id ORDER BY ${ara ? 'o.rumuz' : 'puan DESC, o.olusturma DESC'} LIMIT 50`, ara ? [`%${ara}%`] : []))
    .map((x) => ({ id: String(x.id), rumuz: String(x.rumuz), google: !!x.google, olusturma: new Date(String(x.olusturma)).toISOString(), son: new Date(String(x.son_gorulme)).toISOString(), cozulen: N(x.cozulen), puan: N(x.puan) }));

  const odalar = (await vt.sorgu<Record<string, unknown>>(`SELECT d.kod, d.seviye, d.kapasite, d.baslangic, d.olusturma, count(u.oyuncu_id) AS uye, count(u.bitis) AS biten FROM y_oda d LEFT JOIN y_oda_uye u ON u.kod = d.kod GROUP BY d.kod ORDER BY d.olusturma DESC LIMIT 20`))
    .map((x) => ({ kod: String(x.kod), seviye: String(x.seviye), kapasite: N(x.kapasite), uye: N(x.uye), biten: N(x.biten), baslangic: x.baslangic ? new Date(String(x.baslangic)).toISOString() : null, olusturma: new Date(String(x.olusturma)).toISOString() }));

  return { ozet, gunluk, saatler, seviyeler, sayfalar, pdfler, sonCozumler, oyuncular, odalar };
}

/** Moderasyon işlemleri */
export async function yonetimIslem(islem: string, g: Record<string, unknown>): Promise<string | null> {
  const vt = await veritabani();
  if (islem === 'sonucSil') { await vt.sorgu('DELETE FROM y_sonuc WHERE id = $1', [Number(g.id)]); return null; }
  if (islem === 'oyuncuSil') { await vt.sorgu('DELETE FROM y_oyuncu WHERE id = $1', [String(g.id)]); return null; }
  if (islem === 'rumuz') {
    const r = String(g.rumuz ?? '').trim();
    if (!/^[\p{L}\p{N}_.-]{3,20}$/u.test(r)) return 'Rumuz 3–20 karakter olmalı.';
    const x = await vt.sorgu('UPDATE y_oyuncu SET rumuz = $2 WHERE id = $1 AND NOT EXISTS (SELECT 1 FROM y_oyuncu WHERE lower(rumuz) = lower($2) AND id <> $1) RETURNING id', [String(g.id), r]);
    return x.length ? null : 'Bu rumuz alınmış.';
  }
  return 'Bilinmeyen işlem.';
}
