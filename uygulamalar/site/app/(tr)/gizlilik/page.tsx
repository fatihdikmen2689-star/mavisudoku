import Link from 'next/link';
import type { Metadata } from 'next';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';
import { YasalSayfa } from '../../../bilesenler/YasalSayfa.tsx';
import { VERI_SORUMLUSU as V, sorumluAdi } from '../../../lib/icerik/yasal.ts';

export const metadata: Metadata = {
  title: 'Gizlilik politikası ve KVKK aydınlatma metni',
  description: 'MaviSudoku hangi kişisel verileri, hangi amaçla ve hangi hukuki sebeple işler; kimlerle paylaşır, ne kadar saklar ve KVKK kapsamındaki haklarınızı nasıl kullanırsınız.',
  alternates: { canonical: '/gizlilik', languages: dilAlternatifleri({ tur: 'gizlilik' }) },
};

const BOLUMLER = [
  { id: 'kisaca', ad: 'Kısaca' }, { id: 'sorumlu', ad: 'Veri sorumlusu' }, { id: 'veriler', ad: 'İşlediğimiz veriler' },
  { id: 'amaclar', ad: 'Amaçlar ve hukuki sebepler' }, { id: 'cihaz', ad: 'Cihazınızda tutulan bilgiler' }, { id: 'aktarim', ad: 'Kimlere aktarıyoruz' },
  { id: 'gorunen', ad: 'Herkese görünen bilgiler' }, { id: 'cocuklar', ad: 'Çocuklar' }, { id: 'saklama', ad: 'Saklama ve silme' },
  { id: 'guvenlik', ad: 'Güvenlik' }, { id: 'haklar', ad: 'KVKK kapsamındaki haklarınız' }, { id: 'degisiklik', ad: 'Değişiklikler' },
];

