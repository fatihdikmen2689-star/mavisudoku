/**
 * Saklama sürelerinin uygulanması (gizlilik politikasının 9. bölümü):
 * - Misafir kayıtları son etkinlikten 12 ay sonra silinir (oyunları da silinir).
 * - Üyeliğe aktarılmış misafir kayıtları 1 gün sonra silinir (oyunlar zaten hesaba taşındı).
 * - Süresi dolan oturumlar silinir; şifre sıfırlama kayıtları 1 gün sonra silinir.
 * - Yanıtlanmamış, reddedilmiş ya da iptal edilmiş maç davetleri 30 gün sonra silinir.
 * Ayrı bir zamanlayıcı gerektirmesin diye sık kullanılan işlemlerden (misafir oluşturma, oturum açma)
 * en fazla 6 saatte bir çağrılır.
 */
import type { Veritabani } from './db.ts';

const ARALIK_MS = 6 * 3600_000;
const g = globalThis as unknown as { __msSonTemizlik?: number };

export interface TemizlikSonucu { misafir: number; oturum: number; sifirlama: number; davet: number }

export async function temizlikYap(db: Veritabani): Promise<TemizlikSonucu> {
  const misafir = await db.sorgu(
    `DELETE FROM misafirler m
     WHERE (m.aktarilan_kullanici IS NOT NULL AND m.olusturma < now() - interval '1 day')
        OR (m.aktarilan_kullanici IS NULL
            AND m.olusturma < now() - interval '12 months'
            AND NOT EXISTS (SELECT 1 FROM oyunlar o WHERE o.misafir_id = m.id
                            AND greatest(o.baslangic, coalesce(o.bitis, o.baslangic)) > now() - interval '12 months'))
     RETURNING id`);
  const oturum = await db.sorgu(`DELETE FROM oturumlar WHERE bitis < now() RETURNING kullanici_id`);
  const sifirlama = await db.sorgu(`DELETE FROM sifre_sifirlama WHERE olusturma < now() - interval '1 day' RETURNING kullanici_id`);
  await db.sorgu(`DELETE FROM giris_denemeleri WHERE bitis < now()`);
  await db.sorgu(`DELETE FROM google_bekleyen WHERE bitis < now()`);
  await db.sorgu(`DELETE FROM hata_kayitlari WHERE son < now() - interval '30 days'`);
  const davet = await db.sorgu(`DELETE FROM maclar WHERE durum IN ('bekliyor', 'reddedildi', 'iptal', 'suresi-doldu') AND olusturma < now() - interval '30 days' RETURNING id`);
  return { misafir: misafir.length, oturum: oturum.length, sifirlama: sifirlama.length, davet: davet.length };
}

/** Son temizlikten bu yana 6 saat geçtiyse arka planda temizlik yapar; isteği bekletmez */
export function temizlikGerekirse(db: Veritabani): void {
  const simdi = Date.now();
  if (g.__msSonTemizlik && simdi - g.__msSonTemizlik < ARALIK_MS) return;
  g.__msSonTemizlik = simdi;
  temizlikYap(db).catch((e) => console.error('[temizlik]', e));
}
