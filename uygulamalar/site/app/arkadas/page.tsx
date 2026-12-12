import type { Metadata } from 'next';
import { OdaGiris } from '../../bilesenler/OdaGiris.tsx';
import { SayfaBasi } from '../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../bilesenler/Reklam.tsx';

export const metadata: Metadata = {
  title: 'Arkadaşınla sudoku oyna: aynı bulmaca, aynı anda',
  description: 'Arkadaşlarınla birlikte su doku oyna: bir oda kur, bağlantıyı paylaş, aynı sudokuyu aynı anda çözün. İlk bitiren kazanır. Ücretsiz, üyelik gerekmez.',
  alternates: { canonical: '/arkadas' },
};

export default function Arkadas() {
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Arkadaşınla oyna', '/arkadas']]} baslik="Arkadaşınla."
          aciklama="Aynı bulmaca. Aynı anda. İlk bitiren kazanır. Odanın kaç kişilik olacağını sen seç: 2’den 8 kişiye kadar." />
        <OdaGiris />
      </div>
      <div style={{ marginTop: 72 }}><ReklamBolumu /></div>
      <section className="kap-dar makale" style={{ paddingBottom: 96 }}>
        <h2>Nasıl oynanır?</h2>
        <ol>
          <li>Seviyeyi ve odanın kaç kişilik olacağını seç, oda kur. Sana 5 karakterlik bir oda kodu ve bağlantı verilir.</li>
          <li>Bağlantıyı arkadaşlarına gönder. Odaya girenler listede görünür.</li>
          <li>Herkes hazır olunca odayı kuran kişi “Başlat”a basar. 3 saniye sonra herkese aynı bulmaca açılır.</li>
          <li>Kimin ne kadar doldurduğunu canlı görürsün. Bulmacayı ilk doğru bitiren kazanır.</li>
        </ol>
        <p>Üye olman gerekmez; sana otomatik bir rumuz verilir. Rumuzunu <a href="/profil">profil</a> sayfasından değiştirebilirsin.</p>
      </section>
    </main>
  );
}
