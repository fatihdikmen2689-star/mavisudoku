/**
 * Kazık sudoku (killer sudoku): klasik sudoku kuralları + kafesler.
 * Her kafesin köşesinde rakamlarının toplamı yazar ve bir kafeste aynı rakam iki kez kullanılamaz.
 *
 * Üretim:
 * 1) Rastgele tam bir 9×9 ızgara.
 * 2) Hücreleri rastgele büyüyen, rakamları birbirinden farklı kafeslere böler.
 * 3) Kafes kısıtlarıyla çalışan çözücü tek çözüm olup olmadığını kontrol eder; ikinci bir çözüm varsa
 *    iki çözümün ayrıldığı hücre verilen rakam olarak açılır ve kontrol yinelenir.
 * Aynı tohum ve seviye her zaman aynı bulmacayı verir.
 */

import { rastgeleTamIzgara } from './cozucu.ts';
import { duzen } from './izgara.ts';
import { tohumluRastgele, karistir } from './rastgele.ts';
import type { Rastgele } from './rastgele.ts';

export interface Kafes {
  /** Kafesteki hücrelerin indeksleri (küçükten büyüğe; ilki toplamın yazıldığı sol üst hücre) */
  hucreler: number[];
  toplam: number;
}

export type KazikSeviye = 'kolay' | 'zor';

export interface KazikBulmaca {
  tohum: number;
  seviye: KazikSeviye;
  kafesler: Kafes[];
  /** 81 karakter; 0 = boş, diğerleri başta açık verilen rakamlar */
  verilen: string;
  /** 81 karakterlik tek çözüm */
  cozum: string;
}

/** Kolay seviyede kafeslere ek olarak açılan rakam sayısı. 14 iken bulmacaların %95'i yalnızca tekillerle
 *  bitiyordu (çok kolay); 10 ile ~%82, ortalama 12 açık rakam. Ek rakamlar aynı karıştırma sırasının ilk 10'u
 *  olduğu için eski kolay bulmacanın açık rakamlarının alt kümesidir: çözüm ve kafesler değişmez. */
const KOLAY_EK_ACIK = 10;

const BIT = (d: number) => 1 << (d - 1);

/** Kalan boş hücre sayısı ve kullanılabilir rakamlarla bu toplama ulaşılabilir mi? */
function toplamOlasi(kalanToplam: number, kalanHucre: number, musait: number): boolean {
  if (kalanHucre === 0) return kalanToplam === 0;
  let enAz = 0, enCok = 0, say = 0;
  for (let d = 1; d <= 9 && say < kalanHucre; d++) if (musait & BIT(d)) { enAz += d; say++; }
  if (say < kalanHucre) return false;
  say = 0;
  for (let d = 9; d >= 1 && say < kalanHucre; d--) if (musait & BIT(d)) { enCok += d; say++; }
  return kalanToplam >= enAz && kalanToplam <= enCok;
}

/**
 * Kafes kısıtlarıyla çözüm sayar (en fazla `sinir` kadar). Bulduğu çözümler `cozumler`e eklenir.
 * `adimSiniri` aşılırsa null döner (çok yavaş bulmaca: üretici bu bölmeyi bırakır).
 */
export function kazikCozumSay(kafesler: Kafes[], verilen: number[], sinir = 2, adimSiniri = 400_000, cozumler: number[][] = []): number | null {
  const d9 = duzen(9);
  const g = verilen.slice();
  const satir = new Array(9).fill(0), sutun = new Array(9).fill(0), kutu = new Array(9).fill(0);
  const kafesOf = new Array(81).fill(-1);
  const kKullanilan = new Array(kafesler.length).fill(0);
  const kKalan = kafesler.map((k) => k.toplam);
  const kBos = kafesler.map((k) => k.hucreler.length);
  kafesler.forEach((k, ki) => k.hucreler.forEach((h) => (kafesOf[h] = ki)));
  for (let i = 0; i < 81; i++) {
    const v = g[i];
    if (!v) continue;
    const b = BIT(v), ki = kafesOf[i];
    if ((satir[d9.satirOf[i]] | sutun[d9.sutunOf[i]] | kutu[d9.kutuOf[i]] | kKullanilan[ki]) & b) return 0;
    satir[d9.satirOf[i]] |= b; sutun[d9.sutunOf[i]] |= b; kutu[d9.kutuOf[i]] |= b;
    kKullanilan[ki] |= b; kKalan[ki] -= v; kBos[ki]--;
  }
  for (let ki = 0; ki < kafesler.length; ki++) if (!toplamOlasi(kKalan[ki], kBos[ki], 0x1ff & ~kKullanilan[ki])) return 0;

  let bulunan = 0, adim = 0, asildi = false;
  const adaylar = (i: number) => {
    const ki = kafesOf[i];
    let m = 0x1ff & ~(satir[d9.satirOf[i]] | sutun[d9.sutunOf[i]] | kutu[d9.kutuOf[i]] | kKullanilan[ki]);
    let sonuc = 0;
    while (m) {
      const b = m & -m; m ^= b;
      const d = 31 - Math.clz32(b) + 1;
      if (toplamOlasi(kKalan[ki] - d, kBos[ki] - 1, 0x1ff & ~(kKullanilan[ki] | b))) sonuc |= b;
    }
    return sonuc;
  };
  const ara = (): void => {
    if (bulunan >= sinir || asildi) return;
    if (++adim > adimSiniri) { asildi = true; return; }
    let enIyi = -1, enIyiM = 0, enAzSay = 10;
    for (let i = 0; i < 81; i++) {
      if (g[i]) continue;
      const m = adaylar(i);
      let c = 0; for (let x = m; x; x &= x - 1) c++;
      if (c < enAzSay) { enAzSay = c; enIyi = i; enIyiM = m; if (c <= 1) break; }
    }
    if (enIyi < 0) { bulunan++; cozumler.push(g.slice()); return; }
    if (enAzSay === 0) return;
    const i = enIyi, ki = kafesOf[i];
    let m = enIyiM;
    while (m) {
      const b = m & -m; m ^= b;
      const d = 31 - Math.clz32(b) + 1;
      g[i] = d;
      satir[d9.satirOf[i]] |= b; sutun[d9.sutunOf[i]] |= b; kutu[d9.kutuOf[i]] |= b;
      kKullanilan[ki] |= b; kKalan[ki] -= d; kBos[ki]--;
      ara();
      g[i] = 0;
      satir[d9.satirOf[i]] ^= b; sutun[d9.sutunOf[i]] ^= b; kutu[d9.kutuOf[i]] ^= b;
      kKullanilan[ki] ^= b; kKalan[ki] += d; kBos[ki]++;
      if (bulunan >= sinir || asildi) return;
    }
  };
  ara();
  return asildi ? null : bulunan;
}

