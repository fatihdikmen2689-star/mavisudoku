import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PDFDocument, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { bulmacaUret } from '@mavisudoku/motor';

export type CocukBoyut = 4 | 6 | 9;
/** adet: toplam bulmaca (1–EN_FAZLA_ADET) */
export interface YazdirAyari { boyut: CocukBoyut; adet: number; tohum: number; dil?: PdfDili }
export const EN_FAZLA_ADET = 12;

/** Günün tohumu: Türkiye tarihine göre her gün yeni bulmacalar (gün içinde herkese aynı) */
export function gununTohumu(tarih = new Date()): number {
  const g = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(tarih);
  return Number(g.replaceAll('-', '')) * 7 + 13;
}

// Sitenin renkleri: koyu metin, mavi vurgu, ince gri çizgiler
const LACIVERT = rgb(29 / 255, 29 / 255, 31 / 255);
const MAVI = rgb(0, 102 / 255, 214 / 255);
const ACIK_MAVI = MAVI;
const SOLUK = rgb(110 / 255, 110 / 255, 115 / 255);
const INCE = rgb(200 / 255, 200 / 255, 206 / 255);
const TURUNCU = MAVI;

const A4 = { g: 595.28, y: 841.89 };
const KENAR = 40;
export const SAYFA_BASI = { 4: 6, 6: 4, 9: 2 } as const;

let fontOnbellek: { normal: Buffer; kalin: Buffer } | null = null;
function fontlar() {
  if (!fontOnbellek) {
    const klasor = join(process.cwd(), 'sunucu', 'yazitipi');
    fontOnbellek = {
      normal: readFileSync(/*turbopackIgnore: true*/ join(klasor, 'Inter-Medium.ttf')),
      kalin: readFileSync(/*turbopackIgnore: true*/ join(klasor, 'Inter-Bold.ttf')),
    };
  }
  return fontOnbellek;
}

export interface CocukBulmaca { bulmaca: string; cozum: string; ipucu: number }

/** Aynı tohum her zaman aynı bulmacaları verir; kolaydan zora sıralanır */
export function cocukBulmacalari(boyut: CocukBoyut, adet: number, tohum: number): CocukBulmaca[] {
  const seviye = boyut === 4 ? 'mini4' : boyut === 6 ? 'mini6' : 'kolay';
  const gorulen = new Set<string>();
  const liste: CocukBulmaca[] = [];
  for (let k = 0; liste.length < adet && k < adet * 20; k++) {
    const b = bulmacaUret(seviye, (tohum + k * 104729) >>> 0);
    if (!b || gorulen.has(b.bulmaca)) continue;
    gorulen.add(b.bulmaca);
    liste.push({ bulmaca: b.bulmaca, cozum: b.cozum, ipucu: b.ipucuSayisi });
  }
  return liste.sort((a, b) => b.ipucu - a.ipucu);
}

/** İpucu sayısına göre 1–3 yıldız (çok ipucu = kolay) */
export function yildiz(b: CocukBulmaca): number {
  const n = Math.round(Math.sqrt(b.bulmaca.length));
  const [kolay, orta] = n === 4 ? [7, 6] : n === 6 ? [16, 14] : [39, 37];
  return b.ipucu >= kolay ? 1 : b.ipucu >= orta ? 2 : 3;
}

function ortala(sayfa: PDFPage, yazi: string, font: PDFFont, boy: number, x: number, y: number, renk = LACIVERT) {
  sayfa.drawText(yazi, { x: x - font.widthOfTextAtSize(yazi, boy) / 2, y, size: boy, font, color: renk });
}

function yildizCiz(sayfa: PDFPage, cx: number, cy: number, r: number, dolu: boolean) {
  const n: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    n.push(`${i ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(2)} ${(Math.sin(a) * rr).toFixed(2)}`);
  }
  sayfa.drawSvgPath(n.join(' ') + 'Z', { x: cx, y: cy, color: dolu ? TURUNCU : undefined, borderColor: TURUNCU, borderWidth: 1 });
}

