import Link from 'next/link';
import type { Metadata } from 'next';
import { YasalSayfa } from '../../bilesenler/YasalSayfa.tsx';
import { VERI_SORUMLUSU as V, sorumluAdi } from '../../lib/yasal.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Kullanım koşulları',
  description: 'MaviSudoku web sitesi ve mobil uygulamalarının kullanım koşulları: üyelik, davranış kuralları, sıralama, yorumlar, fikri haklar ve sorumluluk.',
  alternates: { canonical: '/kullanim-kosullari' },
};

const BOLUMLER = [
  { id: 'taraflar', ad: 'Taraflar ve kapsam' },
  { id: 'hizmet', ad: 'Hizmet' },
  { id: 'uyelik', ad: 'Üyelik' },
  { id: 'hesap', ad: 'Hesap güvenliği' },
  { id: 'kurallar', ad: 'Davranış kuralları' },
  { id: 'siralama', ad: 'Sıralama, puan ve hile' },
  { id: 'yorumlar', ad: 'Yorumlar ve kullanıcı içeriği' },
  { id: 'fikri', ad: 'Fikri haklar ve yazdırılabilir sudokular' },
  { id: 'reklam', ad: 'Reklamlar ve dış bağlantılar' },
  { id: 'sorumluluk', ad: 'Hizmetin sürekliliği ve sorumluluk' },
  { id: 'fesih', ad: 'Hesabın kapatılması' },
  { id: 'degisiklik', ad: 'Koşullardaki değişiklikler' },
  { id: 'hukuk', ad: 'Uygulanacak hukuk' },
  { id: 'iletisim', ad: 'İletişim' },
];

