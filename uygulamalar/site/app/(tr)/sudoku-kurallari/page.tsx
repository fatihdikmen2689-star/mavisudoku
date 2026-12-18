import Link from 'next/link';
import type { Metadata } from 'next';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';
import { TAM_IZGARA, satirHucreleri, sutunHucreleri, kutuHucreleri } from '../../../lib/icerik/sekiller.ts';
import { TaktikSekil } from '../../../bilesenler/TaktikSekil.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';

export const metadata: Metadata = {
  title: 'Sudoku kuralları: su doku nasıl oynanır?',
  description: 'Sudoku kuralları: her satır, sütun ve 3×3 kutu 1-9 rakamlarını birer kez içerir. Mini 4×4 ve 6×6 sudoku kuralları, ipucu ve hata hakkı.',
  alternates: { canonical: '/sudoku-kurallari', languages: dilAlternatifleri({ tur: 'kurallar' }) },
};

const tam = Object.fromEntries(TAM_IZGARA.map((v, i) => [i, v]));

export default function Kurallar() {
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Öğren', '/sudoku-taktikleri'], ['Sudoku kuralları', '/sudoku-kurallari']]} baslik="Sudoku kuralları"
        aciklama="Tek bir kural var: her satır, her sütun ve kalın çizgili her kutu, rakamları birer kez içermelidir." />
      <article className="makale">
        <h2 style={{ marginTop: 0 }}>9×9 sudoku</h2>
        <p>Izgara 9 satır, 9 sütun ve 3×3 boyutunda 9 kutudan oluşur. Her birinde 1’den 9’a kadar rakamlar tam olarak bir kez bulunur. Aşağıda çözülmüş bir ızgarada bir satır, bir sütun ve bir kutu işaretli.</p>
        <div className="izgara-3" style={{ gap: 16 }}>
          <TaktikSekil sekil={{ rakamlar: tam, bolge: satirHucreleri(1), aciklama: 'Satır: 1–9 birer kez' }} />
          <TaktikSekil sekil={{ rakamlar: tam, bolge: sutunHucreleri(6), aciklama: 'Sütun: 1–9 birer kez' }} />
          <TaktikSekil sekil={{ rakamlar: tam, bolge: kutuHucreleri(4), aciklama: 'Kutu: 1–9 birer kez' }} />
        </div>
        <h2>Tahmin gerekmez</h2>
        <p>İyi bir sudokunun tek bir çözümü vardır ve bu çözüme yalnızca mantıkla ulaşılır. MaviSudoku’daki her bulmaca bu şekilde üretilir: tahmin edip geri dönmen gerekmez. Matematik de gerekmez; rakamlar yalnızca dokuz farklı semboldür.</p>
        <h2>Mini sudoku (4×4 ve 6×6)</h2>
        <p>Kural aynıdır, yalnızca rakam sayısı azalır. 4×4 ızgarada 1–4 rakamları ve 2×2 kutular, 6×6 ızgarada 1–6 rakamları ve 2×3 kutular kullanılır. Çocuklar ve sudokuyu yeni öğrenenler için idealdir; <Link href="/yazdirilabilir-sudoku">yazdırılabilir</Link> olarak da indirebilirsin.</p>
        <Reklam yer="icerik" bicim="yatay" dis={{ margin: '36px 0' }} />
        <h2>MaviSudoku’da oyun</h2>
        <ul>
          <li><strong>Hata ve ipucu hakkı:</strong> Her bulmacada 3 hata ve 3 ipucu hakkın var; Mini 4×4 ve 6×6’da 5’er. Hakkın bitince kısa bir reklam izleyerek 1 hak daha kazanabilirsin.</li>
          <li><strong>Puan:</strong> Seviyeye ve süreye göre kazanılır. Hedef süreden hızlı bitirirsen puanın artar; her hata ve ipucu puanı biraz düşürür. Seviyeler arasındaki fark büyük değildir: zor bir bulmaca kolay bir bulmacadan yaklaşık 1,5 kat fazla puan getirir.</li>
          <li><strong>İpucu:</strong> İpucu cevabı doğrudan vermez; önce hangi satıra, sütuna ya da kutuya bakman gerektiğini, sonra neden o rakamın geldiğini gösterir.</li>
          <li><strong>Not modu:</strong> Bir hücreye birden çok aday yazabilirsin. Doğru rakamı girdiğinde aynı satır, sütun ve kutudaki o rakamın notları kendiliğinden silinir.</li>
          <li><strong>Kayıt:</strong> Yarım bıraktığın bulmaca bu cihazda kaydedilir ve kaldığın yerden devam eder.</li>
        </ul>
        <p>Çözme tekniklerini öğrenmek için <Link href="/sudoku-taktikleri">sudoku nasıl çözülür</Link> sayfasına göz at.</p>
      </article>
      <div style={{ marginTop: 40 }}><Link href="/kolay-sudoku-oyna" className="dugme">Kolay sudoku ile başla</Link></div>
    </main>
  );
}
