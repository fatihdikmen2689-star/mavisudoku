#!/usr/bin/env node
/**
 * Çeviri bakımı: Türkçe sayfalardaki metinleri toplar, dil sözlüklerinde (lib/dil/sozluk/<dil>.json) eksik olanları bulur.
 *
 *   node betikler/ceviri.mjs            → eksikleri listeler; ANTHROPIC_API_KEY varsa eksikleri çevirip sözlüklere yazar
 *   node betikler/ceviri.mjs --kontrol  → yalnız listeler; eksik varsa çıkış kodu 1 (yeni metin eklendikten sonra)
 *
 * Blog yazıları: bir yazının bütün metinleri bir dile çevrilmişse yazıya o dilde adres verilir
 * (lib/dil/sozluk/adresler.json) ve yazı o dilde yayınlanır, site haritasına girer. Çevrilmeyen yazı o dilde hiç görünmez.
 *
 * Derlemede (prebuild) çalışır ama derlemeyi asla durdurmaz. Anahtar yoksa ya da API'ye ulaşılamazsa
 * eksik metinler Türkçe kalır ve yalnız uyarı yazılır. Kalıcı olsun diye çevrileri depoya işlemek en iyisidir:
 * yeni metin ekledikten sonra yerelde `ANTHROPIC_API_KEY=… npm run ceviri` çalıştırıp JSON'ları commit et.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOZ = join(KOK, 'lib/dil/sozluk');
const DILLER = ['en', 'es', 'pt', 'it', 'de', 'fr'];
const AD = { en: 'English', es: 'Spanish (Spain)', pt: 'Brazilian Portuguese', it: 'Italian', de: 'German', fr: 'French' };
const KONTROL = process.argv.includes('--kontrol');

let ts;
try { ts = createRequire(import.meta.url)('typescript'); } catch { console.warn('ceviri: typescript bulunamadı, atlanıyor.'); process.exit(0); }

/** Türkçe metin taranan dosyalar: her dilde aynı çizilen sayfalar, bileşenler ve veri dosyaları */
const HARIC = /yonetim|layout\.tsx|sinif-sudoku|okul-oncesi|sudoku-taktikleri|sudoku-kurallari|gizlilik|cerezler|opengraph|Yonetim\.tsx|SinifSayfasi\.tsx|DilMetin\.tsx|TaktikSekil\.tsx/;
const VERI = ['lib/seviye.ts', 'lib/madalya.ts', 'lib/unvan.ts', 'lib/album.ts', 'lib/kayit.ts', 'lib/hata.ts', 'lib/odullu.ts', 'lib/hesapSeri.ts', 'lib/tarih.ts', 'lib/blog.ts',
  'lib/icerik/sekiller.ts', 'lib/icerik/pdf-sayfalari.ts', 'lib/icerik/blog-yazilari.ts', 'lib/icerik/yasal.ts',
  'sunucu/oda.ts', 'sunucu/arkadas.ts', 'sunucu/profil.ts', 'sunucu/hesap.ts', 'sunucu/oyuncu.ts', 'sunucu/bildirim.ts', 'sunucu/mucadele.ts'];
const gez = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? gez(p) : /\.tsx?$/.test(f) ? [p] : []; });
const dosyalar = [...gez(join(KOK, 'app/(tr)')), ...gez(join(KOK, 'bilesenler')), ...VERI.map((f) => join(KOK, f)).filter(existsSync)]
  .filter((f) => !HARIC.test(relative(KOK, f)));

