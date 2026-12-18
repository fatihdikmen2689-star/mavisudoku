import Link from 'next/link';
import type { Metadata } from 'next';
import { SayfaBasi, SeviyeKarolari } from '../../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../../bilesenler/Reklam.tsx';

export const metadata: Metadata = {
  title: 'Sudoku seviyeleri: kolaydan ekstreme 8 seviye',
  description: 'Mini 4×4 ve 6×6’dan Ekstrem’e sekiz sudoku seviyesi. Her seviyenin zorluğu, tahmini süresi ve hangi çözme tekniklerini gerektirdiği. Hemen ücretsiz oyna.',
  alternates: { canonical: '/sudoku-seviyeleri' },
};

export default function Seviyeler() {
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Seviyeler', '/sudoku-seviyeleri']]} baslik="Hangi seviye sana göre?"
          aciklama="Zorluğu ipucu sayısı değil, bulmacayı çözmek için gereken teknik belirler. Mini seviyeler çocuklar için; Kolay’dan Ekstrem’e her adımda biraz daha ileri bir yöntem gerekir." />
      </div>
      <section className="kap" style={{ paddingBottom: 80 }}>
        <SeviyeKarolari />
        <p className="kucuk" style={{ marginTop: 18 }}>Mini 4×4 ve 6×6 çocuklar içindir. Kolay ve mini seviyeleri <Link href="/yazdirilabilir-sudoku">yazdırabilirsin</Link>.</p>
      </section>
      <ReklamBolumu />
      <section className="bolum bolum-gri">
        <div className="kap-dar makale">
          <h2 style={{ marginTop: 0 }}>Seviyeler nasıl belirlenir?</h2>
          <p>Her bulmacayı, bir insanın çözerken kullanacağı tekniklerle baştan sona çözeriz. Yalnızca tarama ve tek aday yetiyorsa bulmaca Kolay, gizli tekli gerekiyorsa Orta, işaretleme ya da aday çiftleri gerekiyorsa Zor olur. Uzman seviye gizli çiftler ve üçlüler, Usta seviye X-Wing gibi ileri teknikler ister. Bilinen tekniklerin yetmediği bulmacalar Ekstrem’dir.</p>
          <p>Bu yüzden iki kolay bulmaca arasında süre farkı az olur ve bir seviyede rahatladığında bir üstüne geçmek doğal gelir. Teknikleri sırayla öğrenmek için <Link href="/sudoku-taktikleri">sudoku nasıl çözülür</Link> sayfasına bak.</p>
        </div>
      </section>
    </main>
  );
}
