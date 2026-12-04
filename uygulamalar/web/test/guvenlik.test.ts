/** Giriş denemesi sınırı (veritabanında) ve hata takibi */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { girisEngelliMi, girisBasarisiz, girisBasarili } from '../sunucu/giris-siniri.ts';
import { hataKaydet, sonHatalar } from '../sunucu/hata-kaydi.ts';
import { temizlikYap } from '../sunucu/temizlik.ts';

let db: Veritabani;
before(async () => { db = await veritabani(); });
after(async () => { await veritabaniSifirla(); });

test('giriş sınırı: IP başına 10 deneme, başarılı giriş IP sayacını sıfırlar', async () => {
  const ip = '10.1.2.3';
  for (let i = 0; i < 9; i++) await girisBasarisiz(db, ip, `kisi${i}@ornek.com`);
  assert.equal(await girisEngelliMi(db, ip, 'baska@ornek.com'), false);
  await girisBasarisiz(db, ip, 'kisi9@ornek.com');
  assert.equal(await girisEngelliMi(db, ip, 'baska@ornek.com'), true);
  assert.equal(await girisEngelliMi(db, '10.9.9.9', 'baska@ornek.com'), false, 'başka IP etkilenmez');
  await girisBasarili(db, ip);
  assert.equal(await girisEngelliMi(db, ip, 'baska@ornek.com'), false);
});

test('giriş sınırı: hesap başına 20 deneme (farklı IP\'lerden)', async () => {
  for (let i = 0; i < 20; i++) await girisBasarisiz(db, `10.50.0.${i}`, 'Hedef@Ornek.com');
  assert.equal(await girisEngelliMi(db, '10.60.0.1', 'hedef@ornek.com'), true);
  await db.sorgu(`UPDATE giris_denemeleri SET bitis = now() - interval '1 minute'`);
  assert.equal(await girisEngelliMi(db, '10.60.0.1', 'hedef@ornek.com'), false, 'süre dolunca açılır');
  await temizlikYap(db);
  const [{ n }] = await db.sorgu<{ n: number }>(`SELECT count(*)::int AS n FROM giris_denemeleri`);
  assert.equal(n, 0);
});

test('hata takibi: aynı hata tek satırda sayılır, adresten sorgu atılır', async () => {
  await hataKaydet(db, { kaynak: 'tarayici', mesaj: 'x is undefined', ayrinti: 'at f (a.js:1:2)', adres: '/oyna/kolay?eposta=a@b.com' });
  await hataKaydet(db, { kaynak: 'tarayici', mesaj: 'x is undefined', ayrinti: 'at f (a.js:1:2)', adres: '/oyna/kolay' });
  await hataKaydet(db, { kaynak: 'sunucu', mesaj: 'baska hata' });
  const l = await sonHatalar(db);
  const h = l.find((x) => x.mesaj === 'x is undefined')!;
  assert.equal(h.sayi, 2);
  assert.equal(h.adres, '/oyna/kolay');
  assert.equal(l.length, 2);
});
