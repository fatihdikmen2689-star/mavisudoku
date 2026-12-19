import Link from 'next/link';
import type { Metadata } from 'next';
import { YasalSayfa } from '../../../bilesenler/YasalSayfa.tsx';
import { VERI_SORUMLUSU as V, sorumluAdi } from '../../../lib/icerik/yasal.ts';

export const metadata: Metadata = { title: 'Kullanım koşulları', description: 'MaviSudoku’yu kullanırken geçerli kurallar: hizmet, rumuz ve davranış kuralları, sıralama, reklamlar, sorumluluk ve iletişim.', alternates: { canonical: '/kullanim-kosullari' } };

const BOLUMLER = [{ id: 'hizmet', ad: 'Hizmet' }, { id: 'oyuncu', ad: 'Oyuncu ve rumuz' }, { id: 'kurallar', ad: 'Davranış kuralları' }, { id: 'siralama', ad: 'Puan ve sıralama' }, { id: 'reklam', ad: 'Reklamlar' }, { id: 'fikri', ad: 'Fikri haklar' }, { id: 'sorumluluk', ad: 'Sorumluluk' }, { id: 'degisiklik', ad: 'Değişiklikler ve iletişim' }];

export default function KullanimKosullari() {
  return (
    <YasalSayfa baslik="Kullanım koşulları" ozet="MaviSudoku’yu kullanarak bu koşulları kabul etmiş olursunuz. Kısa tuttuk; lütfen bir göz atın." bolumler={BOLUMLER} adres="/kullanim-kosullari">
      <h2 id="hizmet">Hizmet</h2>
      <p>MaviSudoku ({V.site}), {sorumluAdi()} tarafından sunulan ücretsiz bir online sudoku sitesidir: farklı seviyelerde sudoku, günün sudokusu, kazık sudoku, arkadaş odaları, sıralama, sudoku çözücü, taktik yazıları ve yazdırılabilir PDF’ler. Hizmet reklamlarla desteklenir. Bir özelliğin ücretli olması gündeme gelirse önceden duyurulur.</p>

      <h2 id="oyuncu">Oyuncu ve rumuz</h2>
      <ul>
        <li>Üye olmadan oynayabilirsiniz. İlk bulmacanızda size rastgele bir rumuz verilir; bunu değiştirebilirsiniz.</li>
        <li>Rumuzunuz sıralamada ve odalarda herkese görünür. Küfür, hakaret, nefret söylemi içeren, başkasını taklit eden ya da gerçek kişisel bilgilerinizi açığa çıkaran rumuzlar kullanılamaz; böyle rumuzları uyarmadan değiştirebiliriz.</li>
        <li>Oyuncu kimliğiniz tarayıcınızdaki bir çerezde durur. Çerezleri silerseniz ve Google bağlantınız yoksa ilerlemenize yeniden ulaşamayabilirsiniz.</li>
        <li>Hesabınızı <Link href="/profil">profil</Link> sayfasından istediğiniz an silebilirsiniz.</li>
      </ul>

      <h2 id="kurallar">Davranış kuralları</h2>
      <ul>
        <li>Sitenin işleyişini bozmaya, otomatik araçlarla (bot, betik) bulmaca çözmeye ya da sıralamayı manipüle etmeye çalışmayın.</li>
        <li>Başkalarının oyuncu kimliğini ele geçirmeye ya da kullanmaya çalışmayın.</li>
        <li>Bu kurallara uymayan sonuçları silme ve oyuncuları engelleme hakkımız saklıdır.</li>
      </ul>

      <h2 id="siralama">Puan ve sıralama</h2>
      <p>Puan; seviyeye, süreye, hata ve ipucu sayısına göre sunucuda hesaplanır. Her bulmacada yalnızca ilk çözümünüz sayılır. İnsan için olağan dışı kısa sürelerdeki çözümler sıralamaya alınmaz. Puan sisteminde değişiklik yapabiliriz.</p>

      <h2 id="reklam">Reklamlar</h2>
      <p>Sitede reklam gösterilebilir. Haklarınız bittiğinde isteğe bağlı olarak ödüllü reklam izleyerek ek hata ya da ipucu hakkı kazanabilirsiniz. Reklam içeriklerinden reklamveren sorumludur. Çocuklara yönelik sayfalarda reklam yoktur.</p>

      <h2 id="fikri">Fikri haklar</h2>
      <p>Sitenin tasarımı, yazıları, logosu ve yazılımı {sorumluAdi()}’na aittir. Yazdırılabilir PDF’leri kişisel kullanım, sınıf ve eğitim amacıyla serbestçe çoğaltabilirsiniz; ticari olarak satamazsınız.</p>

      <h2 id="sorumluluk">Sorumluluk</h2>
      <p>Siteyi kesintisiz ve hatasız sunmaya çalışırız ancak bunu garanti edemeyiz. Bakım, arıza ya da teknik nedenlerle erişim geçici olarak kesilebilir; bu durumlarda oluşabilecek ilerleme kayıplarından sorumlu tutulamayız.</p>

      <h2 id="degisiklik">Değişiklikler ve iletişim</h2>
      <p>Bu koşulları güncelleyebiliriz; güncel hali her zaman bu sayfadadır. Genel sorular: {V.iletisimEposta} · Oyun sorunları: {V.destekEposta} · Kişisel veriler: {V.kvkkEposta}{V.adres ? <> · Adres: {V.adres}</> : null}. Kişisel verileriniz <Link href="/gizlilik">Gizlilik ve KVKK aydınlatma metnine</Link> göre işlenir.</p>
    </YasalSayfa>
  );
}
