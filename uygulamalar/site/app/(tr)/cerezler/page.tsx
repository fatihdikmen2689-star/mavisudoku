import type { Metadata } from 'next';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';
import { YasalSayfa } from '../../../bilesenler/YasalSayfa.tsx';
import { CerezTercihi } from '../../../bilesenler/CerezBandi.tsx';
import { VERI_SORUMLUSU as V } from '../../../lib/icerik/yasal.ts';

export const metadata: Metadata = { title: 'Çerez politikası', description: 'MaviSudoku’da kullanılan çerezler ve tarayıcı depolaması: ne işe yaradıkları, ne kadar kaldıkları ve tercihinizi nasıl değiştireceğiniz.', alternates: { canonical: '/cerezler', languages: dilAlternatifleri({ tur: 'cerezler' }) } };

const BOLUMLER = [{ id: 'nedir', ad: 'Çerez nedir?' }, { id: 'zorunlu', ad: 'Zorunlu çerezler' }, { id: 'depolama', ad: 'Tarayıcı depolaması' }, { id: 'reklam', ad: 'Reklam çerezleri' }, { id: 'analitik', ad: 'İstatistik (Google Analytics)' }, { id: 'tercih', ad: 'Tercihinizi değiştirme' }];

export default function Cerezler() {
  return (
    <YasalSayfa baslik="Çerez politikası" ozet="Siteyi çalıştırmak için birkaç zorunlu çerez kullanırız. Reklam çerezleri yalnızca izin verirseniz kişiselleştirme için kullanılır." bolumler={BOLUMLER} adres="/cerezler">
      <h2 id="nedir">Çerez nedir?</h2>
      <p>Çerez, bir sitenin tarayıcınıza kaydettiği küçük bir metin dosyasıdır. Sizi tekrar tanımak, tercihlerinizi hatırlamak ya da güvenliği sağlamak için kullanılır.</p>

      <h2 id="zorunlu">Zorunlu çerezler</h2>
      <p>Bu çerezler olmadan site düzgün çalışmaz; izninize bağlı değildir.</p>
      <table>
        <thead><tr><th>Çerez</th><th>Amaç</th><th>Süre</th></tr></thead>
        <tbody>
          <tr><td>ms_oyuncu</td><td>Oyuncu kimliğiniz: sonuçlarınızın, puanınızın ve odalarınızın size ait olduğunu tanır</td><td>400 gün</td></tr>
          <tr><td>ms_cerez</td><td>Çerez tercihinizi hatırlar</td><td>180 gün</td></tr>
          <tr><td>ms_google_durum</td><td>Google ile girişte sahte istekleri engeller (yalnızca giriş sırasında)</td><td>10 dakika</td></tr>
          <tr><td>ms_yonetim</td><td>Yalnızca site yöneticilerinin panel oturumu</td><td>12 saat</td></tr>
        </tbody>
      </table>

      <h2 id="depolama">Tarayıcı depolaması</h2>
      <p>Yarım kalan bulmacalar, en iyi süreler ve günlük seri tarayıcınızın yerel deposunda (localStorage, “ms:” ile başlayan kayıtlar) tutulur. Bu bilgiler bize gönderilmez; tarayıcı verilerini silerek temizleyebilirsiniz.</p>

      <h2 id="reklam">Reklam çerezleri</h2>
      <p>Site reklamlarla desteklenir. Reklam gösterildiğinde Google’ın reklam hizmetleri çerez kullanabilir. Çerez bandında <strong>“Tümünü kabul et”</strong> seçerseniz reklamlar ilgi alanlarınıza göre kişiselleştirilir; <strong>“Yalnızca gerekli”</strong> seçerseniz kişiselleştirilmemiş reklam istenir. Seçim yapana kadar reklam isteği gönderilmez. Çocuklara yönelik sayfalarda reklam yoktur.</p>

      <h2 id="analitik">İstatistik (Google Analytics)</h2>
      <p>Sitenin nasıl kullanıldığını anlamak için Google Analytics kullanırız (hangi sayfaların açıldığı, ziyaretçilerin hangi ülke ya da şehirden ve hangi cihazdan geldiği gibi toplu bilgiler). Çerez bandında <strong>“Tümünü kabul et”</strong> seçerseniz Google Analytics <code>_ga</code> ve <code>_ga_*</code> çerezlerini (en fazla 2 yıl) kullanır. <strong>“Yalnızca gerekli”</strong> seçerseniz ya da henüz seçim yapmadıysanız çerez yazılmaz; Google’a yalnızca çerezsiz, kimliksiz sayım sinyalleri gider. Bu verilerle sizi tanımayız ve bunları reklam için satmayız.</p>
      <h2 id="tercih">Tercihinizi değiştirme</h2>
      <p>Tercihinizi istediğiniz an değiştirebilirsiniz: <CerezTercihi />. Sayfanın en altındaki “Çerez tercihleri” bağlantısı da aynı işi görür. Sorularınız için: {V.iletisimEposta}</p>
    </YasalSayfa>
  );
}