function izgaraCiz(sayfa: PDFPage, x: number, yUst: number, kenar: number, b: CocukBulmaca, f: { kalin: PDFFont }, cevapli: boolean) {
  const n = Math.round(Math.sqrt(b.bulmaca.length));
  const kH = n === 9 ? 3 : 2, kW = n === 4 ? 2 : 3;
  const h = kenar / n;
  const y0 = yUst - kenar;
  sayfa.drawRectangle({ x, y: y0, width: kenar, height: kenar, color: rgb(1, 1, 1) });
  for (let k = 1; k < n; k++) {
    const dikeyKalin = k % kW === 0, yatayKalin = k % kH === 0;
    sayfa.drawLine({ start: { x: x + k * h, y: y0 }, end: { x: x + k * h, y: yUst }, thickness: dikeyKalin ? 2.2 : 0.8, color: dikeyKalin ? LACIVERT : INCE });
    sayfa.drawLine({ start: { x, y: yUst - k * h }, end: { x: x + kenar, y: yUst - k * h }, thickness: yatayKalin ? 2.2 : 0.8, color: yatayKalin ? LACIVERT : INCE });
  }
  sayfa.drawRectangle({ x, y: y0, width: kenar, height: kenar, borderColor: LACIVERT, borderWidth: 2.6 });
  const boy = h * 0.58;
  for (let i = 0; i < b.bulmaca.length; i++) {
    const verilen = b.bulmaca[i] !== '0';
    if (!verilen && !cevapli) continue;
    const v = verilen ? b.bulmaca[i] : b.cozum[i];
    const cx = x + (i % n) * h + h / 2, cy = yUst - Math.floor(i / n) * h - h / 2 - boy * 0.36;
    ortala(sayfa, v, f.kalin, boy, cx, cy, verilen ? LACIVERT : ACIK_MAVI);
  }
}

function ustBilgi(sayfa: PDFPage, f: { normal: PDFFont; kalin: PDFFont }, boyut: CocukBoyut | string, baslik: string, m: PdfMetni = PDF_METIN.tr) {
  const y = A4.y - KENAR - 18;
  // Logo: açıktan koyuya mavi kareler
  const RENK: [number, number, number][] = [[175, 203, 242], [132, 177, 235], [88, 149, 226], [43, 123, 220], [0, 102, 214]];
  const u = 16 / 66, lx = KENAR, ly = y - 3;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const [R, G, B] = RENK[r + c];
    sayfa.drawRectangle({ x: lx + c * 23 * u, y: ly + (2 - r) * 23 * u, width: 20 * u, height: 20 * u, color: rgb(R / 255, G / 255, B / 255) });
  }
  sayfa.drawText('MaviSudoku', { x: KENAR + 22, y, size: 15, font: f.kalin, color: LACIVERT });
  const sag = typeof boyut === 'string' ? boyut : boyut === 9 ? m.buyukCocuk : m.cocukBaslik(boyut);
  sayfa.drawText(sag, { x: A4.g - KENAR - f.normal.widthOfTextAtSize(sag, 10.5), y: y + 2, size: 10.5, font: f.normal, color: SOLUK });
  sayfa.drawLine({ start: { x: KENAR, y: y - 12 }, end: { x: A4.g - KENAR, y: y - 12 }, thickness: 0.8, color: INCE });
  sayfa.drawText(baslik, { x: KENAR, y: y - 38, size: 15, font: f.kalin, color: LACIVERT });
}

function altBilgi(sayfa: PDFPage, f: { normal: PDFFont }, no: number, toplam: number, metin: string) {
  sayfa.drawText(metin, { x: KENAR, y: 26, size: 9.5, font: f.normal, color: SOLUK });
  const s = `${no} / ${toplam}`;
  sayfa.drawText(s, { x: A4.g - KENAR - f.normal.widthOfTextAtSize(s, 9.5), y: 26, size: 9.5, font: f.normal, color: SOLUK });
}

