/** Çoklu dil yardımcıları: Türkçe adresler değişmez, diğer diller /dil/ önekli */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { yolDili, yalinYol, dilliYol, dilBaglantilari, ETKIN_DILLER } from '../lib/dil.ts';
import { sozluk, yerineKoy } from '../lib/ceviri.ts';

test('Türkçe varsayılan, adresler öneksiz', () => {
  assert.equal(yolDili('/oyna/kolay'), 'tr');
  assert.equal(dilliYol('tr', '/oyna/kolay'), '/oyna/kolay');
  assert.equal(dilliYol('tr', '/'), '/');
});

test('diğer dillerde önek', () => {
  assert.equal(dilliYol('de', '/oyna/kolay'), '/de/oyna/kolay');
  assert.equal(dilliYol('de', '/'), '/de');
  assert.equal(dilliYol('en', '/de/oyna/kolay'), '/en/oyna/kolay');
  assert.equal(yalinYol('/de/oyna/kolay'), '/oyna/kolay');
  assert.equal(yalinYol('/de'), '/');
  assert.equal(yalinYol('/denemeler'), '/denemeler'); // "de" ile başlayan Türkçe yol bozulmaz
});

test('yayında olmayan dil Türkçe sayılır; tek dilde hreflang yok', () => {
  if (!ETKIN_DILLER.includes('de')) assert.equal(yolDili('/de/oyna'), 'tr');
  if (ETKIN_DILLER.length === 1) assert.deepEqual(dilBaglantilari('/oyna/kolay'), { canonical: '/oyna/kolay' });
});

test('sözlük ve yer tutucu', () => {
  const t = sozluk('tr');
  assert.equal(yerineKoy(t.menu.seriGun, { n: 3 }), '3 gün');
  assert.equal(sozluk('de').menu.anaSayfa, t.menu.anaSayfa); // çevrilmemiş dil Türkçeye düşer
});