const anahtar = (m) => m.replace(/\s+/g, ' ').trim();
const TRK = /[çğıöşüÇĞİÖŞÜ]/;
const metinMi = (t) => {
  t = anahtar(t);
  const yalin = t.replace(/\{\d+\}/g, '');
  if (!/\p{L}{2,}/u.test(yalin) || /^(MaviSudoku|PDF|A4|Kubi|X-Wing|XY-Wing|Instagram|Google|Unsplash)$/.test(t)) return false;
  if (/^[a-z0-9_./:#?=&%(),-]+$/i.test(t) && !TRK.test(t) && !/\s/.test(t)) return /^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+[.!?:]?$/.test(t) && TRK.test(t);
  if (/^\/|^https?:|px\b|^var\(|^clamp\(|^repeat\(|^[a-z-]+( [a-z-]+)*( \{\d\})?$/.test(t) && !TRK.test(t)) return false;
  if (/\b(SELECT|INSERT|UPDATE|DELETE|WHERE|FROM)\b/.test(t) || /^</.test(t)) return false;
  // Kod parçaları (CSS sınıfı, stil, çerez, SQL) çevrilmez
  if (!TRK.test(t) && (/[(){};=]|\bnow\b|\binterval\b/.test(yalin) || /^[a-z0-9 _.-]+$/.test(yalin.trim()))) return false;
  return /\s/.test(t) || TRK.test(t) || /^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+[.!?:]?$/.test(t);
};

/** Bir düğümdeki Türkçe metinler (JSX metni, dize, şablon {0}) */
function topla(sf, kok, ekle) {
  const v = (n) => {
    let t = null;
    if (ts.isJsxText(n)) t = n.text.replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&');
    else if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      const p = n.parent;
      if (!(ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || (ts.isPropertyAssignment(p) && p.name === n) || ts.isLiteralTypeNode(p) || ts.isNewExpression(p)
        || (ts.isJsxAttribute(p) && !/^(aria-label|title|placeholder|alt|label|baslik|aciklama|ust|metin|ad|etiket)$/.test(p.name.getText(sf)))
        || (ts.isCallExpression(p) && /^console\./.test(p.expression.getText(sf))))) t = n.text;
    } else if (ts.isTemplateExpression(n)) { t = n.head.text; n.templateSpans.forEach((s, i) => { t += `{${i}}${s.literal.text}`; }); }
    if (t != null && metinMi(t)) ekle(anahtar(t));
    ts.forEachChild(n, v);
  };
  v(kok);
}

const gerekli = new Set();
/** Blog yazısı slug → o yazının metinleri */
const yazilar = new Map();
for (const f of dosyalar) {
  const sf = ts.createSourceFile(f, readFileSync(f, 'utf8'), 99, true, 4);
  const sunucu = f.includes('/sunucu/');
  topla(sf, sf, (k) => { if (!sunucu || /\s/.test(k)) gerekli.add(k); });
  if (f.endsWith('blog-yazilari.ts')) {
    const bul = (n) => {
      if (ts.isVariableDeclaration(n) && n.name.getText(sf) === 'BLOG_YAZILARI' && n.initializer && ts.isArrayLiteralExpression(n.initializer)) {
        for (const e of n.initializer.elements) {
          if (!ts.isObjectLiteralExpression(e)) continue;
          const slug = e.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText(sf) === 'slug')?.initializer?.text;
          const kumesi = new Set();
          for (const p of e.properties) {
            const ad = ts.isPropertyAssignment(p) ? p.name.getText(sf) : '';
            if (['slug', 'tarih', 'kapak', 'seviye'].includes(ad)) continue;
            topla(sf, p, (k) => kumesi.add(k));
          }
          // Fotoğrafçı adı ve kaynak bağlantıları çevrilmez
          for (const k of [...kumesi]) if (!/\s/.test(k) || /^https?:/.test(k)) kumesi.delete(k);
          const baslik = e.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText(sf) === 'baslik')?.initializer?.text;
          if (slug) yazilar.set(slug, { metinler: [...kumesi], baslik: baslik ? anahtar(baslik) : null });
        }
      }
      ts.forEachChild(n, bul);
    };
    bul(sf);
  }
}

const sozluk = Object.fromEntries(DILLER.map((d) => [d, JSON.parse(readFileSync(join(SOZ, `${d}.json`), 'utf8'))]));
/** Bilerek çevrilmeyen metinler (yalnız Türkçede görünen bölümler, adlar, e-posta): lib/dil/sozluk/cevrilmez.json */
const CEVRILMEZ = new Set(JSON.parse(readFileSync(join(SOZ, 'cevrilmez.json'), 'utf8')));
const eksik = (d) => [...gerekli].filter((k) => !(k in sozluk[d]) && !CEVRILMEZ.has(k));

async function cevir(dil, metinler) {
  const istem = `Translate the following Turkish UI and article texts of a sudoku website (MaviSudoku) into ${AD[dil]}.
Rules: keep placeholders like {0} {1} exactly; keep emojis, numbers and punctuation style; natural, concise website language; use the common sudoku terms of that language (e.g. naked single, hidden single, pencil marks); "Kazık sudoku" is "killer sudoku"; "Günün sudokusu" is the daily sudoku; brand name MaviSudoku stays. Texts starting or ending mid-sentence are fragments of one sentence: translate them so they still join naturally. Turkey-specific references (Turkish spelling, Türkiye time) should be made neutral.
Answer ONLY with a JSON object mapping each input index to its translation.

${JSON.stringify(Object.fromEntries(metinler.map((m, i) => [i, m])))}`;
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: process.env.CEVIRI_MODELI ?? 'claude-sonnet-5-5', max_tokens: 16000, messages: [{ role: 'user', content: istem }] }),
  });
  if (!r.ok) throw new Error(`API ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  const metin = j.content?.map((c) => c.text ?? '').join('') ?? '';
  const sonuc = JSON.parse(metin.slice(metin.indexOf('{'), metin.lastIndexOf('}') + 1));
  const yer = (s) => [...s.matchAll(/\{\d+\}/g)].map((x) => x[0]).sort().join();
  return metinler.map((m, i) => (typeof sonuc[i] === 'string' && yer(sonuc[i]) === yer(m) ? sonuc[i] : null));
}

const slugla = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 8).join('-');

let degisti = false;
const anahtarVar = !!process.env.ANTHROPIC_API_KEY && !KONTROL;
for (const d of DILLER) {
  const e = eksik(d);
  if (!e.length) continue;
  console.warn(`ceviri: ${d} için ${e.length} metin çevrilmemiş${anahtarVar ? ', çevriliyor…' : ''}`);
  if (process.env.CEVIRI_LISTE) writeFileSync(process.env.CEVIRI_LISTE, JSON.stringify(e, null, 1));
  if (KONTROL || !anahtarVar) { e.slice(0, Number(process.env.CEVIRI_GOSTER ?? 15)).forEach((k) => console.warn('   · ' + k.slice(0, 100))); continue; }
  for (let i = 0; i < e.length; i += 60) {
    const parca = e.slice(i, i + 60);
    try {
      const c = await cevir(d, parca);
      parca.forEach((k, j) => { if (c[j]) { sozluk[d][k] = c[j]; degisti = true; } });
    } catch (x) { console.warn(`ceviri: ${d} çevrilemedi (${x.message}); bu metinler Türkçe kalır.`); break; }
  }
}

// Blog yazıları: bütün metni çevrilen yazı o dilde adres alır ve yayınlanır
const adresler = JSON.parse(readFileSync(join(SOZ, 'adresler.json'), 'utf8'));
for (const d of DILLER) {
  adresler[d] ??= {};
  for (const [slug, { metinler, baslik }] of yazilar) {
    const tamam = metinler.every((k) => k in sozluk[d] || CEVRILMEZ.has(k));
    if (!tamam) { if (adresler[d][slug]) { console.warn(`ceviri: ${d} — "${slug}" yazısının metni eksik, o dilde yayından kalkar.`); delete adresler[d][slug]; degisti = true; } continue; }
    if (!adresler[d][slug]) {
      let yeni = slugla((baslik && sozluk[d][baslik]) || slug) || slug;
      while (Object.values(adresler[d]).includes(yeni)) yeni += '-2';
      adresler[d][slug] = yeni; degisti = true;
      console.warn(`ceviri: ${d} — "${slug}" yazısı yayında: ${yeni}`);
    }
  }
}

if (degisti && !KONTROL) {
  for (const d of DILLER) writeFileSync(join(SOZ, `${d}.json`), JSON.stringify(Object.fromEntries(Object.entries(sozluk[d]).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1) + '\n');
  writeFileSync(join(SOZ, 'adresler.json'), JSON.stringify(adresler, null, 1) + '\n');
}
const toplamEksik = DILLER.reduce((a, d) => a + eksik(d).length, 0);
if (!toplamEksik) console.log('ceviri: bütün metinler 6 dilde çevrili.');
if (KONTROL && toplamEksik) process.exit(1);
