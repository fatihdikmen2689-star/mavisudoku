import { headers } from 'next/headers';
import { kaydol, girisYap, sifirlamaIste, sifreYenile } from '../../../sunucu/hesap.ts';
import { siteKoku } from '../../../sunucu/google.ts';

const ipAl = async () => ((await headers()).get('x-forwarded-for') ?? '').split(',')[0].trim() || 'yok';

export async function POST(istek: Request) {
  const v = await istek.json().catch(() => ({})) as { islem?: string; eposta?: string; sifre?: string; jeton?: string; dil?: string };
  const ip = await ipAl();
  const yanit = (x: object) => Response.json(x, { headers: { 'Cache-Control': 'no-store' } });
  switch (v.islem) {
    case 'kayit': return yanit(await kaydol(v.eposta ?? '', v.sifre ?? '', ip));
    case 'giris': return yanit(await girisYap(v.eposta ?? '', v.sifre ?? '', ip));
    case 'unuttum': await sifirlamaIste(v.eposta ?? '', siteKoku(istek), ip, v.dil); return yanit({});
    case 'yenile': return yanit(await sifreYenile(v.jeton ?? '', v.sifre ?? ''));
    default: return yanit({ hata: 'Geçersiz istek.' });
  }
}
