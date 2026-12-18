import Link from 'next/link';
import type { Metadata } from 'next';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';
import { cocukBulmacalari, gununTohumu, seviyeBulmacalari } from '../../../sunucu/yazdir.ts';
import { PDF_SAYFALARI } from '../../../lib/icerik/pdf-sayfalari.ts';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { PdfFormu } from '../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';

export const revalidate = 3600;
export const metadata: Metadata = {
  title: 'Sudoku PDF indir: ücretsiz yazdırılabilir sudoku',
  description: 'Ücretsiz sudoku indir ve yazdır: cevaplı sudoku bulmacaları PDF; kolay, orta, zor, uzman ve usta seviyede 9×9 sudoku; çocuklar için 4×4 ve 6×6. Cevap anahtarı dahil, her gün yeni bulmacalar.',
  alternates: { canonical: '/yazdirilabilir-sudoku', languages: dilAlternatifleri({ tur: 'yazdir' }) },
};

/** Çocuklara da yönelik sayfa: reklam yok */
export default function Yazdirilabilir() {
  const tohum = gununTohumu();
  const o9 = seviyeBulmacalari('kolay', 1, tohum)[0];
  const o4 = cocukBulmacalari(4, 1, tohum)[0];
  const o6 = cocukBulmacalari(6, 1, tohum)[0];
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Yazdırılabilir sudoku', '/yazdirilabilir-sudoku']]} baslik="Kâğıtta da güzel."
          aciklama="Sudoku PDF’ini indir ve yazdır. Ücretsiz, üyelik gerekmez. Her bulmacanın tek çözümü var; cevap anahtarı her PDF’in sonunda." />
      </div>
      <section className="kap" style={{ paddingBottom: 24 }}>
        <div className="izgara-2" style={{ gap: 16 }}>
          <div className="kart" style={{ padding: 32 }}>
            <p className="ust-baslik" style={{ fontSize: 15 }}>Çocuklar için</p>
            <h2 className="h3">4×4, 6×6 ve büyük 9×9</h2>
            <p className="kucuk" style={{ margin: '8px 0 24px', fontSize: 15 }}>Ad ve tarih satırı, kolaydan zora sıralı bulmacalar.</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk' }} />
          </div>
          <div className="kart" style={{ padding: 32 }}>
            <p className="ust-baslik" style={{ fontSize: 15 }}>9×9 · her yaş</p>
            <h2 className="h3">Kolay’dan Usta’ya</h2>
            <p className="kucuk" style={{ margin: '8px 0 24px', fontSize: 15 }}>Sayfa başına 4 bulmaca, alanda süre yazacak yer.</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'seviye' }} />
          </div>
        </div>
      </section>
      <section className="kap" style={{ padding: '48px 22px 24px' }}>
        <h2 className="h3" style={{ marginBottom: 18 }}>Bugünün PDF’lerinden</h2>
        <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          {o9 && <figure style={{ margin: 0, width: 240 }}><MiniIzgara bulmaca={o9.bulmaca} /><figcaption className="kucuk" style={{ marginTop: 8 }}>9×9 Kolay</figcaption></figure>}
          {o6 && <figure style={{ margin: 0, width: 190 }}><MiniIzgara bulmaca={o6.bulmaca} /><figcaption className="kucuk" style={{ marginTop: 8 }}>6×6</figcaption></figure>}
          {o4 && <figure style={{ margin: 0, width: 150 }}><MiniIzgara bulmaca={o4.bulmaca} /><figcaption className="kucuk" style={{ marginTop: 8 }}>4×4</figcaption></figure>}
        </div>
        <p style={{ marginTop: 28, display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {PDF_SAYFALARI.map((x) => <Link key={x.slug} href={`/yazdirilabilir/${x.slug}`} className="bag" style={{ fontSize: 15 }}>{x.ad}</Link>)}
        </p>
      </section>
      <section className="bolum bolum-gri" style={{ marginTop: 56 }}>
        <div className="kap-dar makale">
          <h2 style={{ marginTop: 0 }}>Sudoku kitabı yerine ücretsiz PDF</h2>
          <p>Bulmacalar her gün yenilenir; “Başka bulmacalar” düğmesiyle istediğin kadar farklı set indirebilirsin. Yolculukta, bekleme salonunda ya da sınıfta çözebileceğin sudokulara kitap almadan ulaşırsın. Kâğıtta takılırsan <Link href="/sudoku-taktikleri/sudoku-cozme-yontemleri">sudoku çözme yöntemlerine</Link> göz at.</p>
          <h2>Anne babalar ve öğretmenler için</h2>
          <ul>
            <li>İlk bulmacada kuralı birlikte söyleyin: “Her satırda, her sütunda ve her kalın kutuda her rakam bir kez.”</li>
            <li>Takıldığında hangi rakamın eksik olduğunu sormak, cevabı söylemekten daha öğreticidir.</li>
            <li>Kurşun kalem ve silgi kullanmak hatadan korkmayı azaltır.</li>
            <li>4×4 kolay gelmeye başlayınca 6×6’ya, o da kolaylaşınca büyük kutulu 9×9’a geçin. Ekranda <Link href="/4x4-sudoku-oyna">Mini 4×4</Link> ve <Link href="/6x6-sudoku-oyna">Mini 6×6</Link> da var.</li>
            <li>Sınıfa göre sayfalar: <Link href="/1-sinif-sudoku">1. sınıf</Link>, <Link href="/2-sinif-sudoku">2. sınıf</Link> ve <Link href="/3-sinif-sudoku">3. sınıf sudoku</Link>.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