export async function cocukPdf(ayar: YazdirAyari): Promise<Uint8Array> {
  const { boyut } = ayar;
  const m = PDF_METIN[ayar.dil ?? 'tr'];
  const adet = Math.min(EN_FAZLA_ADET, Math.max(1, Math.floor(ayar.adet) || 1));
  const basina = SAYFA_BASI[boyut];
  const bulmacalar = cocukBulmacalari(boyut, adet, ayar.tohum);
  const sayfaSayisi = Math.ceil(bulmacalar.length / basina);

  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const ham = fontlar();
  const f = { normal: await pdf.embedFont(ham.normal, { subset: true }), kalin: await pdf.embedFont(ham.kalin, { subset: true }) };
  pdf.setTitle(`MaviSudoku · ${m.cocukBaslik(boyut)}`);
  pdf.setAuthor('MaviSudoku');
  pdf.setSubject(m.cocukKonu);
  pdf.setLanguage(m.yerel);
  pdf.setCreator('mavisudoku.com');

  const cevapBasina = boyut === 4 ? 20 : boyut === 6 ? 12 : 6;
  const cevapSayfasi = Math.ceil(bulmacalar.length / cevapBasina);
  const toplam = sayfaSayisi + cevapSayfasi;
  const rakamlar = m.rakamlar(boyut);

  // Bulmaca sayfaları
  for (let s = 0; s < sayfaSayisi; s++) {
    const sayfa = pdf.addPage([A4.g, A4.y]);
    ustBilgi(sayfa, f, boyut, m.adTarih, m);
    const talimat = m.talimatCocuk(rakamlar);
    sayfa.drawText(talimat, { x: KENAR, y: A4.y - KENAR - 78, size: 11, font: f.normal, color: SOLUK, maxWidth: A4.g - 2 * KENAR });
    const sutun = boyut === 9 ? 1 : 2, satir = basina / sutun;
    const alanUst = A4.y - KENAR - 100, alanAlt = 56;
    const hucreG = (A4.g - 2 * KENAR) / sutun, hucreY = (alanUst - alanAlt) / satir;
    const kenar = Math.min(hucreG - 40, hucreY - 44);
    for (let j = 0; j < basina; j++) {
      const idx = s * basina + j;
      const b = bulmacalar[idx];
      if (!b) break;
      const cx = KENAR + (j % sutun) * hucreG + hucreG / 2;
      const ust = alanUst - Math.floor(j / sutun) * hucreY - 6;
      const x = cx - kenar / 2;
      const baslik = m.bulmaca(idx + 1);
      sayfa.drawText(baslik, { x, y: ust - 12, size: 12, font: f.kalin, color: LACIVERT });
      // Çözünce boyanacak büyük yıldız
      const yx = x + f.kalin.widthOfTextAtSize(baslik, 12) + 14;
      yildizCiz(sayfa, yx, ust - 8, 9, false);
      const y = yildiz(b);
      for (let k = 0; k < 3; k++) yildizCiz(sayfa, x + kenar - 40 + k * 15, ust - 8, 6, k < y);
      izgaraCiz(sayfa, x, ust - 22, kenar, b, f, false);
    }
    altBilgi(sayfa, f, s + 1, toplam, m.altCocuk);
  }

  // Cevap anahtarı
  for (let s = 0; s < cevapSayfasi; s++) {
    const sayfa = pdf.addPage([A4.g, A4.y]);
    ustBilgi(sayfa, f, boyut, m.cevap, m);
    sayfa.drawText(m.cevapCocuk, { x: KENAR, y: A4.y - KENAR - 78, size: 11, font: f.normal, color: SOLUK });
    const sutun = boyut === 4 ? 4 : boyut === 6 ? 3 : 2, satir = cevapBasina / sutun;
    const alanUst = A4.y - KENAR - 98, alanAlt = 50;
    const hucreG = (A4.g - 2 * KENAR) / sutun, hucreY = (alanUst - alanAlt) / satir;
    const kenar = Math.min(hucreG - 26, hucreY - 26);
    for (let j = 0; j < cevapBasina; j++) {
      const idx = s * cevapBasina + j;
      const b = bulmacalar[idx];
      if (!b) break;
      const x = KENAR + (j % sutun) * hucreG + (hucreG - kenar) / 2;
      const ust = alanUst - Math.floor(j / sutun) * hucreY;
      sayfa.drawText(`${idx + 1}`, { x, y: ust - 11, size: 10, font: f.kalin, color: LACIVERT });
      izgaraCiz(sayfa, x, ust - 16, kenar, b, f, true);
    }
    altBilgi(sayfa, f, sayfaSayisi + s + 1, toplam, m.altCevapCocuk);
  }
  return pdf.save();
}

// ---------------------------------------------------------------------------
// Her yaş için 9×9 sudoku PDF'i (Kolay → Usta): sayfa başına 4 bulmaca, sonda cevap anahtarı

