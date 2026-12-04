/** Rozetler: çözümle kazanılır, sonuçta "yeni rozet" olarak döner */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil } from '../sunucu/kimlik.ts';
import type { Oyuncu } from '../sunucu/kimlik.ts';
import { oyunVer, oyunBitir, cozumKaristir } from '../sunucu/oyun.ts';
import { rozetler } from '../sunucu/rozet.ts';

let db: Veritabani; let u: Oyuncu & { id: number };
before(async () => {
  db = await veritabani();
  u = await kayitOl(db, { eposta: 'rozet@ornek.com', sifre: 'gizli-sifre-123', ad: 'Ad', soyad: 'Soyad', rumuz: 'rozetci',
    dogumYili: buYil() - 30, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false, veliOnay: false }) as Oyuncu & { id: number };
});
after(async () => { await veritabaniSifirla(); });

test('ilk çözüm "İlk adım" rozetini verir, ikinci çözüm vermez; seri geçmişten hesaplanır', async () => {
  assert.equal((await rozetler(db, u.id)).filter((r) => r.kazanildi).length, 0);
  const v = await oyunVer(db, u, 'mini4');
  await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '5 minutes' WHERE id = $1`, [v.oyunId]);
  const s = await oyunBitir(db, u, v.oyunId, { cevap: cozumKaristir(v.cozumK, v.oyunId), sure: 100, hata: 0, ipucu: 0 });
  assert.deepEqual(s.yeniRozetler?.map((r) => r.id), ['ilk-adim']);
  const v2 = await oyunVer(db, u, 'mini4', undefined, true);
  await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '5 minutes' WHERE id = $1`, [v2.oyunId]);
  const s2 = await oyunBitir(db, u, v2.oyunId, { cevap: cozumKaristir(v2.cozumK, v2.oyunId), sure: 100, hata: 0, ipucu: 0 });
  assert.deepEqual(s2.yeniRozetler, []);
  // 3 ayrı günde çözüm: "Alev aldı"
  await db.sorgu(`UPDATE oyunlar SET bitis = now() - interval '1 day' WHERE id = $1`, [v2.oyunId]);
  await db.sorgu(`INSERT INTO oyunlar (bulmaca_id, kullanici_id, baslangic, bitis, sure, hata, ipucu, puan) SELECT id, $1, now() - interval '2 days', now() - interval '2 days', 50, 0, 0, 10 FROM bulmacalar WHERE seviye = 'mini6' LIMIT 1`, [u.id]);
  const r = await rozetler(db, u.id);
  assert.ok(r.find((x) => x.id === 'seri-3')!.kazanildi);
  assert.equal(r.find((x) => x.id === 'on-bulmaca')!.deger, 3);
});

test('hata hakkı bitince baştan başlanan çözüm sıralamaya girmez', async () => {
  const v = await oyunVer(db, u, 'mini6', undefined, true);
  await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '5 minutes' WHERE id = $1`, [v.oyunId]);
  const s = await oyunBitir(db, u, v.oyunId, { cevap: cozumKaristir(v.cozumK, v.oyunId), sure: 200, hata: 0, ipucu: 0, bastan: true });
  assert.equal(s.siralamada, false);
  assert.equal(s.siralamaDisi, 'bastan');
});
