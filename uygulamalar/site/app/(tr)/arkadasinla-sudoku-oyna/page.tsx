import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import type { Metadata } from 'next';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import { AcikOdalar } from '../../../bilesenler/OdaGiris.tsx';
import { OdaBaslat } from '../../../bilesenler/OdaBaslat.tsx';
import { AcikMasalar } from '../../../bilesenler/AcikMasalar.tsx';
import { CanliMaclar } from '../../../bilesenler/CanliMaclar.tsx';
import { SonMucadeleler } from '../../../bilesenler/SonMucadeleler.tsx';
import { Sss } from '../../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../../bilesenler/Reklam.tsx';
import { ReklamRay } from '../../../bilesenler/ReklamRay.tsx';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';

export const generateMetadata = () => yerelMeta({
  title: 'Arkadaşınla sudoku oyna: aynı bulmaca, aynı anda',
  description: 'Arkadaşlarınla birlikte su doku oyna: oda kur, kaç kişilik olacağını seç, WhatsApp ya da Instagram’dan paylaş. Aynı sudokuyu aynı anda çözün, ilk bitiren kazanır. Ücretsiz, üyelik gerekmez.',
  alternates: { canonical: '/arkadasinla-sudoku-oyna' },
}, '/arkadasinla-sudoku-oyna');

const ADIMLAR = [
  ['Oda kur', 'Seviyeyi ve odanın kaç kişilik olacağını seç. 2’den 8 kişiye kadar.'],
  ['Davet et', 'Bağlantıyı WhatsApp ya da Instagram’dan gönder. Gelen arkadaşın bağlantıya dokunur, odaya düşer.'],
  ['Yarış', 'Başlat’a basınca herkese aynı bulmaca açılır. İlerlemeyi canlı görürsün; ilk bitiren kazanır.'],
];

const SSS = [
  { s: 'Arkadaşımla sudoku oynamak için üye olmam gerekir mi?', c: 'Hayır. Odaya girdiğinde sana otomatik bir rumuz verilir. İstersen profil sayfasından değiştirebilirsin.' },
  { s: 'Odaya kaç kişi girebilir?', c: 'Odayı kuran kişi 2 ile 8 arasında bir sayı seçer. Oda dolunca yeni katılım kapanır.' },
  { s: 'Kazananı nasıl belirliyorsunuz?', c: 'Bulmacayı ilk doğru bitiren kazanır. Süre, kurucu Başlat’a bastıktan 3 saniye sonra herkes için aynı anda başlar. Ayrıca herkesin puanı seviye, süre, hata ve ipucuna göre hesaplanır.' },
  { s: 'Oyun başladıktan sonra biri katılabilir mi?', c: 'Hayır. Herkes eşit şartlarda başlasın diye oyun başlayınca oda kapanır. Yeni bir oda kurabilirsin.' },
];

export default async function Arkadas() {
  const ç = await cevirmen();
  return (
    <main>
      <section className="vitrin" style={{ paddingBottom: 48 }}>
        <p className="ust-baslik yukari"><Ç>Arkadaşınla sudoku oyna</Ç></p>
        <h1 className="dev yukari g1"><Ç>Aynı bulmaca.</Ç> <span className="mavi-yazi"><Ç>Aynı anda.</Ç></span></h1>
        <p className="alt-metin yukari g2"><Ç>Bir oda kur, arkadaşlarını çağır. İlk bitiren kazanır.</Ç></p>
        <AcikOdalar />
      </section>
      <div className="ob-cerceve">
        <ReklamRay yer="sol" />
        <div className="ob-orta">
          <div className="kap ob-alan" style={{ paddingBottom: 24 }}><OdaBaslat /><AcikMasalar /><CanliMaclar /></div>
          <SonMucadeleler />
        </div>
        <ReklamRay yer="yan" />
      </div>

      <section className="bolum" aria-labelledby="nasil">
        <div className="kap">
          <h2 id="nasil" className="h2 gorun" style={{ marginBottom: 32 }}><Ç>Nasıl çalışır?</Ç></h2>
          <ol className="oda-adimlar">
            {ADIMLAR.map(([b, m], k) => (
              <li key={b} className="kart gorun"><span>{k + 1}</span><b><Ç>{b}</Ç></b><p><Ç>{m}</Ç></p></li>
            ))}
          </ol>
        </div>
      </section>
      <ReklamBolumu />
      <Sss sorular={SSS} />
      <section className="kap ark-tek">
        <div className="kart ark-tek-kart">
          <div>
            <h2><Ç>Tek başına mı oynamak istersin?</Ç></h2>
            <p><Ç>Günün sudokusunu çöz ya da sıralamaya göz at.</Ç></p>
          </div>
          <div className="dugmeler"><Link href="/gunluk-sudoku-oyna" className="dugme"><Ç>Günün sudokusu</Ç></Link><Link href="/sudoku-siralamasi" className="bag"><Ç>Sıralama</Ç></Link></div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni([yolVerisi([['MaviSudoku', '/'], [ç('Arkadaşınla oyna'), '/arkadasinla-sudoku-oyna']]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SSS.map((x) => ({ '@type': 'Question', name: x.s, acceptedAnswer: { '@type': 'Answer', text: x.c } })) }]) }} />
    </main>
  );
}
