import Link from 'next/link';
import type { Metadata } from 'next';
import { YasalSayfa } from '../../bilesenler/YasalSayfa.tsx';
import { VERI_SORUMLUSU as V, sorumluAdi } from '../../lib/yasal.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Gizlilik politikası ve KVKK aydınlatma metni',
  description: 'MaviSudoku hangi kişisel verileri, hangi amaçla ve hangi hukuki sebeple işler; kimlerle paylaşır, ne kadar saklar ve KVKK kapsamındaki haklarınızı nasıl kullanırsınız.',
  alternates: { canonical: '/gizlilik' },
};

const BOLUMLER = [
  { id: 'kisaca', ad: 'Kısaca' },
  { id: 'sorumlu', ad: 'Veri sorumlusu' },
  { id: 'veriler', ad: 'İşlediğimiz kişisel veriler' },
  { id: 'amaclar', ad: 'Amaçlar ve hukuki sebepler' },
  { id: 'yontem', ad: 'Verileri nasıl topluyoruz' },
  { id: 'aktarim', ad: 'Kimlere aktarıyoruz' },
  { id: 'gorunen', ad: 'Herkese açık görünen bilgiler' },
  { id: 'cocuklar', ad: 'Çocuklar ve 18 yaşından küçükler' },
  { id: 'saklama', ad: 'Saklama süreleri' },
  { id: 'guvenlik', ad: 'Güvenlik önlemleri' },
  { id: 'haklar', ad: 'KVKK kapsamındaki haklarınız' },
  { id: 'basvuru', ad: 'Başvuru yolları' },
  { id: 'degisiklik', ad: 'Bu metindeki değişiklikler' },
];

