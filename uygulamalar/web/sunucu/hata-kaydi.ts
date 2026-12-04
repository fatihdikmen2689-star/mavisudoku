/**
 * Hata takibi: tarayıcı ve sunucu hataları aynı imzayla tek satırda birikir (sayı ve son görülme artar).
 * HATA_WEBHOOK_URL tanımlıysa (ör. n8n webhook'u) ilk kez görülen her hata oraya da bildirilir.
 * Kişisel veri tutulmaz: IP yok, adres sorgu parametresiz, mesajlar kısaltılır.
 */
import { createHash } from 'node:crypto';
import type { Veritabani } from './db.ts';

export interface HataGirdisi { kaynak: 'tarayici' | 'sunucu'; mesaj: string; ayrinti?: string; adres?: string; tarayici?: string }
const EN_COK_SATIR = 5000;

const kisalt = (x: unknown, n: number) => String(x ?? '').replace(/[\u0000-\u001f]+/g, ' ').slice(0, n);
/** Adresten sorgu ve parçayı at; e-posta ya da jeton taşıyabilir */
const temizAdres = (a?: string) => { try { const u = new URL(String(a), 'https://x'); return u.pathname.slice(0, 200); } catch { return ''; } };

export async function hataKaydet(db: Veritabani, g: HataGirdisi): Promise<void> {
  const mesaj = kisalt(g.mesaj, 500) || 'Bilinmeyen hata';
  const ayrinti = kisalt(g.ayrinti, 4000);
  const ilkSatir = ayrinti.split('\n').find((s) => s.includes(':')) ?? '';
  const imza = createHash('sha256').update(`${g.kaynak}|${mesaj}|${ilkSatir}`).digest('hex').slice(0, 40);
  const r = await db.sorgu<{ sayi: number }>(
    `UPDATE hata_kayitlari SET sayi = sayi + 1, son = now() WHERE imza = $1 RETURNING sayi`, [imza]);
  if (r.length) return;
  const [{ adet }] = await db.sorgu<{ adet: number }>(`SELECT count(*)::int AS adet FROM hata_kayitlari`);
  if (adet >= EN_COK_SATIR) return; // birisi sahte hata yağdırırsa tablo şişmesin
  await db.sorgu(
    `INSERT INTO hata_kayitlari (kaynak, mesaj, ayrinti, adres, tarayici, imza) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (imza) DO NOTHING`,
    [g.kaynak, mesaj, ayrinti, temizAdres(g.adres), kisalt(g.tarayici, 200), imza]);
  const kanca = process.env.HATA_WEBHOOK_URL;
  if (kanca) {
    void fetch(kanca, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ site: 'MaviSudoku', kaynak: g.kaynak, mesaj, adres: temizAdres(g.adres), ayrinti: ayrinti.slice(0, 1500) }),
      signal: AbortSignal.timeout(4000),
    }).catch(() => { /* bildirim gitmezse kayıt yine durur */ });
  }
}

export async function sonHatalar(db: Veritabani, adet = 50) {
  return db.sorgu<{ kaynak: string; mesaj: string; adres: string | null; sayi: number; ilk: Date; son: Date }>(
    `SELECT kaynak, mesaj, adres, sayi, ilk, son FROM hata_kayitlari ORDER BY son DESC LIMIT $1`, [adet]);
}
