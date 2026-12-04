/**
 * Kaba kuvvet koruması, veritabanında (sunucu yeniden başlasa da sürer):
 * IP başına 15 dakikada 10, hesap başına 15 dakikada 20 başarısız deneme.
 */
import type { Veritabani } from './db.ts';

const SURE_DK = 15;
const SINIR = { ip: 10, hesap: 20 } as const;
const anahtarlar = (ip: string, kimlik: string) => [
  { anahtar: `ip:${ip}`, sinir: SINIR.ip },
  { anahtar: `hesap:${kimlik.trim().toLocaleLowerCase('tr-TR').slice(0, 120)}`, sinir: SINIR.hesap },
];

export async function girisEngelliMi(db: Veritabani, ip: string, kimlik: string): Promise<boolean> {
  for (const { anahtar, sinir } of anahtarlar(ip, kimlik)) {
    const r = await db.sorgu<{ sayi: number }>(`SELECT sayi FROM giris_denemeleri WHERE anahtar = $1 AND bitis > now()`, [anahtar]);
    if (r.length && r[0].sayi >= sinir) return true;
  }
  return false;
}

export async function girisBasarisiz(db: Veritabani, ip: string, kimlik: string): Promise<void> {
  for (const { anahtar } of anahtarlar(ip, kimlik)) {
    await db.sorgu(
      `INSERT INTO giris_denemeleri (anahtar, sayi, bitis) VALUES ($1, 1, now() + interval '${SURE_DK} minutes')
       ON CONFLICT (anahtar) DO UPDATE SET
         sayi = CASE WHEN giris_denemeleri.bitis > now() THEN giris_denemeleri.sayi + 1 ELSE 1 END,
         bitis = CASE WHEN giris_denemeleri.bitis > now() THEN giris_denemeleri.bitis ELSE now() + interval '${SURE_DK} minutes' END`,
      [anahtar]);
  }
}

/** Başarılı girişte yalnızca IP sayacı sıfırlanır (hesap sayacı saldırganın başka IP'lerinden gelebilir) */
export async function girisBasarili(db: Veritabani, ip: string): Promise<void> {
  await db.sorgu(`DELETE FROM giris_denemeleri WHERE anahtar = $1`, [`ip:${ip}`]);
}