export default function Gizlilik() {
  return (
    <YasalSayfa baslik="Gizlilik ve KVKK aydınlatma metni" ozet="6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında, MaviSudoku’yu kullanırken hangi verilerinizin neden ve nasıl işlendiğini açıklıyoruz." bolumler={BOLUMLER} adres="/gizlilik">
      <h2 id="kisaca">Kısaca</h2>
      <ul>
        <li>Üye olmadan oynayabilirsiniz. Ad, soyad, telefon ya da doğum tarihi istemeyiz. E-postayla kaydolursanız yalnızca <strong>e-posta adresinizi</strong> ve şifrenizin geri çevrilemez özetini saklarız; size reklam ya da bülten e-postası göndermeyiz.</li>
        <li>İlk bulmacanızda size rastgele bir <strong>rumuz</strong> ve tarayıcınızda saklanan bir oyuncu kimliği verilir; sıralama ve arkadaş odaları bununla çalışır.</li>
        <li>“Google ile devam et” derseniz Google’dan yalnızca hesabınızın değişmeyen kimlik numarasını alırız. <strong>E-posta adresinizi ve adınızı almayız.</strong></li>
        <li>Sayfa görüntüleme gibi istatistikleri kendi sistemimizde yalnızca günlük toplam olarak tutarız. Ayrıca Google Analytics kullanırız; çerezleri yalnızca “Tümünü kabul et” derseniz yazılır.</li>
        <li>Verilerinizi satmayız. Hesabınızı profil sayfasından istediğiniz an silebilirsiniz.</li>
      </ul>

      <h2 id="sorumlu">Veri sorumlusu</h2>
      <p>Veri sorumlusu: <strong>{sorumluAdi()}</strong>{V.adres ? <> · Adres: {V.adres}</> : null}{V.mersis ? <> · MERSİS: {V.mersis}</> : null}. KVKK ile ilgili soru ve talepleriniz için: <strong>{V.kvkkEposta}</strong>{V.kep ? <> · KEP: {V.kep}</> : null}.</p>

      <h2 id="veriler">İşlediğimiz veriler</h2>
      <table>
        <thead><tr><th>Veri</th><th>Ne zaman</th></tr></thead>
        <tbody>
          <tr><td><strong>Oyuncu bilgisi:</strong> rastgele oyuncu kimliği, rumuz, oturum anahtarının özeti (anahtarın kendisi değil), oluşturulma ve son görülme zamanı</td><td>İlk bulmacayı bitirdiğinizde, arkadaş odasına girdiğinizde ya da rumuz seçtiğinizde</td></tr>
          <tr><td><strong>E-posta adresi ve şifre özeti</strong> (şifrenin kendisi değil; scrypt ile tuzlanarak özetlenir), şifre sıfırlama isteğinde 1 saat geçerli tek kullanımlık bağlantının özeti</td><td>Yalnızca e-posta ve şifreyle kaydolursanız ya da şifre sıfırlama isterseniz</td></tr>
          <tr><td><strong>Google kimlik numarası</strong> (yalnızca “sub” denen, hesabınıza ait değişmeyen numara). İlk girişte rumuzunuz kendiliğinden verilmişse Google hesabınızdaki adınız (soyadınız değil) rumuz olarak kullanılır; adınız ayrıca saklanmaz ve rumuzunuzu profilinizden istediğiniz zaman değiştirebilirsiniz.</td><td>Yalnızca “Google ile devam et” seçerseniz</td></tr>
          <tr><td><strong>Oyun sonuçları:</strong> bulmaca numarası, seviye, süre, hata ve ipucu sayısı, puan, tarih</td><td>Bir bulmacayı bitirdiğinizde</td></tr>
          <tr><td><strong>Arkadaş odası bilgileri:</strong> oda kodu, odaya katılım, doldurulan hücre sayısı, bitiş süresi, odada yazdığınız sohbet mesajları ve gönderdiğiniz emoji tepkileri</td><td>Bir odaya girdiğinizde ya da odada yazdığınızda</td></tr>
          <tr><td><strong>Teknik kayıtlar:</strong> IP adresi, tarayıcı bilgisi, istek zamanı ve adresi</td><td>Siteye her istek yapıldığında barındırma hizmetinin sunucu kayıtlarında; kötüye kullanımı önlemek için</td></tr>
        </tbody>
      </table>
      <p>Sayfa görüntüleme, oyun başlatma ve PDF indirme sayıları kişiyle ilişkilendirilmeden yalnızca günlük toplamlar olarak tutulur; bunlar kişisel veri değildir.</p>

      <h2 id="amaclar">Amaçlar ve hukuki sebepler</h2>
      <table>
        <thead><tr><th>Amaç</th><th>Hukuki sebep (KVKK m. 5)</th></tr></thead>
        <tbody>
          <tr><td>Oyunu sunmak, sonuçları kaydetmek, puan ve sıralama hesaplamak, arkadaş odalarını çalıştırmak, farklı cihazlarda aynı oyuncuyla devam etmek, hesaba giriş ve şifre sıfırlama e-postası göndermek</td><td>Sözleşmenin kurulması ve ifası için gerekli olması (5/2-c)</td></tr>
          <tr><td>Hileyi ve kötüye kullanımı önlemek, uygunsuz rumuzları değiştirmek, sitenin güvenliğini sağlamak</td><td>Meşru menfaat (5/2-f)</td></tr>
          <tr><td>Yasal yükümlülükler (ör. yetkili kurumların talepleri)</td><td>Kanunlarda öngörülmesi ve hukuki yükümlülük (5/2-a, 5/2-ç)</td></tr>
          <tr><td>Kişiselleştirilmiş reklam</td><td>Açık rıza (5/1): yalnızca çerez bandında “Tümünü kabul et” seçerseniz</td></tr>
        </tbody>
      </table>

      <h2 id="cihaz">Cihazınızda tutulan bilgiler</h2>
      <p>Yarım kalan bulmacalarınız, en iyi süreleriniz ve seriniz tarayıcınızın yerel deposunda (localStorage) tutulur ve bize gönderilmez; yalnızca bitirdiğiniz bulmacanın sonucu sunucuya iletilir. Kullandığımız çerezler <Link href="/cerezler">çerez politikasında</Link> listelenir.</p>

      <h2 id="aktarim">Kimlere aktarıyoruz</h2>
      <ul>
        <li><strong>Barındırma ve veritabanı hizmeti sağlayıcıları:</strong> site Railway üzerinde çalışır, veriler Vercel üzerinden sunulan bir PostgreSQL veritabanında tutulur. Bu sağlayıcıların sunucuları yurt dışında olabilir; aktarım, hizmetin sunulması için gerekli ölçüde ve KVKK m. 9’daki usullere uygun olarak yapılır.</li>
        <li><strong>E-posta gönderim hizmeti (Resend ya da Hostinger):</strong> yalnızca şifre sıfırlama e-postasını size iletmek için; e-posta adresiniz bu amaçla iletilir.</li>
        <li><strong>Google:</strong> “Google ile devam et” seçerseniz kimlik doğrulama için; reklamlar gösterilirse Google reklam hizmetleri için (kişiselleştirme yalnızca izninizle); site istatistikleri için Google Analytics (çerezler yalnızca izninizle).</li>
        <li><strong>Yetkili kamu kurumları:</strong> yalnızca kanunen zorunlu olduğunda.</li>
      </ul>
      <p>Verilerinizi pazarlama amacıyla üçüncü kişilere satmayız ya da kiralamayız.</p>

      <h2 id="gorunen">Herkese görünen bilgiler</h2>
      <p>Sıralamalarda ve arkadaş odalarında yalnızca <strong>rumuzunuz</strong>, puanınız ve süreniz görünür; oda sohbetine yazdıklarınızı o odadaki oyuncular görür. Sohbette bağlantı, telefon numarası, e-posta ve sosyal medya hesabı paylaşımı engellenir. Gerçek adınızı rumuz olarak kullanmamanızı öneririz; rumuzunuzu <Link href="/profil">profil</Link> sayfasından değiştirebilirsiniz.</p>

      <h2 id="cocuklar">Çocuklar</h2>
      <p>Mini 4×4 ve 6×6 seviyeleri, sınıf sayfaları ve yazdırılabilir sudoku sayfaları çocuklar için hazırlanmıştır ve bu sayfalarda reklam gösterilmez. Oynamak için yaş, ad ya da iletişim bilgisi istemeyiz; e-postayla kayıt isteğe bağlıdır ve 18 yaşından küçüklerin velisinin bilgisiyle kaydolmasını öneririz. Velilerin, çocuklarının rumuz olarak gerçek adını kullanmamasına dikkat etmesini öneririz. Mini seviyelerdeki ve rastgele eşleşilen odalarda serbest yazı kapalıdır; yalnızca hazır mesajlar gönderilebilir.</p>

      <h2 id="saklama">Saklama ve silme</h2>
      <ul>
        <li>Oyuncu bilgileri ve sonuçlar, hesabınızı silene kadar ya da 2 yıl boyunca hiç kullanılmadığı tespit edilene kadar saklanır.</li>
        <li>Profil sayfasındaki <strong>“Hesabımı sil”</strong> ile rumuzunuz, e-posta adresiniz ve şifre özetiniz, Google bağlantınız ve bütün sonuçlarınız kalıcı olarak silinir.</li>
        <li>Arkadaş odaları, içindeki sohbet mesajlarıyla birlikte 7 gün sonra kendiliğinden silinir.</li>
        <li>Sunucu kayıtları barındırma sağlayıcısının saklama süresince (genellikle birkaç hafta) tutulur.</li>
      </ul>

      <h2 id="guvenlik">Güvenlik</h2>
      <p>Bağlantılar şifrelidir (HTTPS). Oturum anahtarınızın yalnızca özeti saklanır. Yönetim paneli şifreyle korunur ve deneme sayısı sınırlıdır. Veritabanına erişim yetkili kişilerle sınırlıdır.</p>

      <h2 id="haklar">KVKK kapsamındaki haklarınız</h2>
      <p>KVKK m. 11 uyarınca; verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi isteme, amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı kişileri bilme, eksik ya da yanlış işlenmişse düzeltilmesini, silinmesini veya yok edilmesini isteme, otomatik analiz sonucu aleyhinize bir sonuca itiraz etme ve kanuna aykırı işleme nedeniyle zararın giderilmesini talep etme haklarına sahipsiniz.</p>
      <p>Başvurularınızı <strong>{V.kvkkEposta}</strong> adresine iletebilirsiniz. Sizi tanıyabilmemiz için rumuzunuzu yazmanız yeterlidir. Başvurular en geç 30 gün içinde ücretsiz yanıtlanır. Yanıtımızı yeterli bulmazsanız Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsiniz.</p>

      <h2 id="degisiklik">Değişiklikler</h2>
      <p>Bu metni güncellediğimizde “Son güncelleme” tarihini değiştiririz. Önemli değişiklikleri sitede duyururuz.</p>
    </YasalSayfa>
  );
}
