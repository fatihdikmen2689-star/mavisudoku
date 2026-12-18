import Link from 'next/link';
import type { Metadata } from 'next';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description: 'MaviSudoku, Türkçe, ücretsiz ve sade bir sudoku sitesi: her bulmaca tek çözümlü, zorluk tekniklere göre belirlenir, çocuk sayfaları reklamsızdır.',
  alternates: { canonical: '/hakkimizda' },
};

export default function Hakkimizda() {
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Hakkımızda', '/hakkimizda']]} baslik="Sudokuyu sevenler için."
        aciklama="MaviSudoku, Türkçe, ücretsiz ve sade bir sudoku yeri. Amacımız basit: her gün iyi bir bulmaca ve rahatsız etmeyen bir deneyim." />
      <article className="makale">
        <h2 style={{ marginTop: 0 }}>Bulmacalarımız</h2>
        <p>Bulmacaları kendi geliştirdiğimiz sudoku motoru üretir. Her bulmacanın tek bir çözümü vardır ve tahmin yürütmeden, yalnızca mantıkla çözülebilir. Zorluk seviyesini ipucu sayısına göre değil, bulmacayı çözmek için gereken tekniklere göre belirleriz: Kolay bir bulmaca taramayla, Usta bir bulmaca X-Wing gibi ileri tekniklerle çözülür.</p>
        <h2>Neye önem veriyoruz</h2>
        <ul>
          <li><strong>Sadelik:</strong> Bulmaca ekranında yalnızca bulmaca var. Reklamları oyunun akışını bozmayan yerlere koyarız.</li>
          <li><strong>Kişisel verilerinize saygı:</strong> Üye olmadan oynarsınız; ilerlemeniz yalnızca kendi cihazınızda tutulur. Ayrıntılar <Link href="/gizlilik">gizlilik politikasında</Link>.</li>
          <li><strong>Çocuklar için güvenli alan:</strong> Mini 4×4 ve 6×6 seviyeleri, sınıf sayfaları ve yazdırılabilir sudoku sayfalarında reklam yoktur.</li>
          <li><strong>Öğretmek:</strong> İpucu cevabı doğrudan vermez; hangi tekniğin işe yaradığını gösterir.</li>
        </ul>
        <h2>Ücretsiz kalması için</h2>
        <p>MaviSudoku reklamlarla desteklenir. Kişiselleştirilmiş reklamlar yalnızca izin verirseniz gösterilir; tercihinizi sayfanın en altındaki “Çerez tercihleri” bağlantısıyla değiştirebilirsiniz.</p>
        <h2>Bize ulaşın</h2>
        <p>Öneri, hata bildirimi ya da iş birliği için <Link href="/iletisim">iletişim sayfasından</Link> bize yazabilirsiniz.</p>
      </article>
    </main>
  );
}
