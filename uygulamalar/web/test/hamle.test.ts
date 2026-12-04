/** Hamle zamanlaması denetimi: insan eliyle oynanmamış görünen sonuçlar sıralamaya girmez */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { misafirOlustur } from '../sunucu/kimlik.ts';
import { oyunVer, oyunBitir, cozumKaristir, hamlelerMakulMu } from '../sunucu/oyun.ts';

let db: Veritabani;
before(async () => { db = await veritabani(); });
after(async () => { await veritabaniSifirla(); });

const B = '1000020000300004'; // 4×4, 12 boş
const bosHucreler = [...B].map((c, i) => (c === '0' ? i : -1)).filter((i) => i >= 0);
const kayit = (bas: number, aralik: number) => bosHucreler.map((i, k) => [bas + k * aralik, i, 1]);

test('makul kayıt: insan hızında, oyun penceresinde', () => {
  const bas = 1_000_000;
  assert.equal(hamlelerMakulMu(kayit(bas + 2000, 1800), B, bas, bas + 60_000), true);
  assert.equal(hamlelerMakulMu(undefined, B, bas, bas + 60_000), null);
});

test('şüpheli kayıtlar', () => {
  const bas = 1_000_000, simdi = bas + 60_000;
  assert.equal(hamlelerMakulMu(kayit(bas + 1000, 20), B, bas, simdi), false, 'hepsi 20 ms arayla');
  assert.equal(hamlelerMakulMu(kayit(bas + 1000, 1800).slice(3), B, bas, simdi), false, 'eksik hücre');
  assert.equal(hamlelerMakulMu(kayit(bas - 60_000, 1800), B, bas, simdi), false, 'oyundan önce');
  assert.equal(hamlelerMakulMu(kayit(bas + 1000, 1800).reverse(), B, bas, simdi), false, 'sırasız');
  assert.equal(hamlelerMakulMu('x', B, bas, simdi), false);
  assert.equal(hamlelerMakulMu([[1, 2]], B, bas, simdi), false);
});

test('oyunBitir: şüpheli kayıt sıralamaya girmez, makul kayıt girer', async () => {
  const { oyuncu } = await misafirOlustur(db, '10.7.7.7');
  for (const [beklenen, aralik] of [[false, 5], [true, 2500]] as const) {
    const v = await oyunVer(db, oyuncu, 'mini4', undefined, true);
    await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '10 minutes' WHERE id = $1`, [v.oyunId]);
    const cevap = cozumKaristir(v.cozumK, v.oyunId);
    const bos = [...v.bulmaca].map((c, i) => (c === '0' ? i : -1)).filter((i) => i >= 0);
    const t0 = Date.now() - 9 * 60_000;
    const hamleler = bos.map((i, k) => [t0 + k * aralik, i, Number(cevap[i])]);
    const s = await oyunBitir(db, oyuncu, v.oyunId, { cevap, sure: 120, hata: 0, ipucu: 0, hamleler });
    assert.equal(s.siralamada, beklenen);
  }
});
