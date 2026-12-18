/** Tarayıcıda (localStorage) oyun kaydı ve kişisel istatistikler. Hesap gerekmez. */
import type { SeviyeId } from '@mavisudoku/motor';
import { gunAnahtari } from './tarih.ts';

export interface OyunKaydi {
  girilen: number[];
  notlar: number[];
  hata: number;
  ipucu: number;
  sure: number;
  bitti: boolean;
  seviye: SeviyeId;
  baslik: string;
  tarih: number;
  ekHata?: number;
  ekIpucu?: number;
  /** Bitiş sonucu sunucuya ulaştı (ulaşmadıysa sayfa yeniden açılınca tekrar gönderilir) */
  kaydedildi?: boolean;
}

export interface Istatistik {
  cozulen: number;
  enIyi: Partial<Record<SeviyeId, number>>;
  /** Günün sudokusu serisi */
  seri: number;
  enUzunSeri: number;
  sonGun: string | null;
  /** Çözülen günlerin anahtarları (son 60) */
  gunler: string[];
  cozulenler: string[];
  toplamPuan: number;
  /** Puan ölçeği sürümü (75 = güncel ölçek) */
  olcek?: number;
}

const ON = 'ms:';
const BOS: Istatistik = { cozulen: 0, enIyi: {}, seri: 0, enUzunSeri: 0, sonGun: null, gunler: [], cozulenler: [], toplamPuan: 0 };

const oku = <T,>(k: string): T | null => {
  try { const v = localStorage.getItem(ON + k); return v ? (JSON.parse(v) as T) : null; } catch { return null; }
};
const yaz = (k: string, v: unknown) => {
  try { localStorage.setItem(ON + k, JSON.stringify(v)); } catch { /* gizli sekme ya da dolu depo */ }
};

export const kayitOku = (kimlik: string) => oku<OyunKaydi>('oyun:' + kimlik);

export function kayitYaz(kimlik: string, k: OyunKaydi) {
  yaz('oyun:' + kimlik, k);
  // Eski kayıtları temizle (en fazla 40 oyun)
  try {
    const anahtarlar = Object.keys(localStorage).filter((x) => x.startsWith(ON + 'oyun:'));
    if (anahtarlar.length > 40) {
      const sirali = anahtarlar.map((a) => ({ a, t: (JSON.parse(localStorage.getItem(a) ?? '{}') as { tarih?: number }).tarih ?? 0 })).sort((x, y) => x.t - y.t);
      for (const { a } of sirali.slice(0, anahtarlar.length - 40)) localStorage.removeItem(a);
    }
  } catch { /* yok say */ }
}

export const istatistikOku = (): Istatistik => {
  const s: Istatistik = { ...BOS, ...(oku<Istatistik>('istatistik') ?? {}) };
  if (s.olcek !== 75) { s.toplamPuan = (s.toplamPuan ?? 0) * (s.olcek === 5 ? 15 : 75); s.olcek = 75; yaz('istatistik', s); }
  return s;
};

const dun = (anahtar: string) => {
  const [y, a, g] = anahtar.split('-').map(Number);
  return new Date(Date.UTC(y, a - 1, g - 1)).toISOString().slice(0, 10);
};

/** Çözülen bulmacayı istatistiklere işler; aynı bulmaca iki kez sayılmaz */
export function cozulduKaydet({ seviye, sure, gunluk, kimlik, puan }: { seviye: SeviyeId; sure: number; gunluk: boolean; kimlik: string; puan: number }): Istatistik {
  const s = istatistikOku();
  if (s.cozulenler.includes(kimlik)) return s;
  s.cozulenler = [...s.cozulenler, kimlik].slice(-200);
  s.cozulen += 1;
  s.toplamPuan = (s.toplamPuan ?? 0) + puan;
  const once = s.enIyi[seviye];
  if (once == null || sure < once) s.enIyi = { ...s.enIyi, [seviye]: sure };
  if (gunluk) {
    const bugun = gunAnahtari();
    if (s.sonGun !== bugun) {
      s.seri = s.sonGun === dun(bugun) ? s.seri + 1 : 1;
      s.enUzunSeri = Math.max(s.enUzunSeri, s.seri);
      s.sonGun = bugun;
      s.gunler = [...s.gunler, bugun].slice(-60);
    }
  }
  yaz('istatistik', s);
  return s;
}
