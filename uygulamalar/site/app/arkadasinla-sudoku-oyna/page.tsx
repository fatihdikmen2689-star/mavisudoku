import type { Metadata } from 'next';
import Link from 'next/link';
import { AcikOdalar } from '../../bilesenler/OdaGiris.tsx';
import { OdaBaslat } from '../../bilesenler/OdaBaslat.tsx';
import { SonMucadeleler } from '../../bilesenler/SonMucadeleler.tsx';
import { Sss } from '../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../bilesenler/Reklam.tsx';
import { ldMetni, yolVerisi } from '../../lib/icerik/seo.ts';

export const metadata: Metadata = {
  title: 'Arkadaşınla sudoku oyna: aynı bulmaca, aynı anda',
  description: 'Arkadaşlarınla birlikte su doku oyna: oda kur, kaç kişilik olacağını seç, WhatsApp’tan paylaş. Aynı sudokuyu aynı anda çözün, ilk bitiren kazanır. Ücretsiz, üyelik gerekmez.',
  alternates: { canonical: '/arkadasinla-sudoku-oyna' },
};

const ADIMLAR = [
  ['Oda kur', 'Seviyeyi ve odanın kaç kişilik olacağını seç. 2’den 8 kişiye kadar.'],
  ['Davet et', 'Kodu ya da bağlantıyı WhatsApp’tan gönder. Gelenler listede belirir.'],
  ['Yarış', 'Başlat’a basınca herkese aynı bulmaca açılır. İlerlemeyi canlı görürsün; ilk bitiren kazanır.'],
];

const SSS = [
  { s: 'Arkadaşımla sudoku oynamak için üye olmam gerekir mi?', c: 'Hayır. Odaya girdiğinde sana otomatik bir rumuz verilir. İstersen profil sayfasından değiştirebilirsin.' },
  { s: 'Odaya kaç kişi girebilir?', c: 'Odayı kuran kişi 2 ile 8 arasında bir sayı seçer. Oda dolunca yeni katılım kapanır.' },
  { s: 'Kazananı nasıl belirliyorsunuz?', c: 'Bulmacayı ilk doğru bitiren kazanır. Süre, kurucu Başlat’a bastıktan 3 saniye sonra herkes için aynı anda başlar. Ayrıca herkesin puanı seviye, süre, hata ve ipucuna göre hesaplanır.' },
  { s: 'Oyun başladıktan sonra biri katılabilir mi?', c: 'Hayır. Herkes eşit şartlarda başlasın diye oyun başlayınca oda kapanır. Yeni bir oda kurabilirsin.' },
];

export default function Arkadas() {
  return (
    <main>
      <section className="vitrin" style={{ paddingBottom: 48 }}>
        <p className="ust-baslik yukari">Arkadaşınla sudoku oyna</p>
        <h1 className="dev yukari g1">Aynı bulmaca. Aynı anda.</h1>
        <p className="alt-metin yukari g2">Bir oda kur, arkadaşlarını çağır. İlk bitiren kazanır.</p>
        <div className="yukari g3" style={{ marginTop: 22 }}><AcikOdalar /></div>
      </section>
      <div className="kap" style={{ paddingBottom: 24 }}><OdaBaslat /></div>
      <SonMucadeleler />

      <section className="bolum" aria-labelledby="nasil">
        <div className="kap">
          <h2 id="nasil" className="h2 gorun" style={{ marginBottom: 32 }}>Nasıl çalışır?</h2>
          <ol className="oda-adimlar">
            {ADIMLAR.map(([b, m], k) => (
              <li key={b} className="kart gorun"><span>{k + 1}</span><b>{b}</b><p>{m}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <ReklamBolumu />
      <Sss sorular={SSS} />
      <section className="bolum ortali" style={{ paddingTop: 0 }}>
        <div className="kap">
          <p className="orta-metin">Tek başına mı oynamak istersin?</p>
          <div className="dugmeler" style={{ marginTop: 16 }}><Link href="/gunluk-sudoku-oyna" className="dugme dugme-gri">Günün sudokusu</Link><Link href="/sudoku-siralamasi" className="bag">Sıralama</Link></div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni([yolVerisi([['MaviSudoku', '/'], ['Arkadaşınla oyna', '/arkadasinla-sudoku-oyna']]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SSS.map((x) => ({ '@type': 'Question', name: x.s, acceptedAnswer: { '@type': 'Answer', text: x.c } })) }]) }} />
    </main>
  );
}