export const PDF_SEVIYELERI = ['kolay', 'orta', 'zor', 'uzman', 'usta'] as const;
export type PdfSeviye = (typeof PDF_SEVIYELERI)[number];
export const PDF_SEVIYE_AD: Record<PdfSeviye, string> = { kolay: 'Kolay', orta: 'Orta', zor: 'Zor', uzman: 'Uzman', usta: 'Usta' };

/** PDF metinleri: dil başına */
interface PdfMetni {
  yerel: string;
  cocukBaslik: (b: number) => string; buyukCocuk: string; cocukKonu: string;
  rakamlar: (b: number) => string; adTarih: string; talimatCocuk: (r: string) => string; bulmaca: (k: number) => string;
  altCocuk: string; cevap: string; cevapCocuk: string; altCevapCocuk: string;
  seviyeAd: Record<PdfSeviye, string>; seviyeBaslik: (ad: string) => string; seviyeKonu: (ad: string) => string; sudoku: (ad: string) => string;
  talimat: string; sure: string; altSeviye: string; cevapSeviye: string; altCevap: string;
}
const PDF_METIN: Record<PdfDili, PdfMetni> = {
  tr: {
    yerel: 'tr-TR',
    cocukBaslik: (b) => `Çocuklar için ${b}×${b} sudoku`, buyukCocuk: 'Büyük çocuklar için 9×9 sudoku', cocukKonu: 'Yazdırılabilir çocuk sudokusu',
    rakamlar: (b) => (b === 4 ? '1, 2, 3 ve 4' : b === 6 ? '1, 2, 3, 4, 5 ve 6' : '1’den 9’a kadar bütün'),
    adTarih: 'Adın: ______________________          Tarih: ______________',
    talimatCocuk: (r) => `Her satıra, her sütuna ve kalın çizgili her kutuya ${r} rakamlarını birer kez yaz.`,
    bulmaca: (k) => `Bulmaca ${k}`,
    altCocuk: 'mavisudoku.com  ·  Çözünce büyük yıldızı boya  ·  Küçük yıldızlar zorluk  ·  Cevaplar sonda',
    cevap: 'Cevap anahtarı', cevapCocuk: 'Mavi rakamlar çocuğun yazması gereken rakamlardır.', altCevapCocuk: 'mavisudoku.com  ·  Daha fazla bulmaca için siteyi ziyaret edin',
    seviyeAd: { kolay: 'Kolay', orta: 'Orta', zor: 'Zor', uzman: 'Uzman', usta: 'Usta' },
    seviyeBaslik: (ad) => `${ad} sudoku (yazdırılabilir)`, seviyeKonu: (ad) => `${ad} seviye yazdırılabilir sudoku, cevap anahtarlı`, sudoku: (ad) => `${ad} sudoku`,
    talimat: 'Her satıra, her sütuna ve her 3×3 kutuya 1’den 9’a kadar rakamları birer kez yaz.', sure: 'Süre: ________',
    altSeviye: 'mavisudoku.com  ·  Ekranda oynamak ve süreni sıralamada görmek için siteyi ziyaret et  ·  Cevaplar sonda',
    cevapSeviye: 'Mavi rakamlar boş hücrelere gelen rakamlardır.', altCevap: 'mavisudoku.com  ·  Her gün yeni bulmacalar',
  },
  es: {
    yerel: 'es-ES',
    cocukBaslik: (b) => `Sudoku ${b}×${b} para niños`, buyukCocuk: 'Sudoku 9×9 para niños mayores', cocukKonu: 'Sudoku para niños para imprimir',
    rakamlar: (b) => (b === 4 ? 'los números 1, 2, 3 y 4' : b === 6 ? 'los números 1, 2, 3, 4, 5 y 6' : 'todos los números del 1 al 9'),
    adTarih: 'Nombre: ______________________          Fecha: ______________',
    talimatCocuk: (r) => `Escribe ${r} una sola vez en cada fila, en cada columna y en cada caja de borde grueso.`,
    bulmaca: (k) => `Sudoku ${k}`,
    altCocuk: 'mavisudoku.com  ·  Al terminar, colorea la estrella grande  ·  Las estrellas pequeñas indican la dificultad  ·  Soluciones al final',
    cevap: 'Soluciones', cevapCocuk: 'Los números azules son los que tiene que escribir el niño.', altCevapCocuk: 'mavisudoku.com  ·  Más sudokus en la web',
    seviyeAd: { kolay: 'Fácil', orta: 'Medio', zor: 'Difícil', uzman: 'Experto', usta: 'Maestro' },
    seviyeBaslik: (ad) => `Sudoku ${ad.toLowerCase()} para imprimir`, seviyeKonu: (ad) => `Sudoku nivel ${ad.toLowerCase()} para imprimir, con soluciones`, sudoku: (ad) => `Sudoku ${ad.toLowerCase()}`,
    talimat: 'Escribe los números del 1 al 9 una sola vez en cada fila, en cada columna y en cada caja de 3×3.', sure: 'Tiempo: ________',
    altSeviye: 'mavisudoku.com  ·  Juega en pantalla y compara tu tiempo en la clasificación  ·  Soluciones al final',
    cevapSeviye: 'Los números azules son los que van en las casillas vacías.', altCevap: 'mavisudoku.com  ·  Sudokus nuevos cada día',
  },
  en: {
    yerel: 'en-US',
    cocukBaslik: (b) => `${b}×${b} sudoku for kids`, buyukCocuk: '9×9 sudoku for older kids', cocukKonu: 'Printable sudoku for kids',
    rakamlar: (b) => (b === 4 ? 'the numbers 1, 2, 3 and 4' : b === 6 ? 'the numbers 1, 2, 3, 4, 5 and 6' : 'every number from 1 to 9'),
    adTarih: 'Name: ______________________          Date: ______________',
    talimatCocuk: (r) => `Write ${r} just once in every row, every column and every box with a thick border.`,
    bulmaca: (k) => `Sudoku ${k}`,
    altCocuk: 'mavisudoku.com  ·  When you finish, color in the big star  ·  Small stars show the difficulty  ·  Answers at the end',
    cevap: 'Answers', cevapCocuk: 'The blue numbers are the ones the child writes in.', altCevapCocuk: 'mavisudoku.com  ·  More sudoku online',
    seviyeAd: { kolay: 'Easy', orta: 'Medium', zor: 'Hard', uzman: 'Expert', usta: 'Master' },
    seviyeBaslik: (ad) => `Printable ${ad.toLowerCase()} sudoku`, seviyeKonu: (ad) => `Printable ${ad.toLowerCase()} sudoku with answers`, sudoku: (ad) => `${ad} sudoku`,
    talimat: 'Write the numbers 1 to 9 just once in every row, every column and every 3×3 box.', sure: 'Time: ________',
    altSeviye: 'mavisudoku.com  ·  Play on screen and compare your time on the leaderboard  ·  Answers at the end',
    cevapSeviye: 'The blue numbers are the ones that go in the empty cells.', altCevap: 'mavisudoku.com  ·  New sudoku every day',
  },
  pt: {
    yerel: 'pt-BR',
    cocukBaslik: (b) => `Sudoku ${b}×${b} infantil`, buyukCocuk: 'Sudoku 9×9 para crianças maiores', cocukKonu: 'Sudoku infantil para imprimir',
    rakamlar: (b) => (b === 4 ? 'os números 1, 2, 3 e 4' : b === 6 ? 'os números 1, 2, 3, 4, 5 e 6' : 'todos os números de 1 a 9'),
    adTarih: 'Nome: ______________________          Data: ______________',
    talimatCocuk: (r) => `Escreva ${r} uma só vez em cada linha, em cada coluna e em cada quadrado de borda grossa.`,
    bulmaca: (k) => `Sudoku ${k}`,
    altCocuk: 'mavisudoku.com  ·  Ao terminar, pinte a estrela grande  ·  As estrelas pequenas mostram a dificuldade  ·  Respostas no final',
    cevap: 'Respostas', cevapCocuk: 'Os números azuis são os que a criança precisa escrever.', altCevapCocuk: 'mavisudoku.com  ·  Mais sudokus no site',
    seviyeAd: { kolay: 'Fácil', orta: 'Médio', zor: 'Difícil', uzman: 'Especialista', usta: 'Mestre' },
    seviyeBaslik: (ad) => `Sudoku ${ad.toLowerCase()} para imprimir`, seviyeKonu: (ad) => `Sudoku nível ${ad.toLowerCase()} para imprimir, com respostas`, sudoku: (ad) => `Sudoku ${ad.toLowerCase()}`,
    talimat: 'Escreva os números de 1 a 9 uma só vez em cada linha, em cada coluna e em cada quadrado 3×3.', sure: 'Tempo: ________',
    altSeviye: 'mavisudoku.com  ·  Jogue na tela e compare seu tempo no ranking  ·  Respostas no final',
    cevapSeviye: 'Os números azuis são os que vão nas casas vazias.', altCevap: 'mavisudoku.com  ·  Sudokus novos todo dia',
  },
  it: {
    yerel: 'it-IT',
    cocukBaslik: (b) => `Sudoku ${b}×${b} per bambini`, buyukCocuk: 'Sudoku 9×9 per bambini più grandi', cocukKonu: 'Sudoku per bambini da stampare',
    rakamlar: (b) => (b === 4 ? 'i numeri 1, 2, 3 e 4' : b === 6 ? 'i numeri 1, 2, 3, 4, 5 e 6' : 'tutti i numeri da 1 a 9'),
    adTarih: 'Nome: ______________________          Data: ______________',
    talimatCocuk: (r) => `Scrivi ${r} una sola volta in ogni riga, in ogni colonna e in ogni riquadro dal bordo spesso.`,
    bulmaca: (k) => `Sudoku ${k}`,
    altCocuk: 'mavisudoku.com  ·  Quando hai finito, colora la stella grande  ·  Le stelline indicano la difficoltà  ·  Soluzioni alla fine',
    cevap: 'Soluzioni', cevapCocuk: 'I numeri blu sono quelli che il bambino deve scrivere.', altCevapCocuk: 'mavisudoku.com  ·  Altri sudoku sul sito',
    seviyeAd: { kolay: 'Facile', orta: 'Medio', zor: 'Difficile', uzman: 'Esperto', usta: 'Maestro' },
    seviyeBaslik: (ad) => `Sudoku ${ad.toLowerCase()} da stampare`, seviyeKonu: (ad) => `Sudoku di livello ${ad.toLowerCase()} da stampare, con soluzioni`, sudoku: (ad) => `Sudoku ${ad.toLowerCase()}`,
    talimat: 'Scrivi i numeri da 1 a 9 una sola volta in ogni riga, in ogni colonna e in ogni riquadro 3×3.', sure: 'Tempo: ________',
    altSeviye: 'mavisudoku.com  ·  Gioca sullo schermo e confronta il tuo tempo in classifica  ·  Soluzioni alla fine',
    cevapSeviye: 'I numeri blu sono quelli che vanno nelle caselle vuote.', altCevap: 'mavisudoku.com  ·  Nuovi sudoku ogni giorno',
  },
  de: {
    yerel: 'de-DE',
    cocukBaslik: (b) => `${b}×${b}-Sudoku für Kinder`, buyukCocuk: '9×9-Sudoku für größere Kinder', cocukKonu: 'Sudoku für Kinder zum Ausdrucken',
    rakamlar: (b) => (b === 4 ? 'die Zahlen 1, 2, 3 und 4' : b === 6 ? 'die Zahlen 1, 2, 3, 4, 5 und 6' : 'alle Zahlen von 1 bis 9'),
    adTarih: 'Name: ______________________          Datum: ______________',
    talimatCocuk: (r) => `Schreibe ${r} genau einmal in jede Zeile, jede Spalte und jeden Block mit dickem Rand.`,
    bulmaca: (k) => `Sudoku ${k}`,
    altCocuk: 'mavisudoku.com  ·  Wenn du fertig bist, male den großen Stern aus  ·  Die kleinen Sterne zeigen die Schwierigkeit  ·  Lösungen am Ende',
    cevap: 'Lösungen', cevapCocuk: 'Die blauen Zahlen sind die, die das Kind einträgt.', altCevapCocuk: 'mavisudoku.com  ·  Mehr Sudoku online',
    seviyeAd: { kolay: 'Leicht', orta: 'Mittel', zor: 'Schwer', uzman: 'Experte', usta: 'Meister' },
    seviyeBaslik: (ad) => `Sudoku ${ad} zum Ausdrucken`, seviyeKonu: (ad) => `Sudoku ${ad} zum Ausdrucken, mit Lösungen`, sudoku: (ad) => `Sudoku ${ad}`,
    talimat: 'Schreibe die Zahlen 1 bis 9 genau einmal in jede Zeile, jede Spalte und jeden 3×3-Block.', sure: 'Zeit: ________',
    altSeviye: 'mavisudoku.com  ·  Spiele am Bildschirm und vergleiche deine Zeit in der Rangliste  ·  Lösungen am Ende',
    cevapSeviye: 'Die blauen Zahlen gehören in die leeren Felder.', altCevap: 'mavisudoku.com  ·  Jeden Tag neue Sudokus',
  },
  fr: {
    yerel: 'fr-FR',
    cocukBaslik: (b) => `Sudoku ${b}×${b} pour enfants`, buyukCocuk: 'Sudoku 9×9 pour les plus grands', cocukKonu: 'Sudoku pour enfants à imprimer',
    rakamlar: (b) => (b === 4 ? 'les chiffres 1, 2, 3 et 4' : b === 6 ? 'les chiffres 1, 2, 3, 4, 5 et 6' : 'tous les chiffres de 1 à 9'),
    adTarih: 'Nom : ______________________          Date : ______________',
    talimatCocuk: (r) => `Écris ${r} une seule fois dans chaque ligne, chaque colonne et chaque bloc au bord épais.`,
    bulmaca: (k) => `Sudoku ${k}`,
    altCocuk: 'mavisudoku.com  ·  Quand tu as fini, colorie la grande étoile  ·  Les petites étoiles indiquent la difficulté  ·  Solutions à la fin',
    cevap: 'Solutions', cevapCocuk: 'Les chiffres bleus sont ceux que l’enfant doit écrire.', altCevapCocuk: 'mavisudoku.com  ·  Plus de sudokus en ligne',
    seviyeAd: { kolay: 'Facile', orta: 'Moyen', zor: 'Difficile', uzman: 'Expert', usta: 'Maître' },
    seviyeBaslik: (ad) => `Sudoku ${ad.toLowerCase()} à imprimer`, seviyeKonu: (ad) => `Sudoku niveau ${ad.toLowerCase()} à imprimer, avec solutions`, sudoku: (ad) => `Sudoku ${ad.toLowerCase()}`,
    talimat: 'Écris les chiffres de 1 à 9 une seule fois dans chaque ligne, chaque colonne et chaque bloc 3×3.', sure: 'Temps : ________',
    altSeviye: 'mavisudoku.com  ·  Joue à l’écran et compare ton temps au classement  ·  Solutions à la fin',
    cevapSeviye: 'Les chiffres bleus sont ceux qui vont dans les cases vides.', altCevap: 'mavisudoku.com  ·  De nouveaux sudokus chaque jour',
  },
};

