/** Web Push: anahtar üretimi/saklanması, adres kısıtı, abonelik ve bildirim metni */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createPublicKey, verify } from 'node:crypto';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil } from '../sunucu/kimlik.ts';
import type { Oyuncu } from '../sunucu/kimlik.ts';
import { vapidAnahtari, ucNoktaGecerli, abone, sonBildirim, bildirimGonder } from '../sunucu/bildirim.ts';
import { davetGonder } from '../sunucu/mac.ts';

let db: Veritabani;
const u: Record<string, Oyuncu> = {};
before(async () => {
  db = await veritabani();
  for (const r of ['ali_b', 'ayse_b']) u[r] = await kayitOl(db, { eposta: `${r}@ornek.com`, sifre: 'gizli-sifre-123', ad: 'Ad', soyad: 'Soyad', rumuz: r,
    dogumYili: buYil() - 30, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false, veliOnay: false });
});
after(async () => { await veritabaniSifirla(); });

test('VAPID anahtarı: 65 baytlık genel anahtar, imza doğrulanır, veritabanında saklanır', async () => {
  const a = await vapidAnahtari(db);
  const ham = Buffer.from(a.acik, 'base64url');
  assert.equal(ham.length, 65); assert.equal(ham[0], 4);
  const acik = createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: ham.subarray(1, 33).toString('base64url'), y: ham.subarray(33).toString('base64url') }, format: 'jwk' });
  const { sign } = await import('node:crypto');
  const imza = sign('sha256', Buffer.from('deneme'), { key: a.ozel, dsaEncoding: 'ieee-p1363' });
  assert.ok(verify('sha256', Buffer.from('deneme'), { key: acik, dsaEncoding: 'ieee-p1363' }, imza));
  const [k] = await db.sorgu<{ n: number }>(`SELECT count(*)::int AS n FROM ayarlar WHERE anahtar = 'vapid'`);
  assert.equal(k.n, 1);
});

test('yalnızca bilinen bildirim servisleri kabul edilir', async () => {
  assert.ok(ucNoktaGecerli('https://fcm.googleapis.com/fcm/send/abc'));
  assert.ok(ucNoktaGecerli('https://updates.push.services.mozilla.com/wpush/v2/x'));
  assert.ok(ucNoktaGecerli('https://web.push.apple.com/QG'));
  assert.ok(!ucNoktaGecerli('http://fcm.googleapis.com/x'));
  assert.ok(!ucNoktaGecerli('https://169.254.169.254/latest'));
  assert.ok(!ucNoktaGecerli('https://fcm.googleapis.com.kotu.com/x'));
  await assert.rejects(abone(db, u.ali_b, 'https://ornek.com/x'));
});

test('davet gelince bildirim metni hazır; abonesi olmayana gönderim 0', async () => {
  await abone(db, u.ayse_b, 'https://fcm.googleapis.com/fcm/send/deneme-ucnokta');
  assert.equal(await sonBildirim(db, u.ayse_b), null);
  await davetGonder(db, u.ali_b, 'ayse_b', 'kolay'); // gönderim ağda başarısız olabilir; davet yine oluşur
  const b = await sonBildirim(db, u.ayse_b);
  assert.match(b!.baslik, /ali_b seni maça davet etti/);
  assert.equal(await bildirimGonder(db, (u.ali_b as Oyuncu & { id: number }).id), 0);
});
