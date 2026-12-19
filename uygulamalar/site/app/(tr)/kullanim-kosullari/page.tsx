import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { YasalSayfa } from '../../../bilesenler/YasalSayfa.tsx';
import { VERI_SORUMLUSU as V, sorumluAdi } from '../../../lib/icerik/yasal.ts';

export const generateMetadata = () => yerelMeta({ title: 'Kullanım koşulları', description: 'MaviSudoku’yu kullanırken geçerli kurallar: hizmet, rumuz ve davranış kuralları, sıralama, reklamlar, sorumluluk ve iletişim.', alternates: { canonical: '/kullanim-kosullari' } }, '/kullanim-kosullari');

const BOLUMLER = [{ id: 'hizmet', ad: 'Hizmet' }, { id: 'oyuncu', ad: 'Oyuncu ve rumuz' }, { id: 'kurallar', ad: 'Davranış kuralları' }, { id: 'siralama', ad: 'Puan ve sıralama' }, { id: 'reklam', ad: 'Reklamlar' }, { id: 'fikri', ad: 'Fikri haklar' }, { id: 'sorumluluk', ad: 'Sorumluluk' }, { id: 'degisiklik', ad: 'Değişiklikler ve iletişim' }];

export default async function KullanimKosullari() {
  const ç = await cevirmen();
  return (
    <YasalSayfa baslik={ç('Kullanım koşulları')} ozet={ç('MaviSudoku’yu kullanarak bu koşulları kabul etmiş olursunuz. Kısa tuttuk; lütfen bir göz atın.')} bolumler={BOLUMLER} adres="/kullanim-kosullari">
      <h2 id="hizmet"><Ç>Hizmet</Ç></h2>
      <p><Ç>MaviSudoku (</Ç><Ç>{V.site}</Ç>), {sorumluAdi()} <Ç>tarafından sunulan ücretsiz bir online sudoku sitesidir: farklı seviyelerde sudoku, günün sudokusu, kazık sudoku, arkadaş odaları, sıralama, sudoku çözücü, taktik yazıları ve yazdırılabilir PDF’ler. Hizmet reklamlarla desteklenir. Bir özelliğin ücretli olması gündeme gelirse önceden duyurulur.</Ç></p>

      <h2 id="oyuncu"><Ç>Oyuncu ve rumuz</Ç></h2>
      <ul>
        <li><Ç>Üye olmadan oynayabilirsiniz. İlk bulmacanızda size rastgele bir rumuz verilir; bunu değiştirebilirsiniz.</Ç></li>
        <li><Ç>Rumuzunuz sıralamada ve odalarda herkese görünür. Küfür, hakaret, nefret söylemi içeren, başkasını taklit eden ya da gerçek kişisel bilgilerinizi açığa çıkaran rumuzlar kullanılamaz; böyle rumuzları uyarmadan değiştirebiliriz.</Ç></li>
        <li><Ç>Oyuncu kimliğiniz tarayıcınızdaki bir çerezde durur. Çerezleri silerseniz ve Google bağlantınız yoksa ilerlemenize yeniden ulaşamayabilirsiniz.</Ç></li>
        <li><Ç>Hesabınızı</Ç> <Link href="/profil">profil</Link> <Ç>sayfasından istediğiniz an silebilirsiniz.</Ç></li>
      </ul>

      <h2 id="kurallar"><Ç>Davranış kuralları</Ç></h2>
      <ul>
        <li><Ç>Sitenin işleyişini bozmaya, otomatik araçlarla (bot, betik) bulmaca çözmeye ya da sıralamayı manipüle etmeye çalışmayın.</Ç></li>
        <li><Ç>Başkalarının oyuncu kimliğini ele geçirmeye ya da kullanmaya çalışmayın.</Ç></li>
        <li><Ç>Bu kurallara uymayan sonuçları silme ve oyuncuları engelleme hakkımız saklıdır.</Ç></li>
      </ul>

      <h2 id="siralama"><Ç>Puan ve sıralama</Ç></h2>
      <p><Ç>Puan; seviyeye, süreye, hata ve ipucu sayısına göre sunucuda hesaplanır. Her bulmacada yalnızca ilk çözümünüz sayılır. İnsan için olağan dışı kısa sürelerdeki çözümler sıralamaya alınmaz. Puan sisteminde değişiklik yapabiliriz.</Ç></p>

      <h2 id="reklam"><Ç>Reklamlar</Ç></h2>
      <p><Ç>Sitede reklam gösterilebilir. Haklarınız bittiğinde isteğe bağlı olarak ödüllü reklam izleyerek ek hata ya da ipucu hakkı kazanabilirsiniz. Reklam içeriklerinden reklamveren sorumludur. Çocuklara yönelik sayfalarda reklam yoktur.</Ç></p>

      <h2 id="fikri"><Ç>Fikri haklar</Ç></h2>
      <p><Ç>Sitenin tasarımı, yazıları, logosu ve yazılımı</Ç> {sorumluAdi()}<Ç>’na aittir. Yazdırılabilir PDF’leri kişisel kullanım, sınıf ve eğitim amacıyla serbestçe çoğaltabilirsiniz; ticari olarak satamazsınız.</Ç></p>

      <h2 id="sorumluluk"><Ç>Sorumluluk</Ç></h2>
      <p><Ç>Siteyi kesintisiz ve hatasız sunmaya çalışırız ancak bunu garanti edemeyiz. Bakım, arıza ya da teknik nedenlerle erişim geçici olarak kesilebilir; bu durumlarda oluşabilecek ilerleme kayıplarından sorumlu tutulamayız.</Ç></p>

      <h2 id="degisiklik"><Ç>Değişiklikler ve iletişim</Ç></h2>
      <p><Ç>Bu koşulları güncelleyebiliriz; güncel hali her zaman bu sayfadadır. Genel sorular:</Ç> <Ç>{V.iletisimEposta}</Ç> <Ç>· Oyun sorunları:</Ç> <Ç>{V.destekEposta}</Ç> <Ç>· Kişisel veriler:</Ç> <Ç>{V.kvkkEposta}</Ç>{V.adres ? <> <Ç>· Adres:</Ç> <Ç>{V.adres}</Ç></> : null}<Ç>. Kişisel verileriniz</Ç> <Link href="/gizlilik"><Ç>Gizlilik ve KVKK aydınlatma metnine</Ç></Link> <Ç>göre işlenir.</Ç></p>
    </YasalSayfa>
  );
}
