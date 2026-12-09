/** Google dönüşü iki kez yüklenirse: ikinci istek kodu yeniden kullanmadan aynı kimlikle devam eder */
process.env.GOOGLE_CLIENT_ID = 'test-istemci';
process.env.GOOGLE_CLIENT_SECRET = 'test-sir';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kodDegistirTekrarli } from '../sunucu/google.ts';

const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url');
const idToken = `${b64({ alg: 'none' })}.${b64({ iss: 'https://accounts.google.com', aud: 'test-istemci', exp: Math.floor(Date.now() / 1000) + 600, sub: '123', email: 'ali@ornek.com', email_verified: true, given_name: 'Ali', family_name: 'Su' })}.x`;

test('aynı durum ve kodla ikinci istek Google\'a tekrar gitmez', async () => {
  let cagri = 0;
  const asil = globalThis.fetch;
  globalThis.fetch = (async () => {
    cagri++;
    return cagri === 1
      ? new Response(JSON.stringify({ id_token: idToken }), { status: 200 })
      : new Response(JSON.stringify({ error: 'invalid_grant' }), { status: 400 });
  }) as typeof fetch;
  try {
    const a = await kodDegistirTekrarli('kod1', 'https://mavisudoku.com', 'durum1');
    const b = await kodDegistirTekrarli('kod1', 'https://mavisudoku.com', 'durum1');
    assert.equal(a.sub, '123'); assert.deepEqual(a, b); assert.equal(cagri, 1);
    // farklı durum jetonuyla aynı kod: önbellek kullanılmaz, Google reddeder
    await assert.rejects(kodDegistirTekrarli('kod1', 'https://mavisudoku.com', 'baska'), /tamamlanamadı/);
    assert.equal(cagri, 2);
  } finally { globalThis.fetch = asil; }
});
