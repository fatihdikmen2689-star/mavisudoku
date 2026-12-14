/** Çok oyunculu oda: kur, katıl (misafir dahil), dolunca başla, puana göre sıralama, sınırlar */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil, misafirOlustur } from '../sunucu/kimlik.ts';
import type { Oyuncu } from '../sunucu/kimlik.ts';
import { oyunVer, oyunBitir, cozumKaristir } from '../sunucu/oyun.ts';
import { odaKur, odaKatil, odaBaslat, odaDurumu, odaKapat, odaIlerleme } from '../sunucu/oda.ts';

let db: Veritabani;
const uye = (r: string) => kayitOl(db, { eposta: `${r}@ornek.com`, sifre: 'gizli-sifre-123', ad: 'Ad', soyad: 'Soyad', rumuz: r, dogumYili: buYil() - 30, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false, veliOnay: false }) as Promise<Oyuncu>;
before(async () => { db = await veritabani(); });
after(async () => { await veritabaniSifirla(); });

test('oda kurulur, misafir dahil katılınır, dolunca başlar; herkesin oyunu aynı bulmaca', async () => {
  const a = await uye('oda_a'), b = await uye('oda_b');
  const m = (await misafirOlustur(db, '10.0.0.9')).oyuncu;
  await assert.rejects(odaKur(db, a, 'kolay', 7), /2 ile 6/);
  const { kod } = await odaKur(db, a, 'kolay', 3);
  assert.match(kod, /^[A-Z2-9]{6}$/);
  await odaKatil(db, b, kod);
  let d = await odaDurumu(db, b, kod);
  assert.equal(d.durum, 'bekliyor'); assert.equal(d.oyuncular.length, 2); assert.ok(d.benimOdam && !d.kurucuyum);
  await assert.rejects(odaBaslat(db, b, kod), /kuran/);
  await odaKatil(db, m, kod); // 3. kişi: oda dolar, kendiliğinden başlar
  d = await odaDurumu(db, a, kod);
  assert.equal(d.durum, 'basladi'); assert.ok(d.bulmacaId); assert.ok(d.baslamayaKalanMs! > 0);
  const c = await uye('oda_c');
  await assert.rejects(odaKatil(db, c, kod), /başladı/);
  // Her oyuncunun bu bulmacada açık oyunu var
  const [{ n }] = await db.sorgu<{ n: number }>(`SELECT count(*)::int AS n FROM oyunlar WHERE bulmaca_id = $1 AND bitis IS NULL`, [d.bulmacaId]);
  assert.equal(n, 3);
});

test('kazanan puana göre: yüksek puan önde; bitirmeyenler sonda; herkes bitince oda biter', async () => {
  const a = await uye('pua'), b = await uye('pub');
  const { kod } = await odaKur(db, a, 'kolay', 2);
  await odaKatil(db, b, kod);
  const d = await odaDurumu(db, a, kod);
  const bitir = async (o: Oyuncu, hataSayisi: number) => {
    const v = await oyunVer(db, o, 'kolay', d.bulmacaId!);
    await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '20 minutes' WHERE id = $1`, [v.oyunId]);
    return oyunBitir(db, o, v.oyunId, { cevap: cozumKaristir(v.cozumK, v.oyunId), sure: 600, hata: hataSayisi, ipucu: 0 });
  };
  await odaIlerleme(db, b, kod, 10, 0, 5000);
  await bitir(a, 3); // önce bitirdi ama hatalı (eski formülde daha düşük puan)
  let s = await odaDurumu(db, a, kod);
  assert.equal(s.bitti, false);
  assert.equal(s.oyuncular[0].ad, 'pua'); // bitiren, bitirmeyenin önünde
  await bitir(b, 0);
  s = await odaDurumu(db, b, kod);
  assert.equal(s.bitti, true);
  assert.equal(s.oyuncular[0].ad, 'pub', 'hatasız olan daha yüksek puanla birinci');
  assert.ok(s.oyuncular[0].puan! > s.oyuncular[1].puan!);
  assert.deepEqual(s.oyuncular.map((x) => x.sira), [1, 2]);
});

test('kurucu odayı kapatır; oyuncu ayrılabilir', async () => {
  const a = await uye('kua'), b = await uye('kub');
  const { kod } = await odaKur(db, a, 'orta', 4);
  await odaKatil(db, b, kod);
  await odaKapat(db, b, kod);
  assert.equal((await odaDurumu(db, a, kod)).oyuncular.length, 1);
  await odaKapat(db, a, kod);
  assert.equal((await odaDurumu(db, a, kod)).durum, 'iptal');
  await assert.rejects(odaKatil(db, b, kod), /kapandı/);
});

test('oyun sırasında oyundan çıkan sona yazılır; kalanlar bitirince oda biter', async () => {
  const a = await uye('cka'), b = await uye('ckb'), c = await uye('ckc');
  const { kod } = await odaKur(db, a, 'kolay', 3);
  await odaKatil(db, b, kod); await odaKatil(db, c, kod);
  const d = await odaDurumu(db, a, kod);
  await odaIlerleme(db, a, kod, 20, 0, 9000);
  await odaKapat(db, a, kod); // kurucu oyun sırasında çıkar: oda kapanmaz
  let s = await odaDurumu(db, b, kod);
  assert.equal(s.durum, 'basladi'); assert.equal(s.oyuncular.length, 3);
  assert.equal(s.oyuncular.find((x) => x.ad === 'cka')!.ayrildi, true);
  assert.equal(s.oyuncular[2].ad, 'cka', 'çıkan, canlı puanı yüksek olsa da en sonda');
  const bitir = async (o: Oyuncu) => {
    const v = await oyunVer(db, o, 'kolay', d.bulmacaId!);
    await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '20 minutes' WHERE id = $1`, [v.oyunId]);
    return oyunBitir(db, o, v.oyunId, { cevap: cozumKaristir(v.cozumK, v.oyunId), sure: 600, hata: 0, ipucu: 0 });
  };
  await bitir(b);
  assert.equal((await odaDurumu(db, b, kod)).bitti, false);
  await bitir(c);
  s = await odaDurumu(db, c, kod);
  assert.equal(s.bitti, true, 'çıkan beklenmez');
  assert.deepEqual(s.oyuncular.map((x) => x.sira), [1, 2, 3]);
  await odaKapat(db, b, kod); // bitirdikten sonra çıkmak bir şey değiştirmez
  assert.equal((await odaDurumu(db, b, kod)).oyuncular.find((x) => x.ad === 'ckb')!.ayrildi, false);
});
