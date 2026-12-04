/**
 * PDF'ler için dedektif Kare: MaviSudoku maskotunun şapkalı, büyüteçli hâli (vektör, baskıda net).
 * Çizim 120×140'lık bir kutuda tasarlandı; (x, y) kutunun SOL ÜST köşesidir (PDF koordinatı), boy = kutu genişliği.
 * Pozlar: buyutec (büyüteçle bakar), selam (el sallar, büyüteç diğer elde), kutlama (kollar yukarıda, yıldızlar).
 */
import { rgb, LineCapStyle, type PDFPage, type Color } from 'pdf-lib';

export type DedektifPoz = 'buyutec' | 'selam' | 'kutlama';

const hex = (h: string): Color => { const n = parseInt(h.slice(1), 16); return rgb((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };
const R = {
  koyu: hex('#0B2545'), mavi: hex('#2F7BF5'), mavi2: hex('#3485FA'), mavi3: hex('#2A6FE0'), ayak: hex('#1D5FD1'),
  yanak: hex('#FF9DB4'), beyaz: hex('#FFFFFF'), sapka: hex('#B9783F'), sapkaKoyu: hex('#8A5527'), bant: hex('#5E3A1A'),
  cam: hex('#CFE6FF'), sap: hex('#7A4A22'), sari: hex('#FFC93D'), golge: hex('#0B2545'),
};

export function dedektifKare(sayfa: PDFPage, x: number, y: number, boy: number, poz: DedektifPoz = 'buyutec') {
  const s = boy / 120;
  // Tasarım koordinatı (sol üst 0,0; y aşağı) → PDF
  const oy = 10; // şapka için üstte pay
  const X = (v: number) => x + v * s, Y = (v: number) => y - (v + oy) * s;
  const yol = (d: string, o: { dolgu?: Color; cizgi?: Color; kalin?: number; saydam?: number }) =>
    sayfa.drawSvgPath(d, {
      x, y: y - oy * s, scale: s,
      color: o.dolgu, opacity: o.saydam, borderColor: o.cizgi, borderWidth: o.cizgi ? (o.kalin ?? 1) * s : undefined,
      borderOpacity: o.saydam, borderLineCap: LineCapStyle.Round,
    });
  const elips = (cx: number, cy: number, rx: number, ry: number, renk: Color, saydam?: number) =>
    sayfa.drawEllipse({ x: X(cx), y: Y(cy), xScale: rx * s, yScale: ry * s, color: renk, opacity: saydam });
  const kol = (d: string) => yol(d, { cizgi: R.mavi, kalin: 9 });

  // Gölge ve ayaklar
  elips(60, 124, 34, 5, R.golge, 0.12);
  elips(44, 110, 10, 6, R.ayak);
  elips(76, 110, 10, 6, R.ayak);

  // Kollar (gövdenin arkasında kalan kısımlar)
  const solKol = poz === 'kutlama' ? 'M22 60 Q8 46 12 30' : 'M22 70 Q9 78 13 92';
  const sagKol = poz === 'buyutec' ? 'M98 70 Q114 66 110 48' : poz === 'selam' || poz === 'kutlama' ? 'M98 60 Q112 46 108 30' : 'M98 70 Q111 78 107 92';
  kol(solKol); kol(sagKol);

  // Gövde
  yol('M44 18 H76 Q102 18 102 44 V82 Q102 108 76 108 H44 Q18 108 18 82 V44 Q18 18 44 18 Z', { dolgu: R.mavi });
  yol('M18 62 H102 V82 Q102 108 76 108 H44 Q18 108 18 82 Z', { dolgu: R.mavi3 });
  yol('M44 18 H76 Q102 18 102 44 V78 H18 V44 Q18 18 44 18 Z', { dolgu: R.mavi2 });
  yol('M46 24V102M74 24V102M24 47H96M24 78H96', { cizgi: R.beyaz, kalin: 2, saydam: 0.18 });

  // Yanaklar, gözler
  elips(34, 74, 7, 4.5, R.yanak, 0.8);
  elips(86, 74, 7, 4.5, R.yanak, 0.8);
  elips(45, 55, 11, 13, R.beyaz);
  elips(75, 55, 11, 13, R.beyaz);
  const bak = poz === 'buyutec' ? 3 : 1; // büyüteçle bakarken gözler sağa kayar
  elips(45 + bak, 57, 6.5, 6.5, R.koyu);
  elips(75 + bak, 57, 6.5, 6.5, R.koyu);
  elips(47 + bak, 54, 2.2, 2.2, R.beyaz);
  elips(77 + bak, 54, 2.2, 2.2, R.beyaz);

  // Ağız
  if (poz === 'kutlama') {
    yol('M48 73 Q60 92 72 73 Z', { dolgu: R.koyu });
    yol('M53 82 Q60 88 67 82 Q60 79 53 82 Z', { dolgu: R.yanak });
  } else if (poz === 'buyutec') {
    yol('M52 75 Q60 83 68 75', { cizgi: R.koyu, kalin: 3.5 }); // meraklı gülümseme
  } else {
    yol('M49 74 Q60 85 71 74', { cizgi: R.koyu, kalin: 3.5 });
  }

  // Dedektif şapkası (kulaklıklı kasket)
  yol('M24 30 Q24 2 60 0 Q96 2 96 30 Z', { dolgu: R.sapka });
  yol('M60 0 Q58 14 60 30 M40 6 Q36 18 38 30 M80 6 Q84 18 82 30', { cizgi: R.sapkaKoyu, kalin: 1.6 });
  yol('M20 28 Q60 20 100 28 L101 35 Q60 27 19 35 Z', { dolgu: R.bant });
  yol('M26 34 Q20 44 26 50 Q30 44 32 35 Z', { dolgu: R.sapka }); // sol kulaklık
  yol('M94 34 Q100 44 94 50 Q90 44 88 35 Z', { dolgu: R.sapka }); // sağ kulaklık
  yol('M58 -1 Q60 -7 64 -4 Q61 -2 62 1 Z', { dolgu: R.bant }); // tepe fiyonk
  yol('M98 30 Q112 30 116 37 Q106 36 100 34 Z', { dolgu: R.sapkaKoyu }); // siper

  // Büyüteç
  const buyutec = (cx: number, cy: number, r: number, sapX: number, sapY: number) => {
    yol(`M${cx} ${cy} L${sapX} ${sapY}`, { cizgi: R.sap, kalin: r * 0.5 });
    elips(cx, cy, r, r, R.cam, 0.9);
    yol(`M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`, { cizgi: R.sap, kalin: r * 0.28 });
    yol(`M${cx - r * 0.5} ${cy - r * 0.2} Q${cx - r * 0.45} ${cy - r * 0.55} ${cx - r * 0.1} ${cy - r * 0.6}`, { cizgi: R.beyaz, kalin: r * 0.16 });
  };
  if (poz === 'buyutec') buyutec(100, 42, 14, 110, 60);
  else if (poz === 'selam') buyutec(10, 104, 9, 14, 92);

  // Kutlama yıldızları
  if (poz === 'kutlama') {
    yol('M10 14l2.4 5 5.4.7-4 3.7 1 5.3-4.8-2.6-4.8 2.6 1-5.3-4-3.7 5.4-.7z', { dolgu: R.sari });
    yol('M110 6l2 4.2 4.6.6-3.4 3.1.9 4.5-4.1-2.2-4.1 2.2.9-4.5-3.4-3.1 4.6-.6z', { dolgu: R.sari });
    elips(116, 44, 3, 3, R.sari);
    elips(4, 46, 2.5, 2.5, R.sari);
  }
}

/** Sayfa sırasına göre poz (her sayfada farklı) */
export const pozSirasi: DedektifPoz[] = ['buyutec', 'selam', 'kutlama'];
