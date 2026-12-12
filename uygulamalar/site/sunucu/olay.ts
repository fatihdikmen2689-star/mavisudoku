/** Anonim sayaçlar: günlük toplamlar (sayfa, oyun başlatma, PDF, oda). Kişi bilgisi tutulmaz. */
import { veritabani } from './db.ts';
import { gunAnahtari } from '../lib/tarih.ts';

export type OlayTuru = 'sayfa' | 'basla' | 'pdf' | 'oda' | 'bitir';

const saat = () => Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', hourCycle: 'h23' }).format(new Date()));

export async function olay(tur: OlayTuru, anahtar = '') {
  try {
    const vt = await veritabani();
    const gun = gunAnahtari();
    await vt.sorgu('INSERT INTO y_olay (gun, tur, anahtar, sayi) VALUES ($1,$2,$3,1) ON CONFLICT (gun, tur, anahtar) DO UPDATE SET sayi = y_olay.sayi + 1', [gun, tur, anahtar.slice(0, 120)]);
    await vt.sorgu('INSERT INTO y_olay_saat (gun, saat, tur, sayi) VALUES ($1,$2,$3,1) ON CONFLICT (gun, saat, tur) DO UPDATE SET sayi = y_olay_saat.sayi + 1', [gun, saat(), tur]);
  } catch (e) { console.error('[olay]', e); }
}
