import Link from 'next/link';
import { InstagramBaglanti } from '../../bilesenler/Instagram.tsx';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import type { Metadata } from 'next';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Hakkımızda',
  description: 'MaviSudoku, Türkçe, ücretsiz ve adil bir sudoku deneyimi sunar: her bulmaca tek çözümlü, sıralama hileye karşı korumalı, çocuk seviyeleri reklamsız.',
  alternates: { canonical: '/hakkimizda' },
};

export default async function Hakkimizda() {
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} />
      <main className="sayfa">
        <article className="makale" style={{ margin: '0 auto', maxWidth: 760 }}>
          <Maskot hal="selam" boyut={72} className="baslik-maskot" />
          <h1>Hakkımızda</h1>
          <InstagramBaglanti tur="satir" />
          <p className="giris-metni">MaviSudoku, sudokuyu sevenler için Türkçe, ücretsiz ve sade bir oyun yeri. Amacımız basit: her gün iyi bir bulmaca, adil bir sıralama ve rahatsız etmeyen bir deneyim.</p>

          <h2>Bulmacalarımız</h2>
          <p>Bulmacaları kendi geliştirdiğimiz sudoku motoru üretir. Her bulmacanın tek bir çözümü vardır ve tahmin yürütmeden, yalnızca mantıkla çözülebilir. Zorluk seviyesini ipucu sayısına göre değil, bulmacayı çözmek için gereken tekniklere göre belirleriz: Kolay bir bulmaca taramayla, Usta bir bulmaca ise X-Wing gibi ileri tekniklerle çözülür.</p>

          <h2>Neye önem veriyoruz</h2>
          <ul>
            <li><strong>Adil sıralama:</strong> Her bulmaca size bir kez gelir ve sıralamaya yalnızca ilk denemeniz girer. Süreler sunucuda da ölçülür.</li>
            <li><strong>Kişisel verilerinize saygı:</strong> Üye olmadan oynayabilirsiniz. Sıralamada nasıl görüneceğinizi siz seçersiniz. Verilerinizi satmayız. Ayrıntılar <Link href="/gizlilik">gizlilik politikasında</Link>.</li>
            <li><strong>Çocuklar için güvenli alan:</strong> Mini 4×4 ve 6×6 seviyeleri çocuklar için tasarlandı. Mobil uygulamada bu seviyelerde, sitede ise yazdırılabilir sudoku sayfasında reklam yoktur. 18 yaşından küçüklerin adı sıralamada gösterilmez.</li>
            <li><strong>Saygılı bir topluluk:</strong> Yorumlar yalnızca bulmacayı bitirenlere açıktır ve küfür filtresinden geçer.</li>
          </ul>

          <h2>Ücretsiz kalması için</h2>
          <p>MaviSudoku reklamlarla desteklenir. Reklamları oyunun akışını bozmayacak yerlere koyarız. Kişiselleştirilmiş reklamlar yalnızca izin verirseniz gösterilir.</p>

          <h2>Bize ulaşın</h2>
          <p>Öneri, hata bildirimi ya da iş birliği için <Link href="/iletisim">iletişim sayfasından</Link> bize yazabilirsiniz.</p>
        </article>
      </main>
    </>
  );
}
