import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import type { Metadata } from 'next';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import { GirisKarti } from '../../../bilesenler/GirisKarti.tsx';
import { Logo } from '../../../bilesenler/Logo.tsx';

export const generateMetadata = () => yerelMeta({ title: 'Giriş yap', description: 'MaviSudoku’ya Google ile giriş yap: puanın, serin ve sıralamadaki yerin her cihazda seninle olsun.', robots: { index: false, follow: true } }, '/giris');

const ARTILAR = [
  ['Sıralamada adınla', 'Günün sudokusunda ve tüm zamanlar tablosunda rumuzunla yer al.'],
  ['Her cihazda aynı', 'Telefonda başla, bilgisayarda devam et; puanın ve serin seninle gelir.'],
  ['Arkadaşlarınla', 'Oda kur, arkadaşlarını çağır, kim daha hızlı görün.'],
];

export default async function Giris({ searchParams }: { searchParams: Promise<{ google?: string; kayit?: string; unuttum?: string }> }) {
  const ç = await cevirmen();
  const { google, kayit, unuttum } = await searchParams;
  return (
    <main className="kap giris-duzen">
      <section className="giris-sol">
        <Logo boyut={52} />
        <h1 className="dev" style={{ fontSize: 'clamp(40px, 5.6vw, 60px)', marginTop: 22 }}>{kayit ? ç('Ücretsiz kaydol.') : ç('Giriş yap.')}</h1>
        <p className="alt-metin" style={{ marginTop: 12, maxWidth: 460 }}>{kayit ? ç('E-postanla ya da Google hesabınla birkaç saniyede hesap aç. Ücretsiz.') : ç('Puanın, serin ve sıralamadaki yerin her cihazda seninle olsun.')}</p>
      </section>
      <ul className="giris-artilar">
        {ARTILAR.map(([b, m]) => <li key={b}><span aria-hidden="true">✓</span><div><b><Ç>{b}</Ç></b><p><Ç>{m}</Ç></p></div></li>)}
      </ul>
      <section className="giris-sag">
        <GirisKarti key={unuttum ? 'u' : kayit ? 'k' : 'g'} hataKodu={google} ilkMod={unuttum ? 'unuttum' : kayit ? 'kayit' : 'giris'} />
        <p className="kucuk" style={{ fontSize: 13, marginTop: 14, textAlign: 'center' }}>
          <Ç>Devam ederek</Ç> <Link href="/kullanim-kosullari"><Ç>Kullanım koşullarını</Ç></Link> <Ç>kabul etmiş olursun. Kişisel verilerin</Ç> <Link href="/gizlilik"><Ç>Aydınlatma metnine</Ç></Link> <Ç>göre işlenir. Şifren şifrelenerek saklanır; Google ile girersen e-posta adresini almayız.</Ç>
        </p>
      </section>
    </main>
  );
}
