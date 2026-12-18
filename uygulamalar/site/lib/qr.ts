/**
 * Küçük QR kod üretici (bayt kipi, hata düzeltme M, sürüm 1–10).
 * Oda davet bağlantısını lobide karekod olarak göstermek için; dış kütüphane ve dış servis kullanmaz.
 * Nayuki'nin QR Code generator (MIT) algoritmasının sadeleştirilmiş hâli.
 */

const ECC_KOD_SAYISI = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
const BLOK_SAYISI = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];

const bit = (x: number, i: number) => ((x >>> i) & 1) !== 0;

function hamModulSayisi(s: number): number {
  let r = (16 * s + 128) * s + 64;
  if (s >= 2) {
    const n = Math.floor(s / 7) + 2;
    r -= (25 * n - 10) * n - 55;
    if (s >= 7) r -= 36;
  }
  return r;
}
const veriKodSayisi = (s: number) => Math.floor(hamModulSayisi(s) / 8) - ECC_KOD_SAYISI[s] * BLOK_SAYISI[s];

function carp(x: number, y: number): number {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d);
    z ^= ((y >>> i) & 1) * x;
  }
  return z & 0xff;
}
function bolen(derece: number): number[] {
  const r = new Array<number>(derece).fill(0);
  r[derece - 1] = 1;
  let kok = 1;
  for (let i = 0; i < derece; i++) {
    for (let j = 0; j < r.length; j++) {
      r[j] = carp(r[j], kok);
      if (j + 1 < r.length) r[j] ^= r[j + 1];
    }
    kok = carp(kok, 0x02);
  }
  return r;
}
function kalan(veri: number[], b: number[]): number[] {
  const r = b.map(() => 0);
  for (const x of veri) {
    const f = x ^ (r.shift() as number);
    r.push(0);
    b.forEach((k, i) => { r[i] ^= carp(k, f); });
  }
  return r;
}

