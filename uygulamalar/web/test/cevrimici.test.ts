/** Çevrimiçi liste, görünürlük (18 yaş altı gizli), engelleme ve rastgele eşleşme */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil } from '../sunucu/kimlik.ts';
import type { Oyuncu } from '../sunucu/kimlik.ts';
import { cevrimiciListe, nabiz, gorunurlukAyarla, engelle, eslesmeBaslat, eslesmeDurumu, eslesmeIptal } from '../sunucu/cevrimici.ts';
import { davetGonder } from '../sunucu/mac.ts';
import { OyunHatasi } from '../sunucu/oyun.ts';

let db: Veritabani;
const uyeler: Record<string, Oyuncu> = {};
before(async () => {
  db = await veritabani();
  for (const [rumuz, yas] of [['ali_c', 30], ['ayse_c', 28], ['cocuk_c', 15], ['mehmet_c', 40]] as const) {
    uyeler[rumuz] = await kayitOl(db, { eposta: `${rumuz}@ornek.com`, sifre: 'gizli-sifre-123', ad: 'Ad', soyad: 'Soyad', rumuz,
      dogumYili: buYil() - yas, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false, veliOnay: yas < 18 });
    await nabiz(db, uyeler[rumuz]);
  }
});
after(async () => { await veritabaniSifirla(); });
const adlar = async (o: Oyuncu) => (await cevrimiciListe(db, o)).liste.map((x) => x.rumuz).sort();

test('liste: kendisi yok, 18 yaş altı varsayılan gizli, isterse görünür', async () => {
  assert.deepEqual(await adlar(uyeler.ali_c), ['ayse_c', 'mehmet_c']);
  assert.equal((await cevrimiciListe(db, uyeler.cocuk_c)).gorunur, false);
  await gorunurlukAyarla(db, uyeler.cocuk_c, true);
  assert.deepEqual(await adlar(uyeler.ali_c), ['ayse_c', 'cocuk_c', 'mehmet_c']);
  await gorunurlukAyarla(db, uyeler.cocuk_c, false);
  await db.sorgu(`UPDATE cevrimici SET son = now() - interval '5 minutes' WHERE kullanici_id = $1`, [uyeler.mehmet_c.id]);
  assert.deepEqual(await adlar(uyeler.ali_c), ['ayse_c'], '2 dakikadan eski nabız düşer');
  await nabiz(db, uyeler.mehmet_c);
});

test('engel: listede görünmez, davet gönderilemez', async () => {
  await engelle(db, uyeler.ayse_c, 'ali_c');
  assert.deepEqual(await adlar(uyeler.ali_c), ['mehmet_c']);
  assert.ok(!(await adlar(uyeler.ayse_c)).includes('ali_c'));
  await assert.rejects(davetGonder(db, uyeler.ali_c, 'ayse_c', 'kolay'), (e: unknown) => e instanceof OyunHatasi && e.durum === 403);
});

test('rastgele eşleşme: aynı seviyede bekleyen ile maç başlar; maçtakiler listede görünmez', async () => {
  assert.equal((await eslesmeBaslat(db, uyeler.ali_c, 'kolay')).durum, 'bekliyor');
  // Engelli oyuncu (ayse) ali ile eşleşmez
  assert.equal((await eslesmeBaslat(db, uyeler.ayse_c, 'kolay')).durum, 'bekliyor');
  await eslesmeIptal(db, uyeler.ayse_c);
  // Farklı seviye eşleşmez
  assert.equal((await eslesmeBaslat(db, uyeler.mehmet_c, 'zor')).durum, 'bekliyor');
  const m = await eslesmeBaslat(db, uyeler.mehmet_c, 'kolay');
  assert.equal(m.durum, 'eslesti');
  const a = await eslesmeDurumu(db, uyeler.ali_c);
  assert.deepEqual(a, m, 'bekleyen taraf aynı maçı görür');
  assert.equal((await eslesmeDurumu(db, uyeler.ali_c)).durum, 'yok', 'kuyruktan çıkar');
  const [mac] = await db.sorgu<{ durum: string; bulmaca_id: number }>(`SELECT durum, bulmaca_id FROM maclar WHERE id = $1`, [m.durum === 'eslesti' ? m.macId : 0]);
  assert.equal(mac.durum, 'basladi');
  const [{ n }] = await db.sorgu<{ n: number }>(`SELECT count(*)::int AS n FROM oyunlar WHERE bulmaca_id = $1`, [mac.bulmaca_id]);
  assert.equal(n, 2);
  assert.ok(!(await adlar(uyeler.cocuk_c)).includes('ali_c'), 'maçtaki oyuncu listede yok');
});