export type PdfDili = 'tr' | 'es' | 'en' | 'pt' | 'it' | 'de' | 'fr';
const PDF_DILLERI: readonly string[] = ['tr', 'es', 'en', 'pt', 'it', 'de', 'fr'];
export const pdfDiliMi = (x: string | null): x is PdfDili => !!x && PDF_DILLERI.includes(x);

export const pdfSeviyeMi = (s: string | null): s is PdfSeviye => !!s && (PDF_SEVIYELERI as readonly string[]).includes(s);
export const SEVIYE_PDF_EN_FAZLA = 12;

/** Aynı tohum ve seviye her zaman aynı bulmacaları verir; çok ipuçlu olandan aza sıralanır */
export function seviyeBulmacalari(seviye: PdfSeviye, adet: number, tohum: number): CocukBulmaca[] {
  const gorulen = new Set<string>();
  const liste: CocukBulmaca[] = [];
  for (let k = 0; liste.length < adet && k < adet * 20; k++) {
    const b = bulmacaUret(seviye, (tohum + k * 104729) >>> 0);
    if (!b || gorulen.has(b.bulmaca)) continue;
    gorulen.add(b.bulmaca);
    liste.push({ bulmaca: b.bulmaca, cozum: b.cozum, ipucu: b.ipucuSayisi });
  }
  return liste.sort((a, b) => b.ipucu - a.ipucu);
}