export default function Gizlilik() {
  return (
    <YasalSayfa baslik="Gizlilik politikası ve KVKK aydınlatma metni" bolumler={BOLUMLER}
      ozet="Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (KVKK) 10. maddesi kapsamında, MaviSudoku web sitesini ve mobil uygulamalarını kullanırken kişisel verilerinizin nasıl işlendiğini açıklar.">

      <h2 id="kisaca">1. Kısaca</h2>
      <ul>
        <li>Üye olmadan oynayabilirsiniz. Misafirlerden ad, e-posta ya da telefon istemiyoruz.</li>
        <li>Üye olurken yalnızca oyun ve sıralama için gereken bilgileri (ad, soyad, rumuz, e-posta, doğum yılı) alıyoruz.</li>
        <li>Sıralamada adınızla mı rumuzunuzla mı görüneceğinizi siz seçersiniz. 18 yaşından küçüklerin yalnızca rumuzu görünür.</li>
        <li>Kişisel verilerinizi satmıyoruz.</li>
        <li>Kişiselleştirilmiş reklamlar yalnızca izin verirseniz gösterilir. Çocuklara yönelik Mini seviyelerde ve yazdırılabilir sayfada reklam yoktur.</li>
        <li>Verilerinizin bir kopyasını profilinizden indirebilir, hesabınızı ve ona bağlı her şeyi istediğiniz an silebilirsiniz.</li>
      </ul>

      <h2 id="sorumlu">2. Veri sorumlusu</h2>
      <p>
        Kişisel verileriniz, veri sorumlusu sıfatıyla <strong>{sorumluAdi()}</strong> tarafından işlenmektedir
        {V.adres ? <> (adres: {V.adres}{V.mersis ? `, MERSİS: ${V.mersis}` : ''})</> : null}.
        KVKK ile ilgili her türlü soru ve talebiniz için: <strong>{V.kvkkEposta}</strong>{V.kep ? <> · KEP: {V.kep}</> : null}.
      </p>

      <h2 id="veriler">3. İşlediğimiz kişisel veriler</h2>
      <div className="tablo-sar">
        <table>
          <thead><tr><th scope="col">Veri kategorisi</th><th scope="col">Veriler</th><th scope="col">Kimden</th></tr></thead>
          <tbody>
            <tr><td>Kimlik</td><td>Ad, soyad, rumuz, doğum yılı</td><td>Üyeler</td></tr>
            <tr><td>İletişim</td><td>E-posta adresi</td><td>Üyeler</td></tr>
            <tr><td>Google ile giriş</td><td>"Google ile devam et"i seçerseniz Google'ın bize ilettiği hesap kimliği (Google'ın size verdiği sayısal kimlik), doğrulanmış e-posta adresiniz, adınız ve soyadınız. Google şifrenizi, kişilerinizi ya da başka Google verilerinizi almayız. Ad ve soyadınızı kayıt sırasında değiştirebilirsiniz. Giriş yapmamış ziyaretçilere Google'ın "… olarak devam et" penceresi gösterilebilir; bu pencereyi Google sunar ve siz "devam et"i seçmedikçe bize hiçbir bilgi iletilmez.</td><td>Google ile giriş yapan üyeler</td></tr>
            <tr><td>Oyun ve işlem bilgileri</td><td>Açılan ve çözülen bulmacalar, süre, hata ve ipucu sayısı, puan, seri, arkadaşla oynanan maçlar (rakibin rumuzu dahil), yazılan yorumlar</td><td>Üyeler ve misafirler</td></tr>
            <tr><td>Çevrimiçi durumu</td><td>Sitede en son ne zaman bulunduğunuz (açık sekmeden dakikada bir güncellenir), "listede görün" tercihiniz, engellediğiniz üyeler, rastgele rakip ararken seçtiğiniz seviye</td><td>Üyeler</td></tr>
            <tr><td>Ziyaret istatistiği (çerezsiz)</td><td>Hangi sayfanın kaç kez görüntülendiğine dair günlük toplam sayılar; ziyaretin hangi sayfadan başladığı, hangi siteden ya da etiketli bağlantıdan gelindiği (yalnızca site adı, ör. google) ve kaba cihaz türü (telefon/tablet/bilgisayar ve işletim sistemi) için günlük toplam sayılar; tekil ziyaretçi sayısı için IP adresi ve tarayıcı bilgisinden günlük değişen, geri çevrilemeyen bir özet (ham IP saklanmaz, özet en geç 2 gün içinde silinir). Kişi bazında iz tutulmaz, üçüncü taraf ölçüm aracı kullanılmaz.</td><td>Tüm ziyaretçiler</td></tr>
            <tr><td>Arkadaş listesi ve bildirim aboneliği</td><td>Arkadaş olarak eklediğiniz rumuzlar; davet bildirimlerini açtıysanız tarayıcınızın bildirim servisinin verdiği adres (bildirimler içeriksiz gönderilir, metin cihazınız siteye bağlanınca gösterilir)</td><td>Üyeler</td></tr>
            <tr><td>Misafir kimliği</td><td>Sistemin rastgele verdiği misafir adı (ör. misafir1234) ve cihazınızda saklanan misafir anahtarı</td><td>Misafirler</td></tr>
            <tr><td>İşlem güvenliği</td><td>Şifrenizin geri çevrilemez özeti (şifrenin kendisi değil), oturum anahtarlarının özeti, IP adresinden türetilen karma değer, giriş ve şifre sıfırlama denemeleri, barındırma ve güvenlik hizmetlerinin tuttuğu erişim kayıtları (IP adresi, tarih-saat, tarayıcı bilgisi)</td><td>Üyeler ve misafirler</td></tr>
            <tr><td>Tercihler</td><td>Sıralamada görünüm ve yaş gösterimi tercihi, çerez tercihi, kişiselleştirilmiş reklam tercihi</td><td>Üyeler ve misafirler</td></tr>
            <tr><td>Pazarlama izni</td><td>Ticari elektronik ileti (e-posta) izninizin olup olmadığı ve verildiği tarih</td><td>İzin veren üyeler</td></tr>
            <tr><td>Reklam</td><td>Reklam çerezleri ve mobil reklam kimliği: yalnızca kişiselleştirilmiş reklama izin verdiyseniz, reklam hizmeti tarafından</td><td>İzin veren ziyaretçiler</td></tr>
          </tbody>
        </table>
      </div>
      <p>Özel nitelikli kişisel veri (sağlık, inanç, biyometrik veri vb.) toplamıyoruz. Yorumlarınıza bu tür bilgiler yazmamanızı rica ederiz.</p>

      <h2 id="amaclar">4. Amaçlar ve hukuki sebepler</h2>
      <div className="tablo-sar">
        <table>
          <thead><tr><th scope="col">Amaç</th><th scope="col">Hukuki sebep (KVKK)</th></tr></thead>
          <tbody>
            <tr><td>Üyelik hesabını oluşturmak ve yönetmek, oyunu sunmak, ilerlemenizi kaydetmek, her bulmacanın size bir kez gelmesini sağlamak, sıralama ve seri hesaplamak, arkadaşla oyna ve yorum özelliklerini sunmak</td><td>Sözleşmenin kurulması ve ifası için gerekli olması (m. 5/2-c)</td></tr>
            <tr><td>Sıralamada seçtiğiniz adın (ve izin verdiyseniz yaşınızın) gösterilmesi</td><td>Sözleşmenin ifası (m. 5/2-c), sizin seçtiğiniz görünüm ayarına göre</td></tr>
            <tr><td>Şifre sıfırlama gibi hizmetle ilgili zorunlu bilgilendirme e-postaları göndermek</td><td>Sözleşmenin ifası (m. 5/2-c)</td></tr>
            <tr><td>Hesap ve sistem güvenliğini sağlamak, hileyi ve kötüye kullanımı (sahte hesap, otomatik istekler, küfürlü içerik) önlemek, istek sınırlarını uygulamak</td><td>Temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatimiz (m. 5/2-f)</td></tr>
            <tr><td>Yetkili kamu kurum ve kuruluşlarının kanuna dayalı taleplerini karşılamak, mevzuattan doğan kayıt yükümlülüklerini yerine getirmek</td><td>Kanunlarda açıkça öngörülmesi ve hukuki yükümlülüğümüzü yerine getirmek (m. 5/2-a, m. 5/2-ç)</td></tr>
            <tr><td>Olası uyuşmazlıklarda hakların tesisi, kullanılması veya korunması</td><td>m. 5/2-e</td></tr>
            <tr><td>Turnuva, yenilik ve kampanya duyurularını e-postayla göndermek</td><td>Açık rızanız (m. 5/1) ve 6563 sayılı Kanun kapsamındaki onayınız. İsteğe bağlıdır, dilediğiniz an geri alabilirsiniz.</td></tr>
            <tr><td>Kişiselleştirilmiş reklam göstermek</td><td>Açık rızanız (m. 5/1). Çerez bandındaki ya da uygulamadaki tercihinizle verilir, dilediğiniz an değiştirilebilir.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="yontem">5. Verileri nasıl topluyoruz</h2>
      <p>Kişisel verileriniz; web sitesindeki ve mobil uygulamadaki formlar (kayıt, giriş, yorum, profil ayarları), oyun sırasında oluşan kayıtlar ve çerezler ile cihazınızdaki yerel depolama aracılığıyla, kısmen ya da tamamen otomatik yollarla elektronik ortamda toplanır. Çerezlerle ilgili ayrıntılar <Link href="/cerezler">Çerez politikasında</Link> yer alır.</p>

      <h2 id="aktarim">6. Kimlere aktarıyoruz</h2>
      <p>Kişisel verilerinizi satmıyor ve pazarlama amacıyla üçüncü kişilerle paylaşmıyoruz. Hizmeti sunabilmek için verileriniz, yalnızca yukarıdaki amaçlarla ve gerektiği kadarıyla şu alıcı gruplarına aktarılabilir:</p>
      <ul>
        <li><strong>Barındırma ve veritabanı hizmeti sağlayıcıları:</strong> sitenin ve verilerin tutulduğu sunucular.</li>
        <li><strong>İçerik dağıtım ve güvenlik hizmeti sağlayıcıları:</strong> sitenin hızlı ve saldırılara karşı korunarak çalışması için.</li>
        <li><strong>E-posta gönderim hizmeti sağlayıcısı:</strong> şifre sıfırlama ve (izin verdiyseniz) duyuru e-postaları için.</li>
        <li><strong>Reklam hizmeti sağlayıcısı (Google):</strong> reklam gösterimi için. Kişiselleştirilmiş reklam yalnızca izninizle yapılır.</li>
        <li><strong>Yetkili kamu kurum ve kuruluşları ile yargı mercileri:</strong> kanunen zorunlu olduğunda.</li>
      </ul>
      <p>Bu hizmet sağlayıcılardan bazılarının sunucuları yurt dışında bulunabilir. Yurt dışına aktarım, KVKK'nın 9. maddesi ve Kişisel Verilerin Yurt Dışına Aktarılmasına İlişkin Usul ve Esaslar Hakkında Yönetmelik'te öngörülen uygun güvenceler (ör. Kurul'un yayımladığı standart sözleşmeler) sağlanarak yapılır. Güncel hizmet sağlayıcı listesini <strong>{V.kvkkEposta}</strong> adresinden isteyebilirsiniz.</p>

      <h2 id="gorunen">7. Herkese açık görünen bilgiler</h2>
      <ul>
        <li><strong>Sıralamalar:</strong> rumuzunuz ya da (18 yaş ve üzerindeyseniz ve siz seçtiyseniz) adınız soyadınız; izin verdiyseniz yaşınız; süre, hata sayısı ve puan. Misafirler misafir adıyla görünür.</li>
        <li><strong>Yorumlar:</strong> yorum metni, sıralamadaki görünen adınız ve çözüm süreniz.</li>
        <li><strong>Arkadaşla oyna:</strong> rumuzunuzu bilen üyeler size davet gönderebilir. Maçta karşı tarafa yalnızca rumuzunuz ve ilerlemeniz görünür.</li>
        <li><strong>Çevrimiçi listesi:</strong> "Listede görün" açıksa, son iki dakikada sitede bulunduğunuz sürece diğer üyeler "Arkadaşla Oyna" sayfasında yalnızca rumuzunuzu görür ve size davet gönderebilir. 18 yaşından küçük üyelerde bu ayar başlangıçta kapalıdır; dilediğiniz zaman açıp kapatabilir, istemediğiniz üyeleri engelleyebilirsiniz. Son görülme bilgisi yalnızca bu liste için tutulur ve hesabınızla birlikte silinir.</li>
        <li><strong>Arkadaş listesi ve bildirimler:</strong> Bir üyeyi rumuzuyla arkadaş listenize eklediğinizde karşı tarafın onayı gerekmez; listede yalnızca rumuzu ve (görünmeyi seçtiyse) çevrimiçi olup olmadığı görünür. Davet bildirimlerini açarsanız tarayıcınızın bildirim servisi (ör. Google, Apple, Mozilla) size yalnızca içeriksiz bir uyarı iletir; bildirimleri istediğiniz an kapatabilirsiniz.</li>
      </ul>
      <p>Bu ayarları profilinizden dilediğiniz an değiştirebilirsiniz. E-posta adresiniz ve doğum yılınız hiçbir yerde herkese açık gösterilmez.</p>

      <h2 id="cocuklar">8. Çocuklar ve 18 yaşından küçükler</h2>
      <ul>
        <li>13 yaşından küçükler üye olamaz. Misafir olarak oynayabilirler; misafirlerden kimlik ya da iletişim bilgisi istenmez.</li>
        <li>13–17 yaş arasındaki kullanıcılar ancak velilerinin bilgisi ve onayıyla üye olabilir; kayıt sırasında bu onay ayrıca istenir.</li>
        <li>18 yaşından küçüklerin sıralamada yalnızca rumuzu görünür; adları, soyadları ve yaşları gösterilmez.</li>
        <li>Çocuklara yönelik Mini 4×4 ve 6×6 seviyelerinde (mobil uygulamada) ve yazdırılabilir sudoku sayfasında reklam gösterilmez. Sitede gösterilen reklamlar aile dostu içerikle sınırlandırılır.</li>
        <li>Bir çocuğun bilginiz dışında üye olduğunu düşünüyorsanız {V.kvkkEposta} adresine yazın; hesabı sileriz.</li>
      </ul>

      <h2 id="saklama">9. Saklama süreleri</h2>
      <div className="tablo-sar">
        <table>
          <thead><tr><th scope="col">Veri</th><th scope="col">Süre</th></tr></thead>
          <tbody>
            <tr><td>Üyelik bilgileri, oyun kayıtları, yorumlar, maçlar</td><td>Hesabınız açık kaldığı sürece. Hesabınızı sildiğinizde hepsi derhal silinir; yedeklerden en geç 30 gün içinde silinir.</td></tr>
            <tr><td>Misafir kayıtları</td><td>Son etkinlikten itibaren 12 ay. Üye olduğunuzda misafir kayıtlarınız hesabınıza aktarılır.</td></tr>
            <tr><td>Oturum anahtarları</td><td>30 gün ya da çıkış yapana kadar</td></tr>
            <tr><td>Şifre sıfırlama bağlantıları</td><td>1 saat geçerli; kayıt en geç 1 gün sonra silinir</td></tr>
            <tr><td>Ticari ileti izni</td><td>İzni geri alana kadar; izin ve ret kayıtları mevzuatın öngördüğü süre boyunca</td></tr>
            <tr><td>Erişim kayıtları (IP adresi, tarih-saat)</td><td>Güvenlik ve mevzuattan doğan yükümlülükler için gereken süre, en fazla 2 yıl</td></tr>
          </tbody>
        </table>
      </div>
      <p>Süresi dolan veriler, Kişisel Verilerin Silinmesi, Yok Edilmesi veya Anonim Hale Getirilmesi Hakkında Yönetmelik'e uygun olarak silinir ya da anonim hale getirilir. Anonim hale getirilmiş istatistikler (ör. bir bulmacanın kaç kez çözüldüğü) kişisel veri sayılmaz ve saklanabilir.</p>

      <h2 id="guvenlik">10. Güvenlik önlemleri</h2>
      <ul>
        <li>Şifreler yalnızca geri çevrilemez özet (scrypt) olarak saklanır; şifrenizi biz de göremeyiz.</li>
        <li>Oturum ve şifre sıfırlama anahtarları veritabanında yalnızca özet olarak tutulur.</li>
        <li>Tüm bağlantılar şifrelidir (HTTPS). Oturum çerezleri tarayıcı betiklerinin erişemeyeceği şekilde (httpOnly) ayarlanır.</li>
        <li>Giriş, kayıt, davet ve şifre sıfırlama isteklerine kötüye kullanımı önleyen sınırlar uygulanır.</li>
        <li>Verilere erişim, hizmetin işletilmesi için gereken kişilerle sınırlıdır.</li>
      </ul>
      <p>Bir veri ihlali olması halinde KVKK'nın 12. maddesi uyarınca Kişisel Verileri Koruma Kurulu'na ve etkilenen kişilere bildirim yapılır.</p>

      <h2 id="haklar">11. KVKK kapsamındaki haklarınız</h2>
      <p>KVKK'nın 11. maddesi uyarınca, veri sorumlusuna başvurarak:</p>
      <ol type="a">
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
        <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
        <li>İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
        <li>(e) ve (f) bentleri uyarınca yapılan işlemlerin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
        <li>Kanuna aykırı işleme sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
      </ol>
      <p>haklarına sahipsiniz.</p>

      <h2 id="basvuru">12. Başvuru yolları</h2>
      <p><strong>Kendiniz hemen yapabilecekleriniz:</strong> Profil sayfanızdaki <em>Verilerimi indir</em> ile verilerinizin bir kopyasını alabilir, <em>Hesabımı sil</em> ile hesabınızı ve ona bağlı tüm verileri kalıcı olarak silebilirsiniz. Ad soyad ve görünüm ayarlarınızı da profilinizden düzeltebilirsiniz.</p>
      <p><strong>Yazılı başvuru:</strong> Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca başvurunuzu;</p>
      <ul>
        <li>Sistemimizde kayıtlı e-posta adresinizden <strong>{V.kvkkEposta}</strong> adresine e-posta göndererek,</li>
        {V.adres ? <li>{V.adres} adresine ıslak imzalı dilekçeyle,</li> : <li>veri sorumlusunun yukarıda belirtilen adresine ıslak imzalı dilekçeyle,</li>}
        <li>{V.kep ? `${V.kep} adresine` : 'veri sorumlusunun kayıtlı elektronik posta (KEP) adresine'} KEP, güvenli elektronik imza veya mobil imza ile</li>
      </ul>
      <p>iletebilirsiniz. Başvurunuzda adınız soyadınız, (yazılı başvuruda) imzanız, tebligata esas adresiniz ya da e-posta adresiniz ve talebinizin konusu bulunmalıdır. Başvurunuzu en geç 30 gün içinde ücretsiz olarak yanıtlarız; işlemin ayrıca bir maliyet gerektirmesi halinde Kurul'un belirlediği tarifedeki ücret alınabilir. Başvurunuz reddedilir, yanıtı yetersiz bulursanız ya da süresinde yanıt verilmezse, Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.</p>

      <h2 id="degisiklik">13. Bu metindeki değişiklikler</h2>
      <p>Bu metni hizmetteki ya da mevzuattaki değişikliklere göre güncelleyebiliriz. Güncel metin her zaman bu sayfada yer alır; önemli değişiklikleri üyelere e-postayla ya da sitede duyuruyla bildiririz.</p>
    </YasalSayfa>
  );
}
