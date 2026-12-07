/** Google ile giriş: kimlik denetimi, yeni kişinin son adımı, e-postayla hesap bağlama, şifresiz hesap */
process.env.MS_DB = 'bellek';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { veritabani, veritabaniSifirla } from '../sunucu/db.ts';
import type { Veritabani } from '../sunucu/db.ts';
import { kayitOl, buYil, girisYap, rumuzSorunu } from '../sunucu/kimlik.ts';
import { kimlikOku, googleIleGiris, googleKayitTamamla, bekleyenBul, rumuzOner, GOOGLE_HATALARI } from '../sunucu/google.ts';
import { profil, sifreDegistir, hesapSil } from '../sunucu/hesap.ts';

const ISTEMCI = 'istemci-123.apps.googleusercontent.com';
const jeton = (v: Record<string, unknown>) =>
  ['e30', Buffer.from(JSON.stringify(v)).toString('base64url'), 'imza'].join('.');
const gecerli = (ek: Record<string, unknown> = {}) => jeton({
  iss: 'https://accounts.google.com', aud: ISTEMCI, exp: Math.floor(Date.now() / 1000) + 600,
  sub: '1001', email: 'Ayse.Yilmaz@gmail.com', email_verified: true, given_name: 'Ayşe', family_name: 'Yılmaz', ...ek,
});
const sonAdim = { ad: 'Ayşe', soyad: 'Yılmaz', rumuz: 'ayse.y42', dogumYili: buYil() - 25, gorunen: 'rumuz' as const, yasGoster: false, kvkk: true, pazarlama: false, veliOnay: false };

let db: Veritabani;
before(async () => { db = await veritabani(); });
after(async () => { await veritabaniSifirla(); });

test('kimlik bilgisi: kime/kimden/süre/doğrulanmış e-posta denetlenir', () => {
  const k = kimlikOku(gecerli(), ISTEMCI);
  assert.deepEqual(k, { sub: '1001', eposta: 'ayse.yilmaz@gmail.com', ad: 'Ayşe', soyad: 'Yılmaz' });
  assert.throws(() => kimlikOku(gecerli({ aud: 'baska' }), ISTEMCI), /bu site için değil/);
  assert.throws(() => kimlikOku(gecerli({ iss: 'https://kotu.com' }), ISTEMCI), /geçersiz/);
  assert.throws(() => kimlikOku(gecerli({ exp: 1 }), ISTEMCI), new RegExp(GOOGLE_HATALARI.sure.slice(0, 20)));
  assert.throws(() => kimlikOku(gecerli({ email_verified: false }), ISTEMCI), /doğrulanmamış/);
  // Kurallara uymayan ad boş gelir (son adımda kişi yazar)
  assert.equal(kimlikOku(gecerli({ given_name: '<b>x</b>' }), ISTEMCI).ad, '');
});

test('rumuz önerisi: Türkçe harfler sadeleşir, kurallara uyar ve boştadır', async () => {
  const r = await rumuzOner(db, 'Şükrü Çağlar', 'Öztürk', 's@x.com');
  assert.match(r, /^sukru\.o\d+$/);
  assert.equal(rumuzSorunu(r), null);
  assert.match(await rumuzOner(db, '', '', 'ab@x.com'), /^sudokucu\d+$/);
});

test('yeni kişi: önce bekletilir, son adımda hesap açılır; ikinci girişte doğrudan girer', async () => {
  const k = kimlikOku(gecerli(), ISTEMCI);
  const s1 = await googleIleGiris(db, k);
  assert.equal(s1.tip, 'yeni');
  const j = (s1 as { jeton: string }).jeton;
  assert.equal((await bekleyenBul(db, j))?.eposta, 'ayse.yilmaz@gmail.com');
  // Yaş ve onaylar yine zorunlu
  await assert.rejects(googleKayitTamamla(db, j, { ...sonAdim, kvkk: false }), /kabul etmeli/);
  await assert.rejects(googleKayitTamamla(db, j, { ...sonAdim, dogumYili: buYil() - 10 }), /13 yaşında/);
  const uye = await googleKayitTamamla(db, j, sonAdim);
  assert.equal(uye.tip, 'uye');
  assert.equal(await bekleyenBul(db, j), null);
  await assert.rejects(googleKayitTamamla(db, j, sonAdim), /süresi doldu/);
  const s2 = await googleIleGiris(db, k);
  assert.equal(s2.tip, 'uye');
  assert.equal(s2.tip === 'uye' && s2.oyuncu.id, uye.id);
  // Şifresi yok: şifreyle girilemez; şifre belirleyebilir, sonra girebilir
  assert.equal(await girisYap(db, 'ayse.y42', ''), null);
  assert.equal(await girisYap(db, 'ayse.y42', '!google'), null);
  let p = await profil(db, uye);
  assert.equal(p.sifreVar, false); assert.equal(p.google, true);
  await sifreDegistir(db, uye, '', 'yeni-sifre-123', undefined);
  assert.ok(await girisYap(db, 'ayse.y42', 'yeni-sifre-123'));
  p = await profil(db, uye);
  assert.equal(p.sifreVar, true);
});

