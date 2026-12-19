#!/usr/bin/env node
/**
 * Site haritasındaki lastmod ve makalelerdeki tarihler için kaynak dosyaların git tarihlerini toplar.
 * Çıktı: lib/icerik/sayfa-tarihleri.ts (elle düzenlenmez, bu betik yeniden yazar).
 *
 * Çalıştırma (uygulamalar/site içinde):  npm run tarihler
 * prebuild ile her derlemeden önce kendiliğinden çalışır. Git yoksa ya da geçmiş sığsa dosyaya dokunmaz.
 * Mesajında [tarih-atla] geçen commit'ler (ör. yalnız yapılandırılmış veri değişikliği) tarih sayılmaz.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const git = (...a) => execFileSync('git', a, { cwd: kok, encoding: 'utf8', env: { ...process.env, TZ: 'UTC' }, maxBuffer: 64 << 20 }).trim();

const cikis = join(kok, 'lib/icerik/sayfa-tarihleri.ts');
/** Git yoksa ya da geçmiş eksikse (ör. Railway derlemesi) dosyadaki son tarihler olduğu gibi kalır */
function birak(neden) {
  console.warn(`sayfa-tarihleri: ${neden}; mevcut lib/icerik/sayfa-tarihleri.ts kullanılıyor.`);
  process.exit(0);
}
let sig;
try { sig = git('rev-parse', '--is-shallow-repository'); } catch { birak('git ya da .git yok'); }
if (sig !== 'false') birak('git geçmişi sığ (shallow), tarihler yanlış çıkar');

/** İzlenen kaynaklar: Türkçe sayfa klasörleri, içerik dosyaları, yabancı dil sayfa bileşenleri */
const kaynaklar = [
  ...readdirSync(join(kok, 'app/(tr)')).filter((x) => !x.startsWith('.')).map((x) => `app/(tr)/${x}`),
  ...readdirSync(join(kok, 'lib/icerik')).filter((x) => x.endsWith('.ts') && x !== 'sayfa-tarihleri.ts').map((x) => `lib/icerik/${x}`),
  ...readdirSync(join(kok, 'lib/dil/icerik')).filter((x) => x.endsWith('.ts')).map((x) => `lib/dil/icerik/${x}`),
  ...readdirSync(join(kok, 'app/(dunya)/_sayfalar')).filter((x) => x.endsWith('.tsx')).map((x) => `app/(dunya)/_sayfalar/${x}`),
  'bilesenler/SinifSayfasi.tsx',
  'bilesenler/YasalSayfa.tsx',
];

/**
 * Bir dosyanın içerik değişikliği tarihleri. Yeniden adlandırma/taşıma izlenir (--follow);
 * yalnız taşıma olan commit'ler (benzerlik %90 ve üstü, ör. klasör değişince import yolu düzeltmesi) sayılmaz.
 */
function dosyaTarihleri(dosya) {
  const cikti = git('log', '--follow', '-M', '--invert-grep', '--grep=\\[tarih-atla\\]', '--date=format-local:%Y-%m-%dT%H:%M:%SZ', '--format=@@%cd', '--name-status', '--', dosya);
  const tarihler = [];
  for (const parca of cikti.split('@@').filter(Boolean)) {
    const [tarih, ...durum] = parca.trim().split('\n').filter(Boolean);
    const r = durum.map((d) => /^R(\d+)/.exec(d)).find(Boolean);
    if (r && Number(r[1]) >= 90) continue;
    tarihler.push(tarih);
  }
  return tarihler;
}

const tablo = {};
for (const k of kaynaklar) {
  const dosyalar = git('ls-files', '--', k).split('\n').filter(Boolean).map((d) => d.replace(/^uygulamalar\/site\//, ''));
  const tarihler = dosyalar.flatMap((d) => dosyaTarihleri(d)).sort();
  if (!tarihler.length) continue;
  tablo[k] = [tarihler[0], tarihler[tarihler.length - 1]]; // [ilk, son]
}

// Bu çalıştırmada bulunamayan kaynaklar için dosyadaki eski tarihler korunur
if (existsSync(cikis)) {
  const eski = readFileSync(cikis, 'utf8').match(/= (\{[\s\S]*\});/);
  if (eski) for (const [k, v] of Object.entries(JSON.parse(eski[1]))) if (!tablo[k]) tablo[k] = v;
}
if (!Object.keys(tablo).length) birak('hiç tarih bulunamadı');

const metin = `/**
 * OTOMATİK ÜRETİLİR: betikler/sayfa-tarihleri.mjs (npm run tarihler). Elle düzenlemeyin.
 * Kaynak dosya → [ilk içerik commit'i, son içerik commit'i] (ISO 8601, UTC). Site haritası lastmod'u ve makale tarihleri buradan okunur.
 */
export const KAYNAK_TARIHLERI: Record<string, readonly [string, string]> = ${JSON.stringify(tablo, null, 2)};
`;
writeFileSync(cikis, metin);
console.log(`${Object.keys(tablo).length} kaynak yazıldı → lib/icerik/sayfa-tarihleri.ts`);
