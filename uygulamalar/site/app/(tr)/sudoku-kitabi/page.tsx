import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { PdfFormu } from '../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi, Sss } from '../../../bilesenler/Bolumler.tsx';
import { gununTohumu } from '../../../sunucu/yazdir.ts';
import { PDF_SAYFALARI } from '../../../lib/icerik/pdf-sayfalari.ts';
import { SINIFLAR } from '../../../lib/icerik/siniflar.ts';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => yerelMeta({
  title: 'Sudoku kitabı PDF: ücretsiz indir, cevaplı',
  description: 'Ücretsiz sudoku kitabı PDF: kolaydan çok zora cevaplı sudokuları indir, A4 kâğıda yazdır. Çocuklar için 4×4 ve 6×6 da var, her gün yeni bulmacalar.',
  alternates: { canonical: '/sudoku-kitabi' },
}, '/sudoku-kitabi');

const SSS = [
  { s: 'Sudoku kitabı ücretsiz mi?', c: 'Evet. Buradaki PDF’ler ücretsizdir, üyelik gerekmez. İstediğin kadar indirip evde, okulda ya da iş yerinde yazdırabilirsin.' },
  { s: 'Kendi sudoku kitabımı nasıl yaparım?', c: 'Her seviyeden bir PDF indir, sırayla yazdır ve zımbala. Kolaydan başlayıp zora giden bir kitap olur. “Başka bulmacalar” düğmesiyle aynı seviyeden yeni setler de alabilirsin.' },
  { s: 'Cevap anahtarı var mı?', c: 'Var. Her PDF’in son sayfasında o PDF’teki bütün bulmacaların çözümü bulunur.' },
  { s: 'Çocuklar için sudoku kitabı var mı?', c: 'Var. Çocuk PDF’lerinde 4×4, 6×6 ve büyük kutulu 9×9 bulmacalar ile ad ve tarih satırı bulunur. Okul öncesi ve ilkokul için ayrı sayfalar da hazırladık.' },
];

/** Sudoku kitabı (PDF) sayfası · çocuklara da yönelik: reklam yok */
export default async function SudokuKitabi() {
  const ç = await cevirmen();
  const tohum = gununTohumu();
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], [ç('Yazdırılabilir sudoku'), '/yazdirilabilir-sudoku'], [ç('Sudoku kitabı'), '/sudoku-kitabi']]} baslik={ç('Sudoku kitabı (PDF)')}
          aciklama={ç('Kitapçıya gitmeden kendi sudoku kitabını yap: cevaplı bulmacaları PDF olarak indir, A4 kâğıda yazdır. Ücretsiz, üyelik gerekmez, bulmacalar her gün yenilenir.')} />
      </div>
      <section className="bolum bolum-gri" style={{ padding: '64px 0' }}>
        <div className="kap" style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          <div className="kart" style={{ flex: '1 1 360px', padding: 28 }}>
            <h2 className="h3" style={{ marginBottom: 6 }}><Ç>Yetişkinler için sudoku kitabı</Ç></h2>
            <p className="kucuk" style={{ marginBottom: 18, fontSize: 15 }}><Ç>9×9 sudoku, Kolay’dan Usta’ya. Sayfa başına 4 bulmaca, sonda cevap anahtarı.</Ç></p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'seviye' }} />
          </div>
          <div className="kart" style={{ flex: '1 1 360px', padding: 28 }}>
            <h2 className="h3" style={{ marginBottom: 6 }}><Ç>Çocuklar için sudoku kitabı</Ç></h2>
            <p className="kucuk" style={{ marginBottom: 18, fontSize: 15 }}><Ç>4×4, 6×6 ve büyük kutulu 9×9; ad ve tarih satırı, kolaydan zora sıralı.</Ç></p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk' }} />
          </div>
        </div>
      </section>
      <section className="kap-dar makale" style={{ paddingTop: 64 }}>
        <h2 style={{ marginTop: 0 }}><Ç>Seviyeye göre sudoku PDF’leri</Ç></h2>
        <ul>{PDF_SAYFALARI.map((x) => <li key={x.slug}><Link href={`/yazdirilabilir/${x.slug}`}><Ç>{x.ad}</Ç></Link></li>)}</ul>
        <h2><Ç>Çocuklar ve öğrenciler için</Ç></h2>
        <ul>
          <li><Link href="/okul-oncesi-sudoku"><Ç>Okul öncesi sudoku (4×4)</Ç></Link></li>
          {SINIFLAR.map((x) => <li key={x.no}><Link href={`/${x.slug}`}>{x.no}<Ç>. sınıf sudoku</Ç></Link></li>)}
        </ul>
        <h2><Ç>Kendi sudoku kitabını hazırlamak</Ç></h2>
        <ol>
          <li><Ç>Her seviyeden bir PDF indir: kolay, orta, zor, uzman ve çok zor.</Ç></li>
          <li><Ç>Sayfaları kolaydan zora sırayla yazdır; cevap anahtarlarını en sona koy.</Ç></li>
          <li><Ç>Zımbala ya da bir dosyaya tak. Bitince yeni setleri indirip kitabı büyütebilirsin.</Ç></li>
        </ol>
        <p><Ç>Takıldığın bir bulmacada</Ç> <Link href="/sudoku-taktikleri/sudoku-cozme-yontemleri"><Ç>sudoku çözme yöntemlerine</Ç></Link> <Ç>göz atabilir ya da aynı seviyeyi ekranda</Ç> <Link href="/kolay-sudoku-oyna"><Ç>online oynayabilirsin</Ç></Link>.</p>
      </section>
      <Sss sorular={SSS} />
    </main>
  );
}
