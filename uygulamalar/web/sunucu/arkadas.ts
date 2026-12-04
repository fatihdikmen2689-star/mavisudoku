/**
 * Arkadaş listesi: rumuzla eklenen kişiler. Karşı tarafın onayı gerekmez; listede yalnızca rumuz görünür.
 * Çevrimiçi bilgisi, arkadaşın "listede görün" tercihine uyar (kapalıysa çevrimiçi görünmez).
 */
import { OyunHatasi } from './oyun.ts';
import type { Veritabani } from './db.ts';
import type { Oyuncu } from './kimlik.ts';

export const EN_FAZLA_ARKADAS = 100;
type Uye = Extract<Oyuncu, { tip: 'uye' }>;
const uye = (o: Oyuncu | null): Uye => {
  if (!o || o.tip !== 'uye') throw new OyunHatasi('Bu bölüm üyelere özel.', 401);
  return o;
};
const rumuzTemizle = (r: unknown) => String(r ?? '').trim().toLowerCase().replace(/^@/, '').slice(0, 30);

export interface Arkadas { rumuz: string; cevrimici: boolean; macta: boolean }

export async function arkadasListesi(db: Veritabani, o: Oyuncu | null): Promise<Arkadas[]> {
  const ben = uye(o);
  return db.sorgu<Arkadas>(
    `SELECT k.rumuz,
       (c.son > now() - interval '120 seconds' AND coalesce(k.cevrimici_gorun, (extract(year from now())::int - k.dogum_yili) >= 18)) IS TRUE AS cevrimici,
       EXISTS (SELECT 1 FROM maclar m JOIN oyunlar o ON o.bulmaca_id = m.bulmaca_id AND o.kullanici_id = k.id
               WHERE m.durum = 'basladi' AND k.id IN (m.davet_eden, m.davet_edilen) AND m.baslangic > now() - interval '60 minutes' AND o.bitis IS NULL) AS macta
     FROM arkadaslar a JOIN kullanicilar k ON k.id = a.arkadas_id LEFT JOIN cevrimici c ON c.kullanici_id = k.id
     WHERE a.kullanici_id = $1
       AND NOT EXISTS (SELECT 1 FROM engeller e WHERE (e.engelleyen = $1 AND e.engellenen = k.id) OR (e.engelleyen = k.id AND e.engellenen = $1))
     ORDER BY 2 DESC, k.rumuz`, [ben.id]);
}

export async function arkadasEkle(db: Veritabani, o: Oyuncu | null, rumuz: unknown): Promise<{ rumuz: string }> {
  const ben = uye(o);
  const r = await db.sorgu<{ id: number; rumuz: string }>(`SELECT id, rumuz FROM kullanicilar WHERE rumuz = $1`, [rumuzTemizle(rumuz)]);
  if (!r.length) throw new OyunHatasi('Bu rumuzla bir üye bulunamadı.', 404);
  if (r[0].id === ben.id) throw new OyunHatasi('Kendini arkadaş olarak ekleyemezsin.');
  const [{ engel }] = await db.sorgu<{ engel: boolean }>(
    `SELECT EXISTS (SELECT 1 FROM engeller WHERE (engelleyen = $1 AND engellenen = $2) OR (engelleyen = $2 AND engellenen = $1)) AS engel`, [ben.id, r[0].id]);
  if (engel) throw new OyunHatasi('Bu oyuncuyu ekleyemezsin.', 403);
  const [{ n }] = await db.sorgu<{ n: number }>(`SELECT count(*)::int AS n FROM arkadaslar WHERE kullanici_id = $1`, [ben.id]);
  if (n >= EN_FAZLA_ARKADAS) throw new OyunHatasi(`En fazla ${EN_FAZLA_ARKADAS} arkadaş ekleyebilirsin.`);
  await db.sorgu(`INSERT INTO arkadaslar (kullanici_id, arkadas_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`, [ben.id, r[0].id]);
  return { rumuz: r[0].rumuz };
}

export async function arkadasKaldir(db: Veritabani, o: Oyuncu | null, rumuz: unknown): Promise<void> {
  const ben = uye(o);
  await db.sorgu(`DELETE FROM arkadaslar a USING kullanicilar k WHERE a.kullanici_id = $1 AND a.arkadas_id = k.id AND k.rumuz = $2`, [ben.id, rumuzTemizle(rumuz)]);
}
