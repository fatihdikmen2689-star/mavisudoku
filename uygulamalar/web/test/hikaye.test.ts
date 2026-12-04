/** Instagram hikâyesi verisi: yalnızca çözen oyuncu, veritabanındaki gerçek sonuçla */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil, misafirOlustur } from '../sunucu/kimlik.ts';
import { oyunVer, oyunBitir, cozumKaristir, OyunHatasi } from '../sunucu/oyun.ts';
import { hikayeVerisi } from '../sunucu/hikaye.ts';

let db: Veritabani;
before(async () => { db = await veritabani(); });
after(async () => { await veritabaniSifirla(); });

test('hikâye verisi: gerçek süre, sıra ve çözmeyene kapalı', async () => {
  const u = await kayitOl(db, { eposta: `hikaye${Date.now()}@ornek.com`, sifre: 'gizli-sifre-123', ad: 'Deniz', soyad: 'Ak', rumuz: `hk${Date.now() % 1e8}`,
    dogumYili: buYil() - 30, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false });
  const v = await oyunVer(db, u, 'mini4');
  await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '30 minutes' WHERE id = $1`, [v.oyunId]);
  const s = await oyunBitir(db, u, v.oyunId, { cevap: cozumKaristir(v.cozumK, v.oyunId), sure: 42, hata: 1, ipucu: 0 });
  const h = await hikayeVerisi(db, u, s.bulmacaId);
  assert.equal(h.sure, 42); assert.equal(h.hata, 1); assert.equal(h.puan, s.puan);
  assert.match(h.ad, /^hk\d+$/); assert.equal(h.seviye, 'mini4');
  assert.equal(h.sira, s.sira); assert.equal(h.toplam, s.toplam);
  assert.ok(h.bulmaca.includes('0'), 'çözüm değil, boşlu bulmaca');
  await assert.rejects(hikayeVerisi(db, null, s.bulmacaId), (e: unknown) => e instanceof OyunHatasi && e.durum === 401);
  const { oyuncu: m } = await misafirOlustur(db, '10.9.9.9');
  await assert.rejects(hikayeVerisi(db, m, s.bulmacaId), (e: unknown) => e instanceof OyunHatasi && e.durum === 404);
});
