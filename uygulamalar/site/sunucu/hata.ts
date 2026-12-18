import { veritabani } from './db.ts';
import { filtrele } from './filtre.ts';
import { HATA_EN_UZUN, hataTuruMu } from '../lib/hata.ts';

/** Metindeki e-posta ve telefon numarası gibi kişisel bilgileri siler; bildirimler anonim kalır */
export function kisiselSil(metin: string): string {
  return metin
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[e-posta silindi]')
    .replace(/(\+?\d[\s.-]?){10,}/g, '[numara silindi]');
}

const sinir = new Map<string, number[]>();
/** Aynı yerden 10 dakikada en çok 5 bildirim (bellekte tutulur, kaydedilmez) */
function cokSikMi(anahtar: string): boolean {
  const simdi = Date.now();
  const liste = (sinir.get(anahtar) ?? []).filter((z) => simdi - z < 10 * 60_000);
  if (liste.length >= 5) { sinir.set(anahtar, liste); return true; }
  liste.push(simdi); sinir.set(anahtar, liste);
  if (sinir.size > 5000) sinir.clear();
  return false;
}

export type HataSonucu = 'tamam' | 'gecersiz' | 'kufur' | 'cok';

export async function hataKaydet(g: Record<string, unknown>, anahtar: string): Promise<HataSonucu> {
  const metin = typeof g.metin === 'string' ? g.metin.trim() : '';
  if (!hataTuruMu(g.tur) || metin.length < 3 || metin.length > HATA_EN_UZUN) return 'gecersiz';
  if (filtrele(metin) === 'agir') return 'kufur';
  if (cokSikMi(anahtar)) return 'cok';
  const sayfa = typeof g.sayfa === 'string' && /^\/[\w\-/.%]*$/.test(g.sayfa) ? g.sayfa.slice(0, 200) : '/';
  const cihaz = typeof g.cihaz === 'string' ? g.cihaz.replace(/[^\p{L}\d .,·×/()-]/gu, '').slice(0, 120) : '';
  const vt = await veritabani();
  await vt.sorgu('INSERT INTO y_hata (tur, metin, sayfa, cihaz) VALUES ($1, $2, $3, $4)', [g.tur, kisiselSil(metin), sayfa, cihaz]);
  return 'tamam';
}
