import Link from 'next/link';
import type { Metadata } from 'next';
import { YasalSayfa } from '../../bilesenler/YasalSayfa.tsx';
import { CerezTercihButonu } from '../../bilesenler/CerezTercihButonu.tsx';
import { VERI_SORUMLUSU as V } from '../../lib/yasal.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Çerez politikası',
  description: 'MaviSudoku hangi çerezleri ve yerel depolama kayıtlarını, hangi amaçla ve ne kadar süreyle kullanır; tercihlerinizi nasıl değiştirirsiniz.',
  alternates: { canonical: '/cerezler' },
};

const BOLUMLER = [
  { id: 'nedir', ad: 'Çerez nedir' },
  { id: 'zorunlu', ad: 'Zorunlu çerezler ve yerel depolama' },
  { id: 'reklam', ad: 'Reklam çerezleri' },
  { id: 'tercih', ad: 'Tercihlerinizi değiştirme' },
  { id: 'mobil', ad: 'Mobil uygulama' },
  { id: 'iletisim', ad: 'İletişim' },
];

export default function Cerezler() {
  return (
    <YasalSayfa baslik="Çerez politikası" bolumler={BOLUMLER}
      ozet="Bu politika, MaviSudoku web sitesinde kullanılan çerezleri ve benzer teknolojileri, Kişisel Verileri Koruma Kurumu'nun Çerez Uygulamaları Hakkında Rehberi'ni esas alarak açıklar.">

      <h2 id="nedir">1. Çerez nedir</h2>
      <p>Çerezler, ziyaret ettiğiniz sitenin tarayıcınıza kaydettiği küçük metin dosyalarıdır. Yerel depolama (localStorage) da benzer şekilde tarayıcınızda bilgi saklar. Biz bunları yalnızca sitenin çalışması için ve ayrıca izin verirseniz reklam için kullanıyoruz. Analiz ya da izleme amaçlı çerez kullanmıyoruz.</p>

      <h2 id="zorunlu">2. Zorunlu çerezler ve yerel depolama</h2>
      <p>Bu kayıtlar, sizin istediğiniz hizmeti (oyun oynamak, giriş yapmak, tercihinizi hatırlamak) sunabilmemiz için zorunludur. KVKK'nın 5/2-c (sözleşmenin ifası) ve 5/2-f (meşru menfaat) bentlerine dayanır; bu nedenle izin istenmez, ama kapatılırlarsa site düzgün çalışmaz.</p>
      <div className="tablo-sar">
        <table>
          <thead><tr><th scope="col">Ad</th><th scope="col">Amaç</th><th scope="col">Süre</th><th scope="col">Taraf</th></tr></thead>
          <tbody>
            <tr><td>ms_oturum (çerez)</td><td>Giriş yaptığınızı hatırlar</td><td>30 gün ya da çıkışa kadar</td><td>Birinci taraf</td></tr>
            <tr><td>ms_misafir (çerez)</td><td>Üye olmadan oynarken misafir kimliğinizi, çözdüğünüz bulmacaları ve serinizi tanır</td><td>1 yıl</td><td>Birinci taraf</td></tr>
            <tr><td>ms_cerez (çerez)</td><td>Çerez tercihinizi hatırlar</td><td>180 gün</td><td>Birinci taraf</td></tr>
            <tr><td>ms:oyun:… (yerel depolama)</td><td>Yarım kalan bulmacanızdaki rakamları ve notları saklar; bulmaca bitince silinir</td><td>Bulmaca bitene kadar</td><td>Birinci taraf</td></tr>
            <tr><td>ms:ayar, ms:ilk-ipucu (yerel depolama)</td><td>Oyun ayarlarınızı ve ilk oyun tanıtımının gösterildiğini hatırlar; kişisel veri içermez</td><td>Siz silene kadar</td><td>Birinci taraf</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="reklam">3. Reklam çerezleri</h2>
      <p>MaviSudoku ücretsizdir ve reklamlarla desteklenir. Reklamlar Google AdSense tarafından sunulur.</p>
      <ul>
        <li><strong>Çerez tercihinizi yapmadan önce</strong> reklam isteği gönderilmez.</li>
        <li><strong>&quot;Tümünü kabul et&quot;</strong> seçerseniz Google, size ilgi alanlarınıza göre reklam gösterebilmek için reklam çerezleri kullanabilir. Bu işlem açık rızanıza dayanır (KVKK m. 5/1) ve Google'ın sunucuları yurt dışında olabilir.</li>
        <li><strong>&quot;Yalnızca gerekli&quot;</strong> seçerseniz reklam çerezlerine izin verilmez; Google yalnızca kişiselleştirilmemiş reklam gösterir.</li>
        <li>Çocuklara yönelik yazdırılabilir sudoku sayfasında reklam yoktur.</li>
      </ul>
      <p>Google'ın reklam çerezlerini nasıl kullandığını <a href="https://policies.google.com/technologies/ads?hl=tr">Google'ın reklam politikası sayfasında</a> okuyabilirsiniz.</p>

      <h2 id="tercih">4. Tercihlerinizi değiştirme</h2>
      <p>Tercihinizi her sayfanın en altındaki <strong>Çerez tercihlerim</strong> bağlantısıyla ya da şu düğmeyle istediğiniz an değiştirebilirsiniz: <CerezTercihButonu />.</p>
      <p>Tarayıcınızın ayarlarından çerezleri silebilir ya da engelleyebilirsiniz. Zorunlu çerezleri engellerseniz giriş yapamaz ve misafir olarak ilerlemenizi kaybedebilirsiniz.</p>

      <h2 id="mobil">5. Mobil uygulama</h2>
      <p>Mobil uygulamada çerez kullanılmaz. Oturum anahtarınız cihazınızın güvenli deposunda (iOS Anahtar Zinciri, Android Keystore), yarım kalan bulmacalarınız ise uygulamanın kendi deposunda saklanır. Reklamlar Google AdMob ile gösterilir; cihazınızın reklam kimliği yalnızca uygulamadaki <strong>Kişiselleştirilmiş reklamlar</strong> seçeneğini açarsanız kişiselleştirme için kullanılır. Bu seçenek varsayılan olarak kapalıdır. Mini (çocuk) seviyelerinde reklam gösterilmez.</p>

      <h2 id="iletisim">6. İletişim</h2>
      <p>Çerezlerle ilgili sorularınız için: <strong>{V.kvkkEposta}</strong>. Kişisel verilerinizle ilgili tüm haklarınız <Link href="/gizlilik">Gizlilik politikası ve KVKK aydınlatma metninde</Link> açıklanmıştır.</p>
    </YasalSayfa>
  );
}