const KOMSU = (i: number) => {
  const r = Math.floor(i / 9), c = i % 9, k: number[] = [];
  if (r > 0) k.push(i - 9); if (r < 8) k.push(i + 9); if (c > 0) k.push(i - 1); if (c < 8) k.push(i + 1);
  return k;
};

function boyutSec(rng: Rastgele): number {
  const x = rng();
  return x < 0.04 ? 1 : x < 0.38 ? 2 : x < 0.74 ? 3 : x < 0.94 ? 4 : 5;
}

/** Çözümü, rakamları tekrarlamayan bağlantılı kafeslere böler */
function kafeslereBol(cozum: number[], rng: Rastgele): Kafes[] {
  const kafesOf = new Array(81).fill(-1);
  const gruplar: number[][] = [];
  for (const bas of karistir(Array.from({ length: 81 }, (_, i) => i), rng)) {
    if (kafesOf[bas] >= 0) continue;
    const hedef = boyutSec(rng), grup = [bas];
    let rakamlar = BIT(cozum[bas]);
    kafesOf[bas] = gruplar.length;
    while (grup.length < hedef) {
      const sinir = [...new Set(grup.flatMap(KOMSU))].filter((h) => kafesOf[h] < 0 && !(rakamlar & BIT(cozum[h])));
      if (!sinir.length) break;
      const h = sinir[Math.floor(rng() * sinir.length)];
      grup.push(h); kafesOf[h] = gruplar.length; rakamlar |= BIT(cozum[h]);
    }
    gruplar.push(grup);
  }
  // Tek hücrelik kafesler neredeyse verilen rakam gibidir: mümkünse komşu bir kafese kat
  for (let gi = 0; gi < gruplar.length; gi++) {
    const grup = gruplar[gi];
    if (grup.length !== 1 || rng() < 0.25) continue;
    const h = grup[0];
    const aday = karistir(KOMSU(h).map((k) => kafesOf[k]).filter((k) => k !== gi), rng)
      .find((k) => gruplar[k].length < 5 && !gruplar[k].some((x) => cozum[x] === cozum[h]));
    if (aday === undefined) continue;
    gruplar[aday].push(h); kafesOf[h] = aday; gruplar[gi] = [];
  }
  return gruplar.filter((g) => g.length).map((g) => {
    const hucreler = g.slice().sort((a, b) => a - b);
    return { hucreler, toplam: hucreler.reduce((t, h) => t + cozum[h], 0) };
  });
}

/** Tohumdan tek çözümlü bir kazık sudoku üretir */
export function kazikUret(tohum: number, seviye: KazikSeviye = 'zor'): KazikBulmaca {
  const rng = tohumluRastgele(tohum);
  for (let deneme = 0; ; deneme++) {
    const cozum = rastgeleTamIzgara(9, rng);
    const kafesler = kafeslereBol(cozum, rng);
    const verilen = new Array(81).fill(0);
    let tamam = false;
    for (let acilan = 0; acilan < 30; acilan++) {
      const cozumler: number[][] = [];
      const say = kazikCozumSay(kafesler, verilen, 2, 400_000, cozumler);
      if (say === null) break;
      if (say === 1) { tamam = true; break; }
      // İki çözümün ayrıldığı hücrelerden birini aç
      const farkli = cozumler[0].map((v, i) => (v !== cozumler[1][i] ? i : -1)).filter((i) => i >= 0);
      const h = farkli[Math.floor(rng() * farkli.length)];
      verilen[h] = cozum[h];
    }
    if (!tamam) {
      if (deneme < 40) continue;
      throw new Error('kazık sudoku üretilemedi');
    }
    if (seviye === 'kolay') {
      const bos = karistir(Array.from({ length: 81 }, (_, i) => i).filter((i) => !verilen[i]), rng);
      for (const i of bos.slice(0, KOLAY_EK_ACIK)) verilen[i] = cozum[i];
    }
    return { tohum, seviye, kafesler, verilen: verilen.join(''), cozum: cozum.join('') };
  }
}
