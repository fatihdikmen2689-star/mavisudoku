import Link from 'next/link';
import type { Metadata } from 'next';
import { PdfFormu } from '../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi, Sss } from '../../../bilesenler/Bolumler.tsx';
import { gununTohumu } from '../../../sunucu/yazdir.ts';
import { PDF_SAYFALARI } from '../../../lib/icerik/pdf-sayfalari.ts';
import { SINIFLAR } from '../../../lib/icerik/siniflar.ts';

export const revalidate = 3600;
export const metadata: Metadata = {
  title: 'Sudoku kitabı PDF: ücretsiz indir, cevaplı',
  description: 'Ücretsiz sudoku kitabı PDF: kolaydan çok zora cevaplı sudokuları indir, A4 kâğıda yazdır. Çocuklar için 4×4 ve 6×6 da var, her gün yeni bulmacalar.',
  alternates: { canonical: '/sudoku-kitabi' },
};

const SSS = [
  { s: 'Sudoku kitabı ücretsiz mi?', c: 'Evet. Buradaki PDF’ler ücretsizdir, üyelik gerekmez. İstediğin kadar indirip evde, okulda ya da iş yerinde yazdırabilirsin.' },
  { s: 'Kendi sudoku kitabımı nasıl yaparım?', c: 'Her seviyeden bir PDF indir, sırayla yazdır ve zımbala. Kolaydan başlayıp zora giden bir kitap olur. “Başka bulmacalar” düğmesiyle aynı seviyeden yeni setler de alabilirsin.' },
  { s: 'Cevap anahtarı var mı?', c: 'Var. Her PDF’in son sayfasında o PDF’teki bütün bulmacaların çözümü bulunur.' },
  { s: 'Çocuklar için sudoku kitabı var mı?', c: 'Var. Çocuk PDF’lerinde 4×4, 6×6 ve büyük kutulu 9×9 bulmacalar ile ad ve tarih satırı bulunur. Okul öncesi ve ilkokul için ayrı sayfalar da hazırladık.' },
];

/** Sudoku kitabı (PDF) sayfası · çocuklara da yönelik: reklam yok */
export default function SudokuKitabi() {
  const tohum = gununTohumu();
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Yazdırılabilir sudoku', '/yazdirilabilir-sudoku'], ['Sudoku kitabı', '/sudoku-kitabi']]} baslik="Sudoku kitabı (PDF)"
          aciklama="Kitapçıya gitmeden kendi sudoku kitabını yap: cevaplı bulmacaları PDF olarak indir, A4 kâğıda yazdır. Ücretsiz, üyelik gerekmez, bulmacalar her gün yenilenir." />
      </div>
      <section className="bolum bolum-gri" style={{ padding: '64px 0' }}>
        <div className="kap" style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          <div className="kart" style={{ flex: '1 1 360px', padding: 28 }}>
            <h2 className="h3" style={{ marginBottom: 6 }}>Yetişkinler için sudoku kitabı</h2>
            <p className="kucuk" style={{ marginBottom: 18, fontSize: 15 }}>9×9 sudoku, Kolay’dan Usta’ya. Sayfa başına 4 bulmaca, sonda cevap anahtarı.</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'seviye' }} />
          </div>
          <div className="kart" style={{ flex: '1 1 360px', padding: 28 }}>
            <h2 className="h3" style={{ marginBottom: 6 }}>Çocuklar için sudoku kitabı</h2>
            <p className="kucuk" style={{ marginBottom: 18, fontSize: 15 }}>4×4, 6×6 ve büyük kutulu 9×9; ad ve tarih satırı, kolaydan zora sıralı.</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk' }} />
          </div>
        </div>
      </section>
      <section className="kap-dar makale" style={{ paddingTop: 64 }}>
        <h2 style={{ marginTop: 0 }}>Seviyeye göre sudoku PDF’leri</h2>
        <ul>{PDF_SAYFALARI.map((x) => <li key={x.slug}><Link href={`/yazdirilabilir/${x.slug}`}>{x.ad}</Link></li>)}</ul>
        <h2>Çocuklar ve öğrenciler için</h2>
        <ul>
          <li><Link href="/okul-oncesi-sudoku">Okul öncesi sudoku (4×4)</Link></li>
          {SINIFLAR.map((x) => <li key={x.no}><Link href={`/${x.slug}`}>{x.no}. sınıf sudoku</Link></li>)}
        </ul>
        <h2>Kendi sudoku kitabını hazırlamak</h2>
        <ol>
          <li>Her seviyeden bir PDF indir: kolay, orta, zor, uzman ve çok zor.</li>
          <li>Sayfaları kolaydan zora sırayla yazdır; cevap anahtarlarını en sona koy.</li>
          <li>Zımbala ya da bir dosyaya tak. Bitince yeni setleri indirip kitabı büyütebilirsin.</li>
        </ol>
        <p>Takıldığın bir bulmacada <Link href="/sudoku-taktikleri/sudoku-cozme-yontemleri">sudoku çözme yöntemlerine</Link> göz atabilir ya da aynı seviyeyi ekranda <Link href="/kolay-sudoku-oyna">online oynayabilirsin</Link>.</p>
      </section>
      <Sss sorular={SSS} />
    </main>
  );
}
