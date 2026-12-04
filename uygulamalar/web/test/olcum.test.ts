/** Çerezsiz ölçüm: yol sadeleştirme, bot dışlama, tekil ziyaretçi, özet */
process.env.MS_DB = 'bellek';
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import { olayKaydet, ozetGetir, yolSadelestir, yoneticiMi } from '../sunucu/olcum.ts';
after(async () => { await veritabaniSifirla(); });

test('yol sadeleştirme ve yönetici kontrolü', () => {
  assert.equal(yolSadelestir('/bulmaca/123?x=1'), '/bulmaca/[no]');
  assert.equal(yolSadelestir('/mac/45/'), '/mac/[no]');
  assert.equal(yolSadelestir(''), '/');
  process.env.YONETICILER = 'Fatih, ali';
  assert.ok(yoneticiMi('fatih')); assert.ok(!yoneticiMi('veli')); assert.ok(!yoneticiMi(undefined));
});

test('sayfa görüntüleme sayılır, aynı ziyaretçi bir kez, bot hiç sayılmaz', async () => {
  const db = await veritabani();
  const z = { ip: '1.2.3.4', ua: 'Mozilla/5.0 Chrome' };
  await olayKaydet(db, 'sayfa', '/bulmaca/5', z);
  await olayKaydet(db, 'sayfa', '/bulmaca/9', z);
  await olayKaydet(db, 'sayfa', '/', { ip: '5.6.7.8', ua: 'Mozilla/5.0 Safari' });
  await olayKaydet(db, 'sayfa', '/', { ip: '9.9.9.9', ua: 'Googlebot/2.1' });
  await olayKaydet(db, 'pdf');
  const { gunler, sayfalar } = await ozetGetir(db, 2);
  assert.equal(gunler[0].sayfa, 3); assert.equal(gunler[0].ziyaretci, 2); assert.equal(gunler[0].pdf, 1);
  assert.deepEqual(sayfalar.find((s) => s.yol === '/bulmaca/[no]')?.sayi, 2);
  const [{ n }] = await db.sorgu<{ n: number }>(`SELECT count(*)::int AS n FROM gunluk_ziyaretci WHERE iz LIKE '%1.2.3.4%'`);
  assert.equal(n, 0, 'ham IP saklanmaz');
});
