/** Mücadele: rakip skorları, sıralama (günlük rakip sınırı, şüpheli çözüm sayılmaz) ve aylık şampiyon */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil } from '../sunucu/kimlik.ts';
import type { Oyuncu } from '../sunucu/kimlik.ts';
import { rakiplerim, mucadeleSiralama, aylikSampiyon, sampiyonluklar } from '../sunucu/mucadele.ts';

let db: Veritabani;
const u: Record<string, Oyuncu & { id: number }> = {};
let bulmacalar: number[] = [];
before(async () => {
  db = await veritabani();
  for (const r of ['ali_m', 'ayse_m', 'can_m']) {
    u[r] = await kayitOl(db, { eposta: `${r}@ornek.com`, sifre: 'gizli-sifre-123', ad: 'Ad', soyad: 'Soyad', rumuz: r,
      dogumYili: buYil() - 30, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false, veliOnay: false }) as Oyuncu & { id: number };
  }
  bulmacalar = (await db.sorgu<{ id: number }>(`SELECT id FROM bulmacalar ORDER BY id LIMIT 40`)).map((x) => x.id);
});
after(async () => { await veritabaniSifirla(); });

/** Maç ekler: kazanan önce bitirir; zaman "gün önce" olarak verilir */
async function mac(eden: string, edilen: string, kazanan: string, gunOnce: number, gecerli = true) {
  const b = bulmacalar.shift()!;
  const zaman = `now() - make_interval(days => ${gunOnce})`;
  await db.sorgu(`INSERT INTO maclar (davet_eden, davet_edilen, seviye, durum, bulmaca_id, baslangic, yanit) VALUES ($1, $2, 'kolay', 'basladi', $3, ${zaman}, ${zaman})`,
    [u[eden].id, u[edilen].id, b]);
  const kaybeden = kazanan === eden ? edilen : eden;
  await db.sorgu(`INSERT INTO oyunlar (bulmaca_id, kullanici_id, baslangic, bitis, sure, siralamada) VALUES ($1, $2, ${zaman}, ${zaman} + interval '3 minutes', 180, $3)`, [b, u[kazanan].id, gecerli]);
  await db.sorgu(`INSERT INTO oyunlar (bulmaca_id, kullanici_id, baslangic, bitis, sure, siralamada) VALUES ($1, $2, ${zaman}, ${zaman} + interval '4 minutes', 240, TRUE)`, [b, u[kaybeden].id]);
}

test('rakip skorları ve günlük rakip sınırı', async () => {
  for (let i = 0; i < 5; i++) await mac('ali_m', 'ayse_m', 'ali_m', 0); // bugün 5 galibiyet, 3'ü sayılır
  await mac('ayse_m', 'ali_m', 'ayse_m', 0);
  await mac('can_m', 'ayse_m', 'can_m', 0, false); // şüpheli çözüm: sıralamaya girmez
  const r = await rakiplerim(db, u.ali_m);
  assert.deepEqual(r.map((x) => [x.rumuz, x.ben, x.o]), [['ayse_m', 5, 1]]);
  const s = await mucadeleSiralama(db, 'ay', u.ali_m);
  assert.deepEqual(s.map((x) => [x.rumuz, x.galibiyet, x.ben]), [['ali_m', 3, true], ['ayse_m', 1, false]]);
  assert.deepEqual((await rakiplerim(db, u.can_m)).map((x) => [x.rumuz, x.ben, x.o]), [['ayse_m', 1, 0]], 'rakip skorunda şüpheli de görünür');
});

test('aylık şampiyon: geçen ay varsa o, profilde rozet', async () => {
  const bu = await aylikSampiyon(db);
  assert.equal(bu?.rumuz, 'ali_m'); assert.equal(bu?.gecenAy, false);
  // geçen ayın ortası: bu ayın gününden 10 gün geri
  const [{ g }] = await db.sorgu<{ g: number }>(`SELECT extract(day FROM now() AT TIME ZONE 'Europe/Istanbul')::int + 10 AS g`);
  await mac('can_m', 'ayse_m', 'can_m', g); await mac('can_m', 'ali_m', 'can_m', g + 1);
  {
    const s = await aylikSampiyon(db);
    assert.equal(s?.rumuz, 'can_m');
    assert.equal((await sampiyonluklar(db, u.can_m.id)).length, 1);
    assert.equal((await sampiyonluklar(db, u.ali_m.id)).length, 0, 'bitmemiş ay sayılmaz');
  }
  const tum = await mucadeleSiralama(db, 'tum');
  assert.equal(tum[0].rumuz, 'ali_m');
});