export default function KullanimKosullari() {
  return (
    <YasalSayfa baslik="Kullanım koşulları" bolumler={BOLUMLER}
      ozet="MaviSudoku'yu kullanarak bu koşulları kabul etmiş olursunuz. Lütfen dikkatle okuyun; kısa ve anlaşılır tutmaya çalıştık.">

      <h2 id="taraflar">1. Taraflar ve kapsam</h2>
      <p>Bu koşullar, <strong>{sorumluAdi()}</strong> (&quot;MaviSudoku&quot;, &quot;biz&quot;) tarafından işletilen {V.site} web sitesi ve MaviSudoku mobil uygulamaları (birlikte &quot;Hizmet&quot;) ile Hizmet'i kullanan kişi (&quot;kullanıcı&quot;, &quot;siz&quot;) arasındaki ilişkiyi düzenler. Kişisel verilerinizin işlenmesi ayrıca <Link href="/gizlilik">Gizlilik politikası ve KVKK aydınlatma metninde</Link> açıklanmıştır.</p>

      <h2 id="hizmet">2. Hizmet</h2>
      <p>MaviSudoku; çevrim içi sudoku oynama, bulmaca bazında sıralama, yorum, arkadaşla oyna, sudoku taktik yazıları ve çocuklar için yazdırılabilir sudoku sunan ücretsiz bir hizmettir. Hizmet reklamlarla desteklenir. Herhangi bir özelliğin ücretli hale getirilmesi söz konusu olursa bu, önceden ve açıkça duyurulur; sizin onayınız olmadan ücret alınmaz.</p>

      <h2 id="uyelik">3. Üyelik</h2>
      <ul>
        <li>Üye olmadan misafir olarak oynayabilirsiniz. Yorum yazmak ve arkadaşla oynamak için üyelik gerekir.</li>
        <li>13 yaşından küçükler üye olamaz. 13–17 yaş arasındakiler ancak velilerinin bilgisi ve onayıyla üye olabilir.</li>
        <li>Kayıt sırasında verdiğiniz bilgilerin doğru olması gerekir. Doğum yılınız, yaşa bağlı korumaların (ör. 18 yaşından küçüklerin adının gösterilmemesi) doğru çalışması için kullanılır.</li>
        <li>Her kişi tek hesap açabilir. Rumuzunuz başkasını taklit eden, hakaret ya da müstehcenlik içeren, iletişim bilgisi barındıran bir ifade olamaz. Rumuz sonradan değiştirilemez.</li>
      </ul>

      <h2 id="hesap">4. Hesap güvenliği</h2>
      <p>Şifrenizi gizli tutmak ve başka hizmetlerde kullanmamak sizin sorumluluğunuzdadır. Hesabınızın izniniz dışında kullanıldığını düşünüyorsanız şifrenizi hemen değiştirin ve {V.destekEposta} adresine bildirin. MaviSudoku sizden hiçbir zaman e-postayla ya da mesajla şifrenizi istemez.</p>

      <h2 id="kurallar">5. Davranış kuralları</h2>
      <p>Hizmet'i kullanırken şunları yapmamayı kabul edersiniz:</p>
      <ul>
        <li>Küfür, hakaret, nefret söylemi, taciz, tehdit ya da müstehcen içerik paylaşmak,</li>
        <li>Kendinizin ya da başkasının kişisel bilgilerini (telefon, adres, sosyal medya hesabı vb.) paylaşmak,</li>
        <li>Reklam, spam ya da başka sitelere yönlendirme amaçlı içerik paylaşmak,</li>
        <li>Başka bir kişiyi ya da MaviSudoku'yu taklit etmek,</li>
        <li>Bulmacaları otomatik araçlarla çözmek, bot ya da betik kullanmak, sıralamayı birden çok hesapla ya da başka yollarla manipüle etmek,</li>
        <li>Hizmet'in güvenliğini aşmaya, sistemlere yetkisiz erişmeye, aşırı istekle hizmeti yavaşlatmaya çalışmak,</li>
        <li>Arkadaşla oyna davetlerini rahatsız edecek şekilde tekrar tekrar göndermek.</li>
      </ul>

      <h2 id="siralama">6. Sıralama, puan ve hile</h2>
      <ul>
        <li>Her bulmaca size yalnızca bir kez verilir ve sıralamaya yalnızca ilk denemeniz girer.</li>
        <li>Olağan dışı kısa süreler, sunucunun ölçtüğü sürelerle uyuşmayan sonuçlar ve hile şüphesi taşıyan diğer durumlar sıralamaya alınmayabilir ya da sonradan sıralamadan çıkarılabilir.</li>
        <li>Puanların, serilerin ve sıralamaların parasal bir değeri yoktur; başka bir şeye dönüştürülemez, devredilemez.</li>
        <li>İpucu sayısı her bulmacada sınırlıdır ve kullanılan her ipucu puanı düşürür.</li>
      </ul>

      <h2 id="yorumlar">7. Yorumlar ve kullanıcı içeriği</h2>
      <ul>
        <li>Yorumlar yalnızca o bulmacayı çözmüş üyeler tarafından yazılabilir. Yazdığınız içerikten siz sorumlusunuz.</li>
        <li>Yorumlar otomatik bir küfür filtresinden geçer; şüpheli bulunanlar onaydan sonra yayınlanır. Bu kurallara aykırı içerikleri önceden haber vermeksizin yayından kaldırabiliriz.</li>
        <li>Yorumunuzu Hizmet içinde yayınlamamız ve göstermemiz için bize ücretsiz, münhasır olmayan bir kullanım izni vermiş olursunuz. Bu izin yalnızca Hizmet ile sınırlıdır ve hesabınızı sildiğinizde yorumlarınızla birlikte sona erer.</li>
        <li>Hukuka aykırı bulduğunuz bir içeriği {V.iletisimEposta} adresine bildirebilirsiniz.</li>
      </ul>

      <h2 id="fikri">8. Fikri haklar ve yazdırılabilir sudokular</h2>
      <p>MaviSudoku adı, logosu, site tasarımı, yazılımı, bulmacaları ve taktik yazıları MaviSudoku'ya aittir ve izinsiz kopyalanamaz, çoğaltılamaz ya da ticari amaçla kullanılamaz.</p>
      <p><strong>Yazdırılabilir sudokular:</strong> Yazdırılabilir sayfadan indirdiğiniz PDF'leri kişisel kullanım, aile içi kullanım ve okullarda, kurslarda ücretsiz eğitim amacıyla çoğaltıp dağıtabilirsiniz. Bu PDF'ler satılamaz, ücretli bir ürünün parçası yapılamaz ve üzerlerindeki MaviSudoku ibaresi kaldırılamaz.</p>

      <h2 id="reklam">9. Reklamlar ve dış bağlantılar</h2>
      <p>Hizmet'te üçüncü taraflarca sunulan reklamlar ve başka sitelere bağlantılar bulunabilir. Bu sitelerin içeriğinden ve gizlilik uygulamalarından MaviSudoku sorumlu değildir. Reklam çerezleriyle ilgili ayrıntılar <Link href="/cerezler">Çerez politikasında</Link> yer alır.</p>

      <h2 id="sorumluluk">10. Hizmetin sürekliliği ve sorumluluk</h2>
      <p>Hizmet'i kesintisiz ve hatasız sunmak için çalışırız, ancak bakım, güncelleme ya da elimizde olmayan teknik sorunlar nedeniyle Hizmet geçici olarak kesilebilir. Özellikleri değiştirebilir, ekleyebilir ya da kaldırabiliriz. Hizmet ücretsiz sunulduğundan; kesinti, veri kaybı ya da hatalardan doğan dolaylı zararlardan, kanunun izin verdiği ölçüde sorumlu tutulamayız. Bu sınırlama, kasıt ve ağır ihmal halleri ile kanunen sınırlandırılamayan sorumluluklar için geçerli değildir.</p>

      <h2 id="fesih">11. Hesabın kapatılması</h2>
      <p>Hesabınızı dilediğiniz an profil sayfanızdan (mobil uygulamada Profil → Hesabı sil) kalıcı olarak silebilirsiniz. Bu koşulları ağır ya da tekrar eden şekilde ihlal eden hesapları uyararak ya da gerekli hallerde uyarmadan askıya alabilir veya kapatabiliriz.</p>

      <h2 id="degisiklik">12. Koşullardaki değişiklikler</h2>
      <p>Bu koşulları güncelleyebiliriz. Önemli değişiklikleri yürürlüğe girmeden önce sitede duyuruyla ya da üyelere e-postayla bildiririz. Değişiklikten sonra Hizmet'i kullanmaya devam etmeniz, güncel koşulları kabul ettiğiniz anlamına gelir; kabul etmiyorsanız hesabınızı silebilirsiniz.</p>

      <h2 id="hukuk">13. Uygulanacak hukuk</h2>
      <p>Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Tüketici sıfatıyla kullanan kişilerin, 6502 sayılı Tüketicinin Korunması Hakkında Kanun kapsamında tüketici hakem heyetlerine ve tüketici mahkemelerine başvurma hakları saklıdır.</p>

      <h2 id="iletisim">14. İletişim</h2>
      <p>Genel sorular: {V.iletisimEposta} · Hesap ve oyun sorunları: {V.destekEposta} · Kişisel veriler: {V.kvkkEposta}{V.adres ? <> · Adres: {V.adres}</> : null}</p>
    </YasalSayfa>
  );
}
