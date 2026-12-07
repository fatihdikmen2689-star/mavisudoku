/** Google sonucu → çerezler: üye ise oturum açılır (misafir ilerlemesi aktarılır), yeni ise son adım çerezi yazılır */
import { cookies } from 'next/headers';
import type { Veritabani } from './db.ts';
import { oturumAc, misafirAktar, OTURUM_GUN } from './kimlik.ts';
import { mevcutOyuncu, cerezAyari, OTURUM_CEREZ, MISAFIR_CEREZ } from './istek.ts';
import { BEKLEYEN_DAKIKA, GOOGLE_KAYIT_CEREZ, type GoogleSonucu } from './google.ts';

export async function googleSonucunuUygula(db: Veritabani, sonuc: GoogleSonucu): Promise<'uye' | 'yeni'> {
  const c = await cookies();
  if (sonuc.tip === 'yeni') {
    c.set(GOOGLE_KAYIT_CEREZ, sonuc.jeton, { ...cerezAyari(1), maxAge: BEKLEYEN_DAKIKA * 60 });
    return 'yeni';
  }
  const onceki = await mevcutOyuncu();
  if (onceki?.tip === 'misafir') {
    await misafirAktar(db, onceki.id, sonuc.oyuncu.id);
    c.delete(MISAFIR_CEREZ);
  }
  c.set(OTURUM_CEREZ, await oturumAc(db, sonuc.oyuncu.id), cerezAyari(OTURUM_GUN));
  return 'uye';
}