test('aynı e-postayla şifreli hesap varsa Google ona bağlanır, yeni hesap açılmaz', async () => {
  const eski = await kayitOl(db, { eposta: 'mehmet@ornek.com', sifre: 'gizli-sifre-123', ad: 'Mehmet', soyad: 'Kaya', rumuz: 'mehmet_k', dogumYili: buYil() - 40, gorunen: 'rumuz', yasGoster: false, kvkk: true, pazarlama: false, veliOnay: false });
  const k = kimlikOku(gecerli({ sub: '2002', email: 'MEHMET@ornek.com' }), ISTEMCI);
  const s = await googleIleGiris(db, k);
  assert.equal(s.tip === 'uye' && s.oyuncu.id, eski.id);
  // Şifre de çalışmaya devam eder
  assert.ok(await girisYap(db, 'mehmet_k', 'gizli-sifre-123'));
  // Başka bir Google hesabı aynı e-postayı sahiplenemez
  await assert.rejects(googleIleGiris(db, kimlikOku(gecerli({ sub: '3003', email: 'mehmet@ornek.com' }), ISTEMCI)), /başka bir Google/);
});

test('şifresiz Google hesabı şifre sorulmadan silinebilir (SİL onayıyla)', async () => {
  const s = await googleIleGiris(db, kimlikOku(gecerli({ sub: '4004', email: 'zeynep@gmail.com', given_name: 'Zeynep', family_name: 'Ak' }), ISTEMCI));
  const uye = await googleKayitTamamla(db, (s as { jeton: string }).jeton, { ...sonAdim, ad: 'Zeynep', soyad: 'Ak', rumuz: 'zeynep.a7' });
  await assert.rejects(hesapSil(db, uye, '', 'evet'), /SİL/);
  await hesapSil(db, uye, '', 'sil');
  const r = await db.sorgu(`SELECT 1 FROM kullanicilar WHERE id = $1`, [uye.id]);
  assert.equal(r.length, 0);
});

test('tek dokunuş: Google imzası ve nonce doğrulanır', async () => {
  const { generateKeyPairSync, sign } = await import('node:crypto');
  const { tekDokunusDogrula } = await import('../sunucu/google.ts');
  process.env.GOOGLE_CLIENT_ID = ISTEMCI;
  const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const jwk = publicKey.export({ format: 'jwk' });
  const anahtarBul = async (kid: string) => (kid === 'k1' ? jwk : null);
  const imzala = (govde: Record<string, unknown>, kid = 'k1', anahtar = privateKey) => {
    const ust = Buffer.from(JSON.stringify({ alg: 'RS256', kid })).toString('base64url');
    const g = Buffer.from(JSON.stringify(govde)).toString('base64url');
    return `${ust}.${g}.${sign('RSA-SHA256', Buffer.from(`${ust}.${g}`), anahtar).toString('base64url')}`;
  };
  const govde = { iss: 'https://accounts.google.com', aud: ISTEMCI, exp: Math.floor(Date.now() / 1000) + 600, sub: '9009', email: 'tek@gmail.com', email_verified: true, given_name: 'Tek', family_name: 'Dokunus', nonce: 'n-123' };
  const k = await tekDokunusDogrula(imzala(govde), 'n-123', Date.now(), anahtarBul);
  assert.equal(k.sub, '9009');
  await assert.rejects(tekDokunusDogrula(imzala(govde), 'baska-nonce', Date.now(), anahtarBul), /süresi doldu/);
  await assert.rejects(tekDokunusDogrula(imzala(govde), '', Date.now(), anahtarBul), /süresi doldu/);
  const baska = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
  await assert.rejects(tekDokunusDogrula(imzala(govde, 'k1', baska), 'n-123', Date.now(), anahtarBul), /tamamlanamadı/);
  await assert.rejects(tekDokunusDogrula(imzala(govde, 'yok'), 'n-123', Date.now(), anahtarBul), /tamamlanamadı/);
  // İmza doğru ama başka siteye verilmiş jeton
  await assert.rejects(tekDokunusDogrula(imzala({ ...govde, aud: 'baska-site' }), 'n-123', Date.now(), anahtarBul), /bu site için değil/);
});
