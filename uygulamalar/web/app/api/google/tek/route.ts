import { cookies } from 'next/headers';
import { veritabani } from '../../../../sunucu/db.ts';
import { jetonUret, KimlikHatasi } from '../../../../sunucu/kimlik.ts';
import { googleAyarli, tekDokunusDogrula, googleIleGiris, GOOGLE_HATALARI, GOOGLE_NONCE_CEREZ } from '../../../../sunucu/google.ts';
import { googleSonucunuUygula } from '../../../../sunucu/google-oturum.ts';
import { kaynakKontrol, govde, hataYaniti } from '../../../../sunucu/istek.ts';

const cerez = { httpOnly: true, sameSite: 'lax' as const, secure: process.env.NODE_ENV === 'production', path: '/api/google/tek', maxAge: 600 };

/** Tek dokunuş penceresi açılmadan önce: tek kullanımlık nonce (Google jetonuna gömülür, POST'ta karşılaştırılır) */
export async function GET() {
  if (!googleAyarli()) return Response.json({ hata: GOOGLE_HATALARI.kapali }, { status: 404 });
  const nonce = jetonUret();
  (await cookies()).set(GOOGLE_NONCE_CEREZ, nonce, cerez);
  return Response.json({ nonce }, { headers: { 'Cache-Control': 'no-store' } });
}

/** Google'ın tek dokunuş penceresinden gelen kimlik jetonu: imza + nonce doğrulanır, sonra yönlendirmeli girişle aynı akış */
export async function POST(istek: Request) {
  try {
    kaynakKontrol(istek);
    if (!googleAyarli()) throw new KimlikHatasi(GOOGLE_HATALARI.kapali);
    const { credential } = await govde<{ credential?: string }>(istek);
    const c = await cookies();
    const nonce = c.get(GOOGLE_NONCE_CEREZ)?.value ?? '';
    c.delete({ name: GOOGLE_NONCE_CEREZ, path: '/api/google/tek' });
    const kimlik = await tekDokunusDogrula(String(credential ?? ''), nonce);
    const db = await veritabani();
    const tip = await googleSonucunuUygula(db, await googleIleGiris(db, kimlik));
    return Response.json({ tip, git: tip === 'yeni' ? '/kayit/google' : null });
  } catch (e) {
    return hataYaniti(e);
  }
}
