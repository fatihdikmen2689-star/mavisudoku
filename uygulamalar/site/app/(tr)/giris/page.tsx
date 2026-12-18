import type { Metadata } from 'next';
import Link from 'next/link';
import { GirisKarti } from '../../../bilesenler/GirisKarti.tsx';
import { Logo } from '../../../bilesenler/Logo.tsx';

export const metadata: Metadata = { title: 'Giriş yap', description: 'MaviSudoku’ya Google ile giriş yap: puanın, serin ve sıralamadaki yerin her cihazda seninle olsun.', robots: { index: false, follow: true } };

const ARTILAR = [
  ['Sıralamada adınla', 'Günün sudokusunda ve tüm zamanlar tablosunda rumuzunla yer al.'],
  ['Her cihazda aynı', 'Telefonda başla, bilgisayarda devam et; puanın ve serin seninle gelir.'],
  ['Arkadaşlarınla', 'Oda kur, arkadaşlarını çağır, kim daha hızlı görün.'],
];

export default async function Giris({ searchParams }: { searchParams: Promise<{ google?: string; kayit?: string; unuttum?: string }> }) {
  const { google, kayit, unuttum } = await searchParams;
  return (
    <main className="kap giris-duzen">
      <section className="giris-sol">
        <Logo boyut={52} />
        <h1 className="dev" style={{ fontSize: 'clamp(40px, 5.6vw, 60px)', marginTop: 22 }}>{kayit ? 'Ücretsiz kaydol.' : 'Giriş yap.'}</h1>
        <p className="alt-metin" style={{ marginTop: 12, maxWidth: 460 }}>{kayit ? 'E-postanla ya da Google hesabınla birkaç saniyede hesap aç. Ücretsiz.' : 'Puanın, serin ve sıralamadaki yerin her cihazda seninle olsun.'}</p>
      </section>
      <ul className="giris-artilar">
        {ARTILAR.map(([b, m]) => <li key={b}><span aria-hidden="true">✓</span><div><b>{b}</b><p>{m}</p></div></li>)}
      </ul>
      <section className="giris-sag">
        <GirisKarti key={unuttum ? 'u' : kayit ? 'k' : 'g'} hataKodu={google} ilkMod={unuttum ? 'unuttum' : kayit ? 'kayit' : 'giris'} />
        <p className="kucuk" style={{ fontSize: 13, marginTop: 14, textAlign: 'center' }}>
          Devam ederek <Link href="/kullanim-kosullari">Kullanım koşullarını</Link> kabul etmiş olursun. Kişisel verilerin <Link href="/gizlilik">Aydınlatma metnine</Link> göre işlenir. Şifren şifrelenerek saklanır; Google ile girersen e-posta adresini almayız.
        </p>
      </section>
    </main>
  );
}
