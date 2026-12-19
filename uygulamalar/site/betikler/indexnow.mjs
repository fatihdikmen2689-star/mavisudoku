#!/usr/bin/env node
/**
 * IndexNow: yeni ya da değişen adresleri Bing ve Yandex'e (api.indexnow.org üzerinden) bildirir.
 * Elle çalıştırılır; otomatik değildir.
 *
 *   npm run indexnow                  → canlı site haritasında lastmod'u son 7 günde olan adresler
 *   npm run indexnow -- --gun 2       → son 2 gün
 *   npm run indexnow -- --tumu        → site haritasındaki bütün adresler
 *   npm run indexnow -- /es /en/easy-sudoku https://mavisudoku.com/blog/x   → yalnız verilen adresler
 *   npm run indexnow -- --dene        → göndermeden listeyi gösterir (diğerleriyle birlikte de kullanılır)
 *
 * Anahtar dosyası: public/<ANAHTAR>.txt (sitenin kökünde yayında olmalı).
 */
const ANAHTAR = '94da08a223bb77c177d4a778f7f94e18';
const SITE = (process.env.SITE_URL ?? 'https://mavisudoku.com').replace(/\/$/, '');
const UC = 'https://api.indexnow.org/indexnow';

const arg = process.argv.slice(2);
const bayrak = (b) => arg.includes(b);
const gunIdx = arg.indexOf('--gun');
const gun = gunIdx >= 0 ? Number(arg[gunIdx + 1]) : 7;
const adresler = arg.filter((a, i) => !a.startsWith('--') && arg[i - 1] !== '--gun');
const dene = bayrak('--dene');

function tamAdres(a) {
  const u = a.startsWith('http') ? a : SITE + (a.startsWith('/') ? a : '/' + a);
  if (new URL(u).host !== new URL(SITE).host) throw new Error(`Başka alan adı: ${u}`);
  return u;
}

async function siteHaritasi() {
  const r = await fetch(`${SITE}/sitemap.xml`);
  if (!r.ok) throw new Error(`sitemap.xml alınamadı: HTTP ${r.status}`);
  const xml = await r.text();
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => ({
    loc: /<loc>(.*?)<\/loc>/.exec(u)?.[1].replace(/&amp;/g, '&'),
    lastmod: /<lastmod>(.*?)<\/lastmod>/.exec(u)?.[1],
  })).filter((x) => x.loc);
}

async function main() {
  let liste;
  if (adresler.length) liste = adresler.map(tamAdres);
  else {
    const hepsi = await siteHaritasi();
    if (bayrak('--tumu')) liste = hepsi.map((x) => x.loc);
    else {
      if (!Number.isFinite(gun) || gun <= 0) throw new Error('--gun pozitif bir sayı olmalı');
      const sinir = Date.now() - gun * 86400_000;
      liste = hepsi.filter((x) => x.lastmod && Date.parse(x.lastmod) >= sinir).map((x) => x.loc);
      const tarihsiz = hepsi.filter((x) => !x.lastmod).length;
      console.log(`Site haritası: ${hepsi.length} adres; son ${gun} günde değişen: ${liste.length}${tarihsiz ? ` (lastmod'u olmayan ${tarihsiz} adres atlandı)` : ''}`);
    }
  }
  liste = [...new Set(liste)];
  if (!liste.length) return console.log('Bildirilecek adres yok.');
  for (const u of liste) console.log('  ' + u);
  if (dene) return console.log(`--dene: ${liste.length} adres gönderilmedi.`);

  const anahtarAdresi = `${SITE}/${ANAHTAR}.txt`;
  const k = await fetch(anahtarAdresi);
  if (!k.ok || (await k.text()).trim() !== ANAHTAR) throw new Error(`Anahtar dosyası yayında değil ya da içeriği yanlış: ${anahtarAdresi}`);

  for (let i = 0; i < liste.length; i += 10000) {
    const parca = liste.slice(i, i + 10000);
    const r = await fetch(UC, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(SITE).host, key: ANAHTAR, keyLocation: anahtarAdresi, urlList: parca }),
    });
    // 200: alındı, 202: alındı (anahtar doğrulaması sürüyor). 4xx: hata.
    console.log(`IndexNow: ${parca.length} adres → HTTP ${r.status} ${r.status === 200 || r.status === 202 ? 'tamam' : (await r.text()).slice(0, 300)}`);
    if (r.status !== 200 && r.status !== 202) process.exitCode = 1;
  }
}

main().catch((e) => { console.error('Hata:', e.message); process.exit(1); });
