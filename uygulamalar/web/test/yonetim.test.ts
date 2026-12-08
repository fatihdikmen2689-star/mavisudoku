/** Yönetim: askıya alma (giriş, oturum, sıralama) ve geri açma; yorum gizleme; çözüm çıkarma */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil, girisYap, oturumAc, oturumBul } from '../sunucu/kimlik.ts';
import type { Oyuncu } from '../sunucu/kimlik.ts';
import { oyunVer, oyunBitir, cozumKaristir } from '../sunucu/oyun.ts';
import { genelSiralama } from '../sunucu/siralama.ts';
import { askiyaAl, askiyiKaldir, cozumSiralamasi, islemGunlugu, uyeAra } from '../sunucu/yonetim.ts';

let db: Veritabani; let yon: Oyuncu & { id: number }; let ali: Oyuncu & { id: number };
before(async () => {
  db = await veritabani();
  const k = (r: string) => kayitOl(db, { eposta: `${r}@ornek.com`, sifre: 'gizli-sifre-123', ad: 'Ad', soyad: 'Soyad', rumuz: r, dogumYili: buYil() - 30, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false, veliOnay: false }) as Promise<Oyuncu & { id: number }>;
  yon = await k('yonetici_y'); ali = await k('ali_y');
  const v = await oyunVer(db, ali, 'kolay');
  await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '20 minutes' WHERE id = $1`, [v.oyunId]);
  await oyunBitir(db, ali, v.oyunId, { cevap: cozumKaristir(v.cozumK, v.oyunId), sure: 600, hata: 0, ipucu: 0 });
});
after(async () => { await veritabaniSifirla(); });
const siradaMi = async () => (await genelSiralama(db, 'tum', null)).some((s) => s.ad === 'ali_y');

test('askıya al: giriş kapanır, oturum düşer, sıralamadan çıkar; geri aç: hepsi döner', async () => {
  const jeton = await oturumAc(db, ali.id);
  assert.ok(await siradaMi());
  await askiyaAl(db, yon.id, ali.id, 'hile şüphesi');
  await assert.rejects(girisYap(db, 'ali_y', 'gizli-sifre-123'), /askıya/);
  assert.equal(await oturumBul(db, jeton), null);
  assert.ok(!(await siradaMi()));
  assert.ok((await uyeAra(db, 'ali_y'))[0].askida);
  await assert.rejects(askiyaAl(db, yon.id, yon.id, ''), /Kendi/);
  await askiyiKaldir(db, yon.id, ali.id);
  assert.ok(await girisYap(db, 'ali_y', 'gizli-sifre-123'));
  assert.ok(await siradaMi());
  assert.match((await uyeAra(db, 'ali'))[0].eposta, /\*\*\*/);
});

test('çözümü sıralamadan çıkar ve geri al; işlemler günlüğe yazılır', async () => {
  const [{ id }] = await db.sorgu<{ id: number }>(`SELECT id FROM oyunlar WHERE kullanici_id = $1 AND bitis IS NOT NULL`, [ali.id]);
  await cozumSiralamasi(db, yon.id, id, true);
  assert.ok(!(await siradaMi()));
  await cozumSiralamasi(db, yon.id, id, false);
  assert.ok(await siradaMi());
  const g = await islemGunlugu(db);
  assert.deepEqual(g.map((x) => x.islem).slice(0, 4), ['cozum-geri-al', 'cozum-cikar', 'askiyi-kaldir', 'askiya-al']);
});

test('denetimin dışarıda bıraktığı çözüm yönetici tarafından sıralamaya alınır', async () => {
  const [{ id }] = await db.sorgu<{ id: number }>(`SELECT id FROM oyunlar WHERE kullanici_id = $1 AND bitis IS NOT NULL`, [ali.id]);
  await db.sorgu(`UPDATE oyunlar SET siralamada = FALSE WHERE id = $1`, [id]); // denetim dışarıda bırakmış gibi
  assert.ok(!(await siradaMi()));
  await cozumSiralamasi(db, yon.id, id, false);
  assert.ok(await siradaMi());
});