export async function seviyePdf(ayar: { seviye: PdfSeviye; adet: number; tohum: number; dil?: PdfDili }): Promise<Uint8Array> {
  const m = PDF_METIN[ayar.dil ?? 'tr'];
  const ad = m.seviyeAd[ayar.seviye];
  const adet = Math.min(SEVIYE_PDF_EN_FAZLA, Math.max(1, Math.floor(ayar.adet) || 1));
  const bulmacalar = seviyeBulmacalari(ayar.seviye, adet, ayar.tohum);
  const basina = 4, cevapBasina = 6;
  const sayfaSayisi = Math.ceil(bulmacalar.length / basina);
  const cevapSayfasi = Math.ceil(bulmacalar.length / cevapBasina);
  const toplam = sayfaSayisi + cevapSayfasi;

  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const ham = fontlar();
  const f = { normal: await pdf.embedFont(ham.normal, { subset: true }), kalin: await pdf.embedFont(ham.kalin, { subset: true }) };
  pdf.setTitle(`MaviSudoku · ${m.seviyeBaslik(ad)}`);
  pdf.setAuthor('MaviSudoku');
  pdf.setSubject(m.seviyeKonu(ad));
  pdf.setLanguage(m.yerel);
  pdf.setCreator('mavisudoku.com');
  const sag = `${m.sudoku(ad)} · 9×9`;

  for (let s = 0; s < sayfaSayisi; s++) {
    const sayfa = pdf.addPage([A4.g, A4.y]);
    ustBilgi(sayfa, f, sag, m.sudoku(ad), m);
    sayfa.drawText(m.talimat, { x: KENAR, y: A4.y - KENAR - 78, size: 10.5, font: f.normal, color: SOLUK, maxWidth: A4.g - 2 * KENAR });
    const sutun = 2, satir = 2;
    const alanUst = A4.y - KENAR - 100, alanAlt = 56;
    const hucreG = (A4.g - 2 * KENAR) / sutun, hucreY = (alanUst - alanAlt) / satir;
    const kenar = Math.min(hucreG - 24, hucreY - 34);
    for (let j = 0; j < basina; j++) {
      const idx = s * basina + j;
      const b = bulmacalar[idx];
      if (!b) break;
      const x = KENAR + (j % sutun) * hucreG + (hucreG - kenar) / 2;
      const ust = alanUst - Math.floor(j / sutun) * hucreY - 4;
      sayfa.drawText(m.bulmaca(idx + 1), { x, y: ust - 12, size: 11.5, font: f.kalin, color: LACIVERT });
      const sure = m.sure;
      sayfa.drawText(sure, { x: x + kenar - f.normal.widthOfTextAtSize(sure, 10), y: ust - 12, size: 10, font: f.normal, color: SOLUK });
      izgaraCiz(sayfa, x, ust - 20, kenar, b, f, false);
    }
    altBilgi(sayfa, f, s + 1, toplam, m.altSeviye);
  }
  for (let s = 0; s < cevapSayfasi; s++) {
    const sayfa = pdf.addPage([A4.g, A4.y]);
    ustBilgi(sayfa, f, sag, m.cevap, m);
    sayfa.drawText(m.cevapSeviye, { x: KENAR, y: A4.y - KENAR - 78, size: 10.5, font: f.normal, color: SOLUK });
    const sutun = 2, satir = 3;
    const alanUst = A4.y - KENAR - 98, alanAlt = 50;
    const hucreG = (A4.g - 2 * KENAR) / sutun, hucreY = (alanUst - alanAlt) / satir;
    const kenar = Math.min(hucreG - 26, hucreY - 26);
    for (let j = 0; j < cevapBasina; j++) {
      const idx = s * cevapBasina + j;
      const b = bulmacalar[idx];
      if (!b) break;
      const x = KENAR + (j % sutun) * hucreG + (hucreG - kenar) / 2;
      const ust = alanUst - Math.floor(j / sutun) * hucreY;
      sayfa.drawText(`${idx + 1}`, { x, y: ust - 11, size: 10, font: f.kalin, color: LACIVERT });
      izgaraCiz(sayfa, x, ust - 16, kenar, b, f, true);
    }
    altBilgi(sayfa, f, sayfaSayisi + s + 1, toplam, m.altCevap);
  }
  return pdf.save();
}
