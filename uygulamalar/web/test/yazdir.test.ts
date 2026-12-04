import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cozumuDogrula } from '@mavisudoku/motor';
import { PDFDocument } from 'pdf-lib';
import { cocukBulmacalari, cocukPdf, yildiz } from '../sunucu/yazdir.ts';

test('çocuk bulmacaları: tekrarsız, kolaydan zora, çözüm geçerli', () => {
  for (const boyut of [4, 6] as const) {
    const l = cocukBulmacalari(boyut, 24, 5);
    assert.equal(l.length, 24);
    assert.equal(new Set(l.map((b) => b.bulmaca)).size, 24);
    for (let i = 1; i < l.length; i++) assert.ok(l[i - 1].ipucu >= l[i].ipucu);
    for (const b of l) {
      assert.equal(b.bulmaca.length, boyut * boyut);
      assert.ok(cozumuDogrula(b.bulmaca, b.cozum).gecerli);
      assert.ok([1, 2, 3].includes(yildiz(b)));
    }
  }
  assert.deepEqual(cocukBulmacalari(4, 6, 9), cocukBulmacalari(4, 6, 9), 'aynı tohum aynı bulmacalar');
});

test('PDF üretimi: sayfa sayısı ve Türkçe yazı tipi', async () => {
  const pdf = await cocukPdf({ boyut: 6, adet: 12, tohum: 1 });
  assert.ok(Buffer.from(pdf).toString('latin1').startsWith('%PDF-'));
  const belge = await PDFDocument.load(pdf);
  assert.equal(belge.getPageCount(), 4); // 3 bulmaca + 1 cevap sayfası
  assert.match(belge.getTitle() ?? '', /Çocuklar için 6×6/);
});

test('PDF: en fazla 12 bulmaca, 9×9 kolayda sayfada 2', async () => {
  const fazla = await PDFDocument.load(await cocukPdf({ boyut: 4, adet: 50, tohum: 3 }));
  assert.equal(fazla.getPageCount(), 2 + 1, '12 bulmaca = 2 sayfa + cevap');
  const dokuz = await PDFDocument.load(await cocukPdf({ boyut: 9, adet: 5, tohum: 4 }));
  assert.equal(dokuz.getPageCount(), 3 + 1, '5 bulmaca = 3 sayfa + cevap');
  const b = cocukBulmacalari(9, 3, 7);
  assert.equal(b.length, 3); assert.equal(b[0].bulmaca.length, 81);
});
