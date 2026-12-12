import Link from 'next/link';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import type { Metadata } from 'next';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { MiniIzgara } from '../../bilesenler/MiniIzgara.tsx';
import { YazdirFormu } from '../../bilesenler/YazdirFormu.tsx';
import { SeviyeYazdirFormu } from '../../bilesenler/SeviyeYazdirFormu.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { cocukBulmacalari, gununTohumu, seviyeBulmacalari } from '../../sunucu/yazdir.ts';
import { yolVerisi, ldMetni } from '../../lib/seo.ts';
import { PDF_SAYFALARI } from '../../lib/pdf-sayfalari.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Sudoku PDF indir: ücretsiz yazdırılabilir sudoku',
  description: 'Ücretsiz sudoku indir ve yazdır: cevaplı sudoku bulmacaları PDF; kolay, orta, zor, uzman ve usta seviyede 9×9 sudoku; çocuklar için 4×4 ve 6×6. Cevap anahtarı dahil, her gün yeni bulmacalar.',
  alternates: { canonical: '/yazdirilabilir' },
};

export default async function Yazdirilabilir() {
  // Önizleme bugünün PDF'indeki ilk bulmacalar
  const tohum = gununTohumu();
  const ORNEK4 = cocukBulmacalari(4, 1, tohum)[0];
  const ORNEK6 = cocukBulmacalari(6, 1, tohum)[0];
  const ORNEK9 = seviyeBulmacalari('kolay', 1, tohum)[0];
  const tarih = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', timeZone: 'Europe/Istanbul' }).format(new Date());
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} aktif="yazdirilabilir" />
      <main className="sayfa iki-sutun" style={{ gap: 28 }}>
        <div className="ana-sutun">
          <header>
            <Maskot hal="mutlu" boyut={72} className="baslik-maskot" />
            <h1 style={{ margin: '6px 0 10px', fontSize: 34, lineHeight: 1.15, fontWeight: 700, color: 'var(--lacivert)' }}>Yazdırılabilir sudoku (PDF)</h1>
            <p style={{ margin: 0, fontSize: 17, color: '#3B4A60', maxWidth: 640 }}>Seviyeyi seç, PDF&apos;i indir ve yazdır. Ücretsiz, üyelik gerekmez. Her bulmacanın tek çözümü var ve tahmin gerektirmeden mantıkla çözülebiliyor; cevap anahtarı her PDF&apos;in sonunda.</p>
          </header>
          <section className="kart" aria-labelledby="pdf-9">
            <h2 id="pdf-9">9×9 sudoku PDF: Kolay&apos;dan Usta&apos;ya</h2>
            <SeviyeYazdirFormu gunluk={tohum} />
            <p style={{ margin: '14px 0 0', fontSize: 14.5, color: 'var(--soluk)' }}>Seviye sayfaları: {PDF_SAYFALARI.map((x, i) => <span key={x.slug}>{i ? ' · ' : ''}<Link href={`/yazdirilabilir/${x.slug}`}>{x.ad}</Link></span>)}</p>
          </section>
          <section className="kart" aria-labelledby="pdf-cocuk">
            <h2 id="pdf-cocuk">Çocuklar için sudoku PDF: 4×4, 6×6 ve büyük 9×9</h2>
            <YazdirFormu gunluk={tohum} tarih={tarih} />
          </section>
          <section className="kart">
            <h2>Sudoku kitabı yerine ücretsiz PDF</h2>
            <p style={{ margin: '0 0 10px', fontSize: 15.5, lineHeight: 1.6 }}>Bulmacalar her gün yenilenir ({tarih}); &quot;Başka bulmacalar&quot; düğmesiyle istediğin kadar farklı set indirebilirsin. Yani bir sudoku kitabı almadan, yolculukta, bekleme salonunda ya da sınıfta çözebileceğin sudoku örneklerine her zaman ulaşırsın.</p>
            <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6 }}>Kâğıtta takılırsan <Link href="/taktikler/sudoku-cozme-yontemleri">sudoku çözme yöntemlerine</Link> göz at. Ekranda oynamak istersen <Link href="/oyna/kolay">kolay</Link>, <Link href="/oyna/orta">orta</Link>, <Link href="/oyna/zor">zor</Link> ve <Link href="/oyna/uzman">uzman sudoku</Link> sayfalarında ipucu, not modu ve sıralama da var.</p>
          </section>
          <section className="kart">
            <h2>Anne babalar ve öğretmenler için</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 15.5, lineHeight: 1.6 }}>
              <li>İlk bulmacada kuralı birlikte söyleyin: &quot;Her satırda, her sütunda ve her kalın kutuda her rakam bir kez.&quot;</li>
              <li>Takıldığında hangi rakamın eksik olduğunu sormak, cevabı söylemekten daha öğreticidir.</li>
              <li>Kurşun kalem ve silgi kullanmak hatadan korkmayı azaltır.</li>
              <li>Çözülen her bulmacanın yanındaki büyük yıldızı boyamak küçük bir ödül olur.</li>
              <li>4×4 kolay gelmeye başlayınca 6×6&apos;ya, o da kolaylaşınca büyük kutulu 9×9 Kolay&apos;a geçin. Sitede <Link href="/oyna/mini4">Mini 4×4</Link> ve <Link href="/oyna/mini6">Mini 6×6</Link> seviyelerini ekranda da oynayabilirsiniz.</li>
              <li>Sınıfa göre hazırlanmış sayfalar: <Link href="/1-sinif-sudoku">1. sınıf</Link>, <Link href="/2-sinif-sudoku">2. sınıf</Link> ve <Link href="/3-sinif-sudoku">3. sınıf sudoku</Link>.</li>
            </ul>
          </section>
        </div>
        <aside className="yan-sutun">
          <section className="kart" style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
            <h2 style={{ alignSelf: 'flex-start' }}>Bugünün ilk bulmacaları</h2>
            {ORNEK9 && <><MiniIzgara bulmaca={ORNEK9.bulmaca} boyut={230} /><span style={{ fontSize: 13, color: 'var(--soluk)' }}>9×9 Kolay</span></>}
            <MiniIzgara bulmaca={ORNEK4.bulmaca} boyut={170} />
            <span style={{ fontSize: 13, color: 'var(--soluk)' }}>4×4 Mini</span>
            <MiniIzgara bulmaca={ORNEK6.bulmaca} boyut={200} />
            <span style={{ fontSize: 13, color: 'var(--soluk)' }}>6×6 Mini</span>
          </section>
        </aside>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Yazdırılabilir sudoku', '/yazdirilabilir']])) }} />
    </>
  );
}
