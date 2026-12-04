import Link from 'next/link';
import { InstagramBaglanti } from '../../bilesenler/Instagram.tsx';
import type { Metadata } from 'next';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { VERI_SORUMLUSU as V, sorumluAdi } from '../../lib/yasal.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'İletişim', description: 'MaviSudoku ile iletişim: genel sorular, hesap ve oyun sorunları, kişisel veri başvuruları.', alternates: { canonical: '/iletisim' } };

const KANALLAR = [
  { baslik: 'Genel sorular, öneriler ve iş birliği', eposta: V.iletisimEposta },
  { baslik: 'Hesap, giriş ve oyun sorunları', eposta: V.destekEposta, not: 'Rumuzunuzu ve sorunun yaşandığı bulmaca numarasını yazarsanız daha hızlı yardımcı olabiliriz.' },
  { baslik: 'Kişisel veriler (KVKK başvuruları)', eposta: V.kvkkEposta, not: 'Başvurunuzu üye olurken kullandığınız e-posta adresinden gönderin.' },
];

export default async function Iletisim() {
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} />
      <main className="sayfa">
        <article className="makale" style={{ margin: '0 auto', maxWidth: 760 }}>
          <h1>İletişim</h1>
          <InstagramBaglanti tur="satir" />
          <p className="giris-metni">Size en kısa sürede dönmeye çalışırız. Konuya göre doğru adrese yazmanız işleri hızlandırır.</p>
          <div style={{ display: 'grid', gap: 14, margin: '8px 0 24px' }}>
            {KANALLAR.map((k) => (
              <section key={k.eposta} className="kart" style={{ gap: 6 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>{k.baslik}</h2>
                <p style={{ margin: 0 }}><a href={`mailto:${k.eposta}`} style={{ fontWeight: 600 }}>{k.eposta}</a></p>
                {k.not && <p style={{ margin: 0, fontSize: 14, color: 'var(--soluk)' }}>{k.not}</p>}
              </section>
            ))}
          </div>
          <h2>Veri sorumlusu</h2>
          <p>{sorumluAdi()}{V.adres ? <><br />{V.adres}</> : null}{V.mersis ? <><br />MERSİS: {V.mersis}</> : null}{V.kep ? <><br />KEP: {V.kep}</> : null}</p>
          <p>Şifrenizi unuttuysanız bize yazmanıza gerek yok: <Link href="/sifremi-unuttum">şifre yenileme sayfasını</Link> kullanabilirsiniz. Hesabınızı silmek ya da verilerinizi indirmek için <Link href="/profil">profil sayfanıza</Link> gidin.</p>
        </article>
      </main>
    </>
  );
}
