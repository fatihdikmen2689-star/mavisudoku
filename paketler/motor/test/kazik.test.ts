import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kazikUret, kazikCozumSay } from '../src/index.ts';

test('kazık sudoku: tek çözüm, kafes kuralları ve tekrarlanabilirlik', () => {
  for (const tohum of [11, 2026, 777]) {
    for (const seviye of ['zor', 'kolay'] as const) {
      const b = kazikUret(tohum, seviye);
      const cozum = [...b.cozum].map(Number);
      const verilen = [...b.verilen].map(Number);
      // Her hücre tam bir kafeste
      const sayac = new Array(81).fill(0);
      for (const k of b.kafesler) {
        for (const h of k.hucreler) sayac[h]++;
        assert.equal(k.hucreler.reduce((t, h) => t + cozum[h], 0), k.toplam);
        assert.equal(new Set(k.hucreler.map((h) => cozum[h])).size, k.hucreler.length, 'kafeste tekrar eden rakam');
      }
      assert.ok(sayac.every((s) => s === 1));
      // Verilen rakamlar çözümle uyumlu ve tek çözüm
      verilen.forEach((v, i) => v && assert.equal(v, cozum[i]));
      const bulunan: number[][] = [];
      assert.equal(kazikCozumSay(b.kafesler, verilen, 2, 5_000_000, bulunan), 1);
      assert.deepEqual(bulunan[0], cozum);
      assert.deepEqual(kazikUret(tohum, seviye), b);
    }
  }
});

test('kazık sudoku: kolay seviyede daha çok açık rakam var', () => {
  const zor = kazikUret(42, 'zor'), kolay = kazikUret(42, 'kolay');
  const acik = (s: string) => [...s].filter((c) => c !== '0').length;
  assert.ok(acik(kolay.verilen) > acik(zor.verilen));
  assert.equal(kolay.cozum, zor.cozum);
});
