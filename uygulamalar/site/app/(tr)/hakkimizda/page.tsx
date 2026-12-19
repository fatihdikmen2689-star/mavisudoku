import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';

export const generateMetadata = () => yerelMeta({
  title: 'Hakkımızda',
  description: 'MaviSudoku, Türkçe, ücretsiz ve sade bir sudoku sitesi: her bulmaca tek çözümlü, zorluk tekniklere göre belirlenir, çocuk sayfaları reklamsızdır.',
  alternates: { canonical: '/hakkimizda' },
}, '/hakkimizda');

export default async function Hakkimizda() {
  const ç = await cevirmen();
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], [ç('Hakkımızda'), '/hakkimizda']]} baslik={ç('Sudokuyu sevenler için.')}
        aciklama={ç('MaviSudoku, Türkçe, ücretsiz ve sade bir sudoku yeri. Amacımız basit: her gün iyi bir bulmaca ve rahatsız etmeyen bir deneyim.')} />
      <article className="makale">
        <h2 style={{ marginTop: 0 }}><Ç>Bulmacalarımız</Ç></h2>
        <p><Ç>Bulmacaları kendi geliştirdiğimiz sudoku motoru üretir. Her bulmacanın tek bir çözümü vardır ve tahmin yürütmeden, yalnızca mantıkla çözülebilir. Zorluk seviyesini ipucu sayısına göre değil, bulmacayı çözmek için gereken tekniklere göre belirleriz: Kolay bir bulmaca taramayla, Usta bir bulmaca X-Wing gibi ileri tekniklerle çözülür.</Ç></p>
        <h2><Ç>Neye önem veriyoruz</Ç></h2>
        <ul>
          <li><strong>Sadelik:</strong> <Ç>Bulmaca ekranında yalnızca bulmaca var. Reklamları oyunun akışını bozmayan yerlere koyarız.</Ç></li>
          <li><strong><Ç>Kişisel verilerinize saygı:</Ç></strong> <Ç>Üye olmadan oynarsınız; ilerlemeniz yalnızca kendi cihazınızda tutulur. Ayrıntılar</Ç> <Link href="/gizlilik"><Ç>gizlilik politikasında</Ç></Link>.</li>
          <li><strong><Ç>Çocuklar için güvenli alan:</Ç></strong> <Ç>Mini 4×4 ve 6×6 seviyeleri, sınıf sayfaları ve yazdırılabilir sudoku sayfalarında reklam yoktur.</Ç></li>
          <li><strong><Ç>Öğretmek:</Ç></strong> <Ç>İpucu cevabı doğrudan vermez; hangi tekniğin işe yaradığını gösterir.</Ç></li>
        </ul>
        <h2><Ç>Ücretsiz kalması için</Ç></h2>
        <p><Ç>MaviSudoku reklamlarla desteklenir. Kişiselleştirilmiş reklamlar yalnızca izin verirseniz gösterilir; tercihinizi sayfanın en altındaki “Çerez tercihleri” bağlantısıyla değiştirebilirsiniz.</Ç></p>
        <h2><Ç>Bize ulaşın</Ç></h2>
        <p><Ç>Öneri, hata bildirimi ya da iş birliği için</Ç> <Link href="/iletisim"><Ç>iletişim sayfasından</Ç></Link> <Ç>bize yazabilirsiniz.</Ç></p>
      </article>
    </main>
  );
}
