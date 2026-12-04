/** Arkadaş listesi: ekle, kaldır, engel, çevrimiçi görünürlüğü */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil } from '../sunucu/kimlik.ts';
import type { Oyuncu } from '../sunucu/kimlik.ts';
import { arkadasEkle, arkadasKaldir, arkadasListesi } from '../sunucu/arkadas.ts';
import { nabiz, engelle } from '../sunucu/cevrimici.ts';

let db: Veritabani;
const u: Record<string, Oyuncu> = {};
before(async () => {
  db = await veritabani();
  for (const [r, yas] of [['ali_a', 30], ['ayse_a', 30], ['cocuk_a', 15], ['can_a', 30]] as const) {
    u[r] = await kayitOl(db, { eposta: `${r}@ornek.com`, sifre: 'gizli-sifre-123', ad: 'Ad', soyad: 'Soyad', rumuz: r,
      dogumYili: buYil() - yas, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false, veliOnay: yas < 18 });
  }
});
after(async () => { await veritabaniSifirla(); });

test('ekle, çevrimiçi durumu (18 yaş altı gizli), kaldır', async () => {
  await arkadasEkle(db, u.ali_a, '@Ayse_A');
  await arkadasEkle(db, u.ali_a, 'cocuk_a');
  await arkadasEkle(db, u.ali_a, 'ayse_a'); // ikinci kez: sorun yok
  await nabiz(db, u.ayse_a); await nabiz(db, u.cocuk_a);
  const l = await arkadasListesi(db, u.ali_a);
  assert.deepEqual(l.map((a) => [a.rumuz, a.cevrimici]), [['ayse_a', true], ['cocuk_a', false]]);
  await arkadasKaldir(db, u.ali_a, 'cocuk_a');
  assert.deepEqual((await arkadasListesi(db, u.ali_a)).map((a) => a.rumuz), ['ayse_a']);
  await assert.rejects(arkadasEkle(db, u.ali_a, 'ali_a'));
  await assert.rejects(arkadasEkle(db, u.ali_a, 'yok_boyle'));
});

test('engel: listeden düşer, eklenemez', async () => {
  await arkadasEkle(db, u.can_a, 'ayse_a');
  await engelle(db, u.ayse_a, 'can_a');
  assert.deepEqual(await arkadasListesi(db, u.can_a), []);
  await assert.rejects(arkadasEkle(db, u.can_a, 'ayse_a'));
});