/** Metni QR modül matrisine çevirir (true = koyu). Sığmazsa null. */
export function qrMatris(metin: string): boolean[][] | null {
  const baytlar = Array.from(new TextEncoder().encode(metin));
  let s = 1;
  for (; s <= 10; s++) {
    const sayacBit = s < 10 ? 8 : 16;
    if (4 + sayacBit + baytlar.length * 8 <= veriKodSayisi(s) * 8) break;
  }
  if (s > 6) return null; // oda bağlantıları sürüm 4'e sığar; 7 ve üstü burada denenmedi

  // Veri bitleri
  const bb: number[] = [];
  const ekle = (deger: number, uzunluk: number) => { for (let i = uzunluk - 1; i >= 0; i--) bb.push((deger >>> i) & 1); };
  ekle(0b0100, 4);
  ekle(baytlar.length, s < 10 ? 8 : 16);
  baytlar.forEach((x) => ekle(x, 8));
  const kapasite = veriKodSayisi(s) * 8;
  ekle(0, Math.min(4, kapasite - bb.length));
  ekle(0, (8 - (bb.length % 8)) % 8);
  for (let p = 0xec; bb.length < kapasite; p ^= 0xec ^ 0x11) ekle(p, 8);
  const veri: number[] = [];
  for (let i = 0; i < bb.length; i += 8) veri.push(bb.slice(i, i + 8).reduce((a, x) => (a << 1) | x, 0));

  // Hata düzeltme ve harmanlama
  const blokSay = BLOK_SAYISI[s];
  const eccUzun = ECC_KOD_SAYISI[s];
  const hamKod = Math.floor(hamModulSayisi(s) / 8);
  const kisaBlok = blokSay - (hamKod % blokSay);
  const kisaUzun = Math.floor(hamKod / blokSay);
  const bl = bolen(eccUzun);
  const bloklar: number[][] = [];
  for (let i = 0, k = 0; i < blokSay; i++) {
    const d = veri.slice(k, k + kisaUzun - eccUzun + (i < kisaBlok ? 0 : 1));
    k += d.length;
    const e = kalan(d, bl);
    if (i < kisaBlok) d.push(0);
    bloklar.push(d.concat(e));
  }
  const kodlar: number[] = [];
  for (let i = 0; i < bloklar[0].length; i++) {
    bloklar.forEach((b, j) => { if (i !== kisaUzun - eccUzun || j >= kisaBlok) kodlar.push(b[i]); });
  }

  // Matris ve işlev desenleri
  const n = s * 4 + 17;
  const m: boolean[][] = Array.from({ length: n }, () => new Array<boolean>(n).fill(false));
  const islev: boolean[][] = Array.from({ length: n }, () => new Array<boolean>(n).fill(false));
  const koy = (x: number, y: number, koyu: boolean) => { m[y][x] = koyu; islev[y][x] = true; };

  for (let i = 0; i < n; i++) { koy(6, i, i % 2 === 0); koy(i, 6, i % 2 === 0); }
  const bulucu = (cx: number, cy: number) => {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx, y = cy + dy;
      if (x < 0 || y < 0 || x >= n || y >= n) continue;
      const u = Math.max(Math.abs(dx), Math.abs(dy));
      koy(x, y, u !== 2 && u !== 4);
    }
  };
  bulucu(3, 3); bulucu(n - 4, 3); bulucu(3, n - 4);
  if (s >= 2) {
    const say = Math.floor(s / 7) + 2;
    const adim = Math.ceil((s * 4 + 4) / (say * 2 - 2)) * 2;
    const yer = [6];
    for (let i = 0, p = n - 7; i < say - 1; i++, p -= adim) yer.splice(1, 0, p);
    yer.forEach((ay, i) => yer.forEach((ax, j) => {
      const son = yer.length - 1;
      if ((i === 0 && j === 0) || (i === 0 && j === son) || (i === son && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) koy(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
  }
  const bicim = (maske: number) => {
    const d = (0 << 3) | maske; // M düzeyi: 00
    let r = d;
    for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((d << 10) | r) ^ 0x5412;
    for (let i = 0; i <= 5; i++) koy(8, i, bit(b, i));
    koy(8, 7, bit(b, 6)); koy(8, 8, bit(b, 7)); koy(7, 8, bit(b, 8));
    for (let i = 9; i < 15; i++) koy(14 - i, 8, bit(b, i));
    for (let i = 0; i < 8; i++) koy(n - 1 - i, 8, bit(b, i));
    for (let i = 8; i < 15; i++) koy(8, n - 15 + i, bit(b, i));
    koy(8, n - 8, true);
  };
  bicim(0);
  if (s >= 7) {
    let r = s;
    for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
    const b = (s << 12) | r;
    for (let i = 0; i < 18; i++) {
      const a = n - 11 + (i % 3), c = Math.floor(i / 3);
      koy(a, c, bit(b, i)); koy(c, a, bit(b, i));
    }
  }

  // Veri modülleri
  let i = 0;
  for (let sag = n - 1; sag >= 1; sag -= 2) {
    if (sag === 6) sag = 5;
    for (let d = 0; d < n; d++) for (let j = 0; j < 2; j++) {
      const x = sag - j;
      const y = ((sag + 1) & 2) === 0 ? n - 1 - d : d;
      if (!islev[y][x] && i < kodlar.length * 8) { m[y][x] = bit(kodlar[i >>> 3], 7 - (i & 7)); i++; }
    }
  }

  // Maske: en düşük cezalıyı seç
  const maskeUygula = (k: number) => {
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (islev[y][x]) continue;
      const t = [(x + y) % 2, y % 2, x % 3, (x + y) % 3, (Math.floor(x / 3) + Math.floor(y / 2)) % 2, ((x * y) % 2) + ((x * y) % 3), (((x * y) % 2) + ((x * y) % 3)) % 2, (((x + y) % 2) + ((x * y) % 3)) % 2][k];
      if (t === 0) m[y][x] = !m[y][x];
    }
  };
  const ceza = () => {
    let c = 0;
    for (let y = 0; y < n; y++) {
      let ks = 1, ss = 1;
      for (let x = 1; x < n; x++) {
        if (m[y][x] === m[y][x - 1]) { ks++; if (ks === 5) c += 3; else if (ks > 5) c++; } else ks = 1;
        if (m[x][y] === m[x - 1][y]) { ss++; if (ss === 5) c += 3; else if (ss > 5) c++; } else ss = 1;
      }
    }
    for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) {
      const v = m[y][x];
      if (v === m[y][x + 1] && v === m[y + 1][x] && v === m[y + 1][x + 1]) c += 3;
    }
    const koyu = m.reduce((a, r) => a + r.filter(Boolean).length, 0);
    c += Math.floor(Math.abs(koyu * 20 - n * n * 10) / (n * n)) * 10;
    return c;
  };
  let enIyi = 0, enAz = Infinity;
  for (let k = 0; k < 8; k++) {
    maskeUygula(k); bicim(k);
    const c = ceza();
    if (c < enAz) { enAz = c; enIyi = k; }
    maskeUygula(k);
  }
  maskeUygula(enIyi); bicim(enIyi);
  return m;
}

/** QR'ı tek bir SVG yolu olarak verir (viewBox: -2 -2 n+4 n+4, sessiz kenar dahil). */
export function qrYol(metin: string): { n: number; d: string } | null {
  const m = qrMatris(metin);
  if (!m) return null;
  let d = '';
  m.forEach((r, y) => r.forEach((k, x) => { if (k) d += `M${x} ${y}h1v1h-1z`; }));
  return { n: m.length, d };
}
