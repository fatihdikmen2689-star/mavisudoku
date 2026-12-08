import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kayitliSureyiOnar, SURE_SURUMU } from '../src/index.ts';

test('sürüm işaretli ya da 3600 altı kayıt olduğu gibi kalır', () => {
  assert.equal(kayitliSureyiOnar(4000, [], SURE_SURUMU), 4000);
  assert.equal(kayitliSureyiOnar(125, [], undefined), 125);
});

test('hamlesiz bozuk kayıt 0 olur', () => {
  assert.equal(kayitliSureyiOnar(3600, [], undefined), 0);
  assert.equal(kayitliSureyiOnar(3712, undefined, undefined), 0);
});

test('bozuk kayıtta süre hamlelerden hesaplanır; -2 ve uzun aralar sayılmaz', () => {
  const t0 = 1_000_000;
  const h: [number, number, number][] = [
    [t0, 5, 3], [t0 + 20_000, 6, 4], [t0 + 50_000, 7, 1], // 50 sn
    [t0 + 2 * 3600_000, -2, 0], [t0 + 2 * 3600_000 + 10_000, 8, 2], // sıfırlama sonrası 10 sn
    [t0 + 3 * 3600_000, 9, 5], // 1 saatlik ara: sayılmaz
  ];
  assert.equal(kayitliSureyiOnar(3650, h, undefined), 60);
});
