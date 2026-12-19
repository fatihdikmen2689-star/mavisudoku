/**
 * E-posta ve şifreyle hesap: kayıt, giriş, şifre sıfırlama.
 * Şifre scrypt ile tuzlanarak özetlenir; şifrenin kendisi saklanmaz. Sıfırlama bağlantısı 1 saat geçerli, tek kullanımlık.
 * Kayıt sırasında bu cihazdaki oyuncu (varsa) hesaba dönüştürülür, puanları korunur.
 */
import { randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { veritabani } from './db.ts';
import { mevcutOyuncu, oyuncuAc, oturumAc, ozet } from './oyuncu.ts';
import { postaGonder } from './posta.ts';
import { acikDilMi } from '../lib/dil/ayar.ts';
import { yerelAdres } from '../lib/dil/yollar.ts';
import { sozluk } from '../lib/dil/sozluk/index.ts';
import { cevirici } from '../lib/dil/cevir.ts';

const scrypt = promisify(scryptCb) as (s: string, t: Buffer, n: number) => Promise<Buffer>;
const EPOSTA = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
export const epostaDuzelt = (e: string) => String(e ?? '').trim().toLocaleLowerCase('tr').replace(/ı/g, 'i');

export async function sifreOzetle(sifre: string): Promise<string> {
  const tuz = randomBytes(16);
  const h = await scrypt(sifre, tuz, 64);
  return `s1$${tuz.toString('base64')}$${h.toString('base64')}`;
}
export async function sifreDogru(sifre: string, kayit: string | null): Promise<boolean> {
  if (!kayit) return false;
  const [, tuz, h] = kayit.split('$');
  if (!tuz || !h) return false;
  const a = Buffer.from(h, 'base64'), b = await scrypt(sifre, Buffer.from(tuz, 'base64'), 64);
  return a.length === b.length && timingSafeEqual(a, b);
}
function sifreSorunu(s: string): string | null {
  if (typeof s !== 'string' || s.length < 8) return 'Şifre en az 8 karakter olmalı.';
  if (s.length > 200) return 'Şifre çok uzun.';
  return null;
}

/** Basit hız sınırı: anahtar başına 15 dakikada en fazla n deneme */
const denemeler = new Map<string, { n: number; ilk: number }>();
function sinirda(anahtar: string, n: number): boolean {
  const d = denemeler.get(anahtar), simdi = Date.now();
  if (!d || simdi - d.ilk > 15 * 60_000) { denemeler.set(anahtar, { n: 1, ilk: simdi }); return false; }
  d.n++;
  return d.n > n;
}

export async function kaydol(epostaHam: string, sifre: string, ip: string): Promise<{ hata?: string }> {
  if (sinirda('k:' + ip, 10)) return { hata: 'Çok fazla deneme. Biraz sonra tekrar dene.' };
  const eposta = epostaDuzelt(epostaHam);
  if (!EPOSTA.test(eposta)) return { hata: 'Geçerli bir e-posta adresi yaz.' };
  const sorun = sifreSorunu(sifre);
  if (sorun) return { hata: sorun };
  const vt = await veritabani();
  const [var_] = await vt.sorgu('SELECT 1 FROM y_oyuncu WHERE eposta = $1', [eposta]);
  if (var_) return { hata: 'Bu e-postayla bir hesap var. Giriş yap ya da şifreni sıfırla.' };
  let o = await mevcutOyuncu();
  if (o?.eposta) o = null; // bu cihazdaki oyuncunun zaten e-postası varsa yeni hesap aç
  if (!o) o = await oyuncuAc();
  await vt.sorgu('UPDATE y_oyuncu SET eposta = $2, sifre_ozet = $3 WHERE id = $1', [o.id, eposta, await sifreOzetle(sifre)]);
  await oturumAc(o.id);
  return {};
}

export async function girisYap(epostaHam: string, sifre: string, ip: string): Promise<{ hata?: string }> {
  const eposta = epostaDuzelt(epostaHam);
  if (sinirda('g:' + ip, 20) || sinirda('ge:' + eposta, 8)) return { hata: 'Çok fazla deneme. 15 dakika sonra tekrar dene.' };
  const vt = await veritabani();
  const [o] = await vt.sorgu<{ id: string; sifre_ozet: string | null }>('SELECT id, sifre_ozet FROM y_oyuncu WHERE eposta = $1', [eposta]);
  if (!o || !(await sifreDogru(String(sifre ?? ''), o.sifre_ozet))) return { hata: 'E-posta ya da şifre yanlış.' };
  await oturumAc(o.id);
  return {};
}

/** Her durumda aynı yanıt döner (hangi e-postaların kayıtlı olduğu anlaşılmasın) */
export async function sifirlamaIste(epostaHam: string, kok: string, ip: string, dilHam?: string): Promise<void> {
  const eposta = epostaDuzelt(epostaHam);
  if (!EPOSTA.test(eposta) || sinirda('s:' + ip, 5) || sinirda('se:' + eposta, 3)) return;
  const vt = await veritabani();
  const [o] = await vt.sorgu<{ id: string; rumuz: string }>('SELECT id, rumuz FROM y_oyuncu WHERE eposta = $1', [eposta]);
  if (!o) return;
  const jeton = randomBytes(32).toString('base64url');
  await vt.sorgu('DELETE FROM y_sifirlama WHERE oyuncu_id = $1 OR son < now()', [o.id]);
  await vt.sorgu("INSERT INTO y_sifirlama (ozet, oyuncu_id, son) VALUES ($1, $2, now() + interval '1 hour')", [ozet(jeton), o.id]);
  // E-posta, isteğin yapıldığı dilde gider; bağlantı da o dilin sayfasını açar
  const dil = acikDilMi(dilHam) ? dilHam : 'tr';
  const ç = cevirici(sozluk(dil));
  const baglanti = `${kok}${yerelAdres(dil, '/sifre-yenile')}?t=${jeton}`;
  void postaGonder(eposta, ç('MaviSudoku şifre sıfırlama'),
    `${ç('Merhaba {0},', o.rumuz)}\n\n${ç('MaviSudoku şifreni sıfırlamak için aşağıdaki bağlantıya tıkla. Bağlantı 1 saat geçerlidir.')}\n\n${baglanti}\n\n${ç('Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin; şifren değişmez.')}\n\nMaviSudoku`);
}

export async function sifreYenile(jeton: string, sifre: string): Promise<{ hata?: string }> {
  const sorun = sifreSorunu(sifre);
  if (sorun) return { hata: sorun };
  const vt = await veritabani();
  const [r] = await vt.sorgu<{ oyuncu_id: string }>('SELECT oyuncu_id FROM y_sifirlama WHERE ozet = $1 AND son > now()', [ozet(String(jeton ?? ''))]);
  if (!r) return { hata: 'Bağlantının süresi dolmuş ya da daha önce kullanılmış. Yeni bir bağlantı iste.' };
  await vt.sorgu('UPDATE y_oyuncu SET sifre_ozet = $2 WHERE id = $1', [r.oyuncu_id, await sifreOzetle(sifre)]);
  await vt.sorgu('DELETE FROM y_sifirlama WHERE oyuncu_id = $1', [r.oyuncu_id]);
  await oturumAc(r.oyuncu_id, true);
  return {};
}
