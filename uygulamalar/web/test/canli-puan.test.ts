/** Canlı puan: hız, hata, ipucu, birim bonusu, baştan başla; sunucu aynı kayıttan aynı puanı üretir */
process.env.MS_DB = 'bellek';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canliPuan, bulmacaUret, type Hamle } from '@mavisudoku/motor';

const b = bulmacaUret('kolay', 4242)!;
const boslar = [...b.bulmaca].map((c, i) => (c === '0' ? i : -1)).filter((i) => i >= 0);
const coz = (aralikMs: number, ekle: (h: Hamle[], t: number, k: number) => void = () => {}) => {
  const h: Hamle[] = []; let t = 1_000_000;
  boslar.forEach((i, k) => { ekle(h, t, k); t += aralikMs; h.push([t, i, Number(b.cozum[i])]); });
  return h;
};

test('hızlı çözen daha çok puan alır; birim ve bitiş bonusu gelir', () => {
  const hizli = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: coz(3000) });
  const yavas = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: coz(30000) });
  assert.ok(hizli.bitti && yavas.bitti);
  assert.ok(hizli.toplam > yavas.toplam, `${hizli.toplam} > ${yavas.toplam}`);
  assert.equal(hizli.adimlar.filter((a) => a.tur === 'bitis').length, 1);
  assert.ok(hizli.adimlar.some((a) => a.tur === 'birim'));
});

test('hata ve ipucu puanı düşürür; ipucu hücresi puan getirmez', () => {
  const temiz = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: coz(8000) });
  const hatali = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum,
    hamleler: coz(8000, (h, t, k) => { if (k === 3) h.push([t + 1000, boslar[3], (Number(b.cozum[boslar[3]]) % 9) + 1]); }) });
  const ipuclu = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: coz(8000), ipuclari: [boslar[5]] });
  assert.equal(hatali.hata, 1); assert.equal(ipuclu.ipucu, 1);
  assert.ok(temiz.toplam > hatali.toplam && temiz.toplam > ipuclu.toplam);
  assert.equal(ipuclu.adimlar.find((a) => a.hucre === boslar[5] && a.tur !== 'birim' && a.tur !== 'bitis')!.tur, 'ipucu');
});

test('baştan başla (-1) tahtayı sıfırlar; yeniden girilen doğrular puan getirir', () => {
  const h = coz(5000).slice(0, 10);
  h.push([h[9][0] + 1000, -1, 0]);
  const once = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: h });
  h.push([h[10][0] + 5000, boslar[0], Number(b.cozum[boslar[0]])]);
  const sonra = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: h });
  assert.ok(sonra.ham > once.ham);
});

test('puan sıfırın altına inmez: hata ve ipuçlarından sonra ilk doğru rakam hemen puan kazandırır', () => {
  const b = bulmacaUret('ekstrem', 7)!;
  const bos = [...b.bulmaca].map((c, i) => (c === '0' ? i : -1)).filter((i) => i >= 0);
  const yanlis = (i: number) => (Number(b.cozum[i]) % 9) + 1;
  const ip = bos.slice(0, 3);
  const h: Hamle[] = [[1000, bos[3], yanlis(bos[3])], ...ip.map((i, k) => [2000 + k * 1000, i, Number(b.cozum[i])] as Hamle)];
  const once = canliPuan({ seviye: 'ekstrem', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: h, ipuclari: ip });
  assert.equal(once.ham, 0);
  assert.ok(once.adimlar.every((a) => a.puan === 0 || a.tur === 'dogru'), 'eldeki puan yokken ceza düşülmez');
  const sonra = canliPuan({ seviye: 'ekstrem', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: [...h, [9000, bos[4], Number(b.cozum[bos[4]])]], ipuclari: ip });
  assert.ok(sonra.ham > 0, 'doğru rakam puanı hemen artırır');
});

test('hafif cezalar: hata ¼, ipucu ½ hücre; Mini seviyelerde ceza yok; duraklatma işareti hız saatini sıfırlar', () => {
  const b = bulmacaUret('kolay', 99)!;
  const bos = [...b.bulmaca].map((c, i) => (c === '0' ? i : -1)).filter((i) => i >= 0);
  const dogru = (t: number, i: number): Hamle => [t, i, Number(b.cozum[i])];
  const a = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: [dogru(1000, bos[0]), [2000, bos[1], (Number(b.cozum[bos[1]]) % 9) + 1]] });
  const hucre = a.adimlar[0].puan, hata = -a.adimlar.find((x) => x.tur === 'hata')!.puan;
  assert.ok(hata > 0 && hata <= Math.ceil(hucre / 4) + 1, `hata cezası ${hata}, hücre ${hucre}`);
  const m = bulmacaUret('mini4', 5)!;
  const mb = [...m.bulmaca].map((c, i) => (c === '0' ? i : -1)).filter((i) => i >= 0);
  const mp = canliPuan({ seviye: 'mini4', bulmaca: m.bulmaca, cozum: m.cozum, hamleler: [[1000, mb[0], Number(m.cozum[mb[0]])], [2000, mb[1], (Number(m.cozum[mb[1]]) % 4) + 1]] });
  assert.equal(mp.adimlar.find((x) => x.tur === 'hata')!.puan, 0);
  // 10 dakika ara: işaret yoksa yarım puan, işaretle (duraklatmadan dönüş) normal puan
  const yavas = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: [dogru(1000, bos[0]), dogru(601_000, bos[1])] });
  const isaretli = canliPuan({ seviye: 'kolay', bulmaca: b.bulmaca, cozum: b.cozum, hamleler: [dogru(1000, bos[0]), [600_000, -2, 0], dogru(605_000, bos[1])] });
  assert.ok(isaretli.adimlar[1].puan > yavas.adimlar[1].puan);
});
