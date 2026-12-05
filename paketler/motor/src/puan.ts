/**
 * Canlı puan: oyuncunun hamle kaydından adım adım hesaplanır. Oyun ekranı her girişte aynı fonksiyonla
 * puanı gösterir; sunucu bitişte aynı kayıttan yeniden hesaplar (ekranda görülen = kaydedilen).
 *
 * - Doğru rakam: hücre puanı × hız çarpanı (hedef süreye göre 0,5–2)
 * - Satır / sütun / kutu tamamlanınca bonus; bulmaca bitince bitiş bonusu
 * - Hata: ceza. İpucuyla açılan hücre puan getirmez, ayrıca ceza yer.
 * - Toplam en az taban puanın %10'u kadardır.
 * Hamle: [zaman (ms), hücre, rakam]; hücre -1 = "baştan başla" (tahta sıfırlanır).
 */
import { SEVIYELER, type SeviyeId } from './seviyeler.ts';
import { duzen, type Boyut } from './izgara.ts';

/** Puanlar tabanın bu katıyla gösterilir (ör. Kolay'da bir hücre ~+37) */
export const PUAN_OLCEK = 10;

export type Hamle = [number, number, number];
export interface PuanAdimi { hucre: number; puan: number; tur: 'dogru' | 'hata' | 'ipucu' | 'birim' | 'bitis' }
/** toplam: kaydedilen puan (en az %10); ham: oyun sırasında gösterilen ara toplam (0'ın altına inmez) */
export interface CanliPuanSonucu { toplam: number; ham: number; hata: number; ipucu: number; adimlar: PuanAdimi[]; bitti: boolean }

export interface CanliPuanGirdisi {
  seviye: SeviyeId;
  /** '0' boş hücre */
  bulmaca: string;
  cozum: string;
  hamleler: Hamle[];
  /** İpucuyla açılan hücreler */
  ipuclari?: number[];
}

export function canliPuan(g: CanliPuanGirdisi): CanliPuanSonucu {
  const s = SEVIYELER[g.seviye];
  const taban = s.taban * PUAN_OLCEK;
  const n = Math.round(Math.sqrt(g.bulmaca.length)) as Boyut;
  const d = duzen(n);
  const bos = [...g.bulmaca].filter((c) => c === '0').length || 1;
  const hucrePuani = (taban * 1.6) / bos;
  const birimBonusu = Math.round((taban * 0.8) / d.birimler.length);
  const bitisBonusu = Math.round(taban * 0.3);
  // Cezalar ortalama hücre puanına göre: hata ¼ hücre, ipucu ½ hücre (o hücre ayrıca puan getirmez).
  // Çocuklara yönelik Mini seviyelerde ceza yok.
  const mini = g.seviye === 'mini4' || g.seviye === 'mini6';
  const hataCezasi = mini ? 0 : Math.round(hucrePuani * 0.25);
  const ipucuCezasi = mini ? 0 : Math.round(hucrePuani * 0.5);
  const hedefHucreMs = (s.hedefSaniye * 1000) / bos;
  const ipuclari = new Set(g.ipuclari ?? []);

  const cozum = [...g.cozum].map(Number);
  const deger = [...g.bulmaca].map(Number);
  const dogruMu = (k: number) => deger[k] === cozum[k];
  const birimTamam = d.birimler.map((b) => b.every(dogruMu));
  const adimlar: PuanAdimi[] = [];
  let toplam = 0, hata = 0, ipucu = 0, onceki: number | null = null, bitti = false;

  for (const [t, i, v] of g.hamleler) {
    if (i === -2) { onceki = t; continue; } // duraklatmadan dönüş / sayfaya yeniden giriş: hız saati sıfırlanır
    if (i === -1) { // baştan başla
      for (let k = 0; k < deger.length; k++) deger[k] = Number(g.bulmaca[k]);
      d.birimler.forEach((b, k) => { birimTamam[k] = b.every(dogruMu); });
      onceki = t; continue;
    }
    if (i < 0 || i >= deger.length || g.bulmaca[i] !== '0' || bitti) continue;
    const dt = onceki === null ? hedefHucreMs : Math.max(1, t - onceki);
    onceki = t;
    if (v !== cozum[i]) {
      hata++; deger[i] = v;
      // Puan sıfırın altına inmez: ceza en fazla eldeki puan kadar düşer (borç birikmez, sonraki doğrular hemen görünür)
      const c = Math.min(toplam, hataCezasi);
      adimlar.push({ hucre: i, puan: c ? -c : 0, tur: 'hata' }); toplam -= c;
      continue;
    }
    if (deger[i] === v) continue; // zaten doğruydu
    deger[i] = v;
    if (ipuclari.has(i)) {
      ipucu++;
      const c = Math.min(toplam, ipucuCezasi);
      adimlar.push({ hucre: i, puan: c ? -c : 0, tur: 'ipucu' }); toplam -= c;
    } else {
      const carpan = Math.min(2, Math.max(0.5, hedefHucreMs / dt));
      const p = Math.round(hucrePuani * carpan);
      adimlar.push({ hucre: i, puan: p, tur: 'dogru' }); toplam += p;
    }
    // Yeni tamamlanan birimler
    let yeni = 0;
    d.birimler.forEach((b, k) => { if (!birimTamam[k] && b.includes(i) && b.every(dogruMu)) { birimTamam[k] = true; yeni++; } });
    if (yeni) { adimlar.push({ hucre: i, puan: yeni * birimBonusu, tur: 'birim' }); toplam += yeni * birimBonusu; }
    if (deger.every((x, k) => x === cozum[k])) {
      bitti = true;
      adimlar.push({ hucre: i, puan: bitisBonusu, tur: 'bitis' }); toplam += bitisBonusu;
    }
  }
  return { toplam: Math.max(Math.round(taban * 0.1), toplam), ham: Math.max(0, toplam), hata, ipucu, adimlar, bitti };
}
