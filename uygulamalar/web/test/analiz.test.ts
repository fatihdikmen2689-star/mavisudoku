/** Yönetim paneli analizleri: kaynak/cihaz sınıflandırması ve sorguların gerçek veriyle çalışması */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil, misafirOlustur } from '../sunucu/kimlik.ts';
import { oyunVer, oyunBitir, cozumKaristir } from '../sunucu/oyun.ts';
import { kaynakBelirle, cihazOzeti, girisKaydet, olayKaydet } from '../sunucu/olcum.ts';
import { trafik, huni, seviyeAnalizi, baglilik, anlik, haftalik } from '../sunucu/analiz.ts';

let db: Veritabani;
before(async () => { db = await veritabani(); });
after(async () => { await veritabaniSifirla(); });

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; SM-A54) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36';
const TABLET = 'Mozilla/5.0 (Linux; Android 13; SM-X200) AppleWebKit/537.36 Chrome/120 Safari/537.36';
const WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36';

test('kaynak: etiket önce gelir, sonra yönlendiren site', () => {
  assert.equal(kaynakBelirle('https://www.google.com.tr/', ''), 'google');
  assert.equal(kaynakBelirle('https://l.instagram.com/?u=x', ''), 'instagram');
  assert.equal(kaynakBelirle('https://www.bing.com/search?q=sudoku', ''), 'bing');
  assert.equal(kaynakBelirle('', ''), 'dogrudan');
  assert.equal(kaynakBelirle('https://mavisudoku.com/oyna/kolay', ''), 'dogrudan');
  assert.equal(kaynakBelirle('https://www.google.com/', 'WhatsApp'), 'whatsapp');
  assert.equal(kaynakBelirle('https://forum.donanimhaber.com/x', ''), 'donanimhaber');
  assert.equal(kaynakBelirle('https://chatgpt.com/', ''), 'yapay-zeka');
  assert.equal(kaynakBelirle('https://www.ornekblog.com/yazi', ''), 'site:ornekblog.com');
  assert.equal(kaynakBelirle('çöp', '<script>'), 'script');
});

test('cihaz özeti', () => {
  assert.equal(cihazOzeti(IPHONE), 'telefon ios');
  assert.equal(cihazOzeti(ANDROID), 'telefon android');
  assert.equal(cihazOzeti(TABLET), 'tablet android');
  assert.equal(cihazOzeti(WIN), 'masaüstü windows');
});

test('analiz sorguları gerçek veriyle', async () => {
  await girisKaydet(db, '/sudoku-cozucu', 'google', ANDROID);
  await girisKaydet(db, '/sudoku-cozucu', 'google', IPHONE);
  await girisKaydet(db, '/', 'instagram', IPHONE);
  await girisKaydet(db, '/', 'google', 'Googlebot/2.1'); // bot sayılmaz
  await olayKaydet(db, 'sayfa', '/', { ip: '1.2.3.4', ua: IPHONE });

  const u = await kayitOl(db, { eposta: `analiz${Date.now()}@ornek.com`, sifre: 'gizli-sifre-123', ad: 'Ada', soyad: 'Su', rumuz: `an${Date.now() % 1e8}`,
    dogumYili: buYil() - 30, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false });
  const v = await oyunVer(db, u, 'kolay');
  await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '20 minutes' WHERE id = $1`, [v.oyunId]);
  await oyunBitir(db, u, v.oyunId, { cevap: cozumKaristir(v.cozumK, v.oyunId), sure: 300, hata: 2, ipucu: 1 });
  const { oyuncu: m } = await misafirOlustur(db, '10.1.1.1');
  const v2 = await oyunVer(db, m, 'zor');
  await db.sorgu(`UPDATE oyunlar SET baslangic = now() - interval '2 days' WHERE id = $1`, [v2.oyunId]);

  const t = await trafik(db, 30);
  assert.equal(t.ziyaret, 3);
  assert.deepEqual(t.kaynaklar.find((k) => k.ad === 'google'), { ad: 'google', sayi: 2 });
  assert.equal(t.girisler.find((g) => g.ad === '/sudoku-cozucu')?.sayi, 2);
  assert.ok(t.kaynakGiris.some((k) => k.kaynak === 'instagram' && k.sayfa === '/' && k.sayi === 1));
  assert.equal(t.cihazlar.find((c) => c.ad === 'telefon ios')?.sayi, 2);
  assert.equal(t.gunler.length, 30);
  const hf = haftalik(t.gunler);
  assert.ok(hf.bu.ziyaretci >= 1);

  const h = await huni(db, 30);
  assert.equal(h.oyunAcan, 2); assert.equal(h.bitiren, 1); assert.ok(h.yeniUye >= 1);

  const sv = await seviyeAnalizi(db, 30);
  const kolay = sv.find((s) => s.seviye === 'kolay')!;
  assert.equal(kolay.basla, 1); assert.equal(kolay.bitir, 1); assert.equal(kolay.medyanSure, 300); assert.equal(kolay.ortHata, 2); assert.equal(kolay.ortIpucu, 1);
  const zor = sv.find((s) => s.seviye === 'zor')!;
  assert.equal(zor.terk, 1); assert.equal(zor.bitir, 0);

  const b = await baglilik(db);
  assert.ok(b.aylik >= 2 && b.haftalik >= 2); assert.ok(b.gunlukUye >= 1);
  const a = await anlik(db);
  assert.equal(typeof a.cevrimiciUye, 'number'); assert.equal(typeof a.aktifOda, 'number');
});
