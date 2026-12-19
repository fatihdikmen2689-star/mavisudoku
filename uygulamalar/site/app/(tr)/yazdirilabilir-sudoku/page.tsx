import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { gununTohumu, seviyeBulmacalari } from '../../../sunucu/yazdir.ts';
import { PDF_SAYFALARI } from '../../../lib/icerik/pdf-sayfalari.ts';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { PdfFormu } from '../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => yerelMeta({
  title: 'Sudoku PDF indir: ücretsiz yazdırılabilir sudoku',
  description: 'Ücretsiz sudoku indir ve yazdır: cevaplı sudoku bulmacaları PDF; kolay, orta, zor, uzman ve usta seviyede 9×9 sudoku; çocuklar için 4×4 ve 6×6. Cevap anahtarı dahil, her gün yeni bulmacalar.',
  alternates: { canonical: '/yazdirilabilir-sudoku', languages: dilAlternatifleri({ tur: 'yazdir' }) },
}, '/yazdirilabilir-sudoku');

/** Çocuklara da yönelik sayfa: reklam yok */
export default async function Yazdirilabilir() {
  const ç = await cevirmen();
  const tohum = gununTohumu();
  const ornekler = PDF_SAYFALARI.map((x) => ({ x, bulmacalar: seviyeBulmacalari(x.seviye, 4, tohum) }));
  const kapak = ornekler[0]?.bulmacalar ?? [];
  return (
    <main>
      <div className="kap yaz-bas">
        <SayfaBasi yol={[['MaviSudoku', '/'], [ç('Yazdırılabilir sudoku'), '/yazdirilabilir-sudoku']]} baslik={ç('Sudoku PDF indir, kâğıtta çöz.')}
          aciklama={ç('Sudoku PDF’ini indir ve yazdır. Ücretsiz, üyelik gerekmez. Her bulmacanın tek çözümü var; cevap anahtarı her PDF’in sonunda.')} />
        <div className="yaz-kagit-kap yaz-kagit-pc" aria-hidden="true">
          <div className="yaz-kagit yaz-kagit-arka" />
          <div className="yaz-kagit">
            <div className="yaz-kagit-bas"><span>MaviSudoku</span><span><Ç>Kolay · Sayfa 1</Ç></span></div>
            <div className="yaz-kagit-izgara">
              {kapak.map((b, i) => <div key={i}><MiniIzgara bulmaca={b.bulmaca} yaziBoyu="7px" /><small>#{i + 1}</small></div>)}
            </div>
          </div>
        </div>
      </div>
      <section className="kap yaz-ust">
        <div className="yaz-formlar">
          <div className="kart yaz-kart yaz-form yaz-kubi-kart">
            <div className="yaz-kubi" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/maskot/kubi-wave.webp" alt="" width={84} height={112} />
              <span><Ç>Benimle oyna!</Ç></span>
            </div>
            <p className="bk-ust yaz-yesil"><Ç>Çocuklar için</Ç></p>
            <h2 className="h3"><Ç>4×4, 6×6 ve büyük 9×9</Ç></h2>
            <p className="kucuk yaz-acik"><Ç>Ad satırı, sıralı bulmacalar ve Kübi’nin boyama sayfası.</Ç></p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk' }} />
          </div>
          <div className="yaz-kagit-kap yaz-kagit-tel" aria-hidden="true">
            <div className="yaz-kagit yaz-kagit-arka" />
            <div className="yaz-kagit">
              <div className="yaz-kagit-bas"><span>MaviSudoku</span><span><Ç>Kolay · Sayfa 1</Ç></span></div>
              <div className="yaz-kagit-izgara">
                {kapak.map((b, i) => <div key={i}><MiniIzgara bulmaca={b.bulmaca} yaziBoyu="7px" /><small>#{i + 1}</small></div>)}
              </div>
            </div>
          </div>
          <div className="kart yaz-kart yaz-form">
            <p className="bk-ust"><Ç>9×9 · her yaş</Ç></p>
            <h2 className="h3"><Ç>Kolay’dan Usta’ya</Ç></h2>
            <p className="kucuk yaz-acik"><Ç>Sayfa başına 4 bulmaca, alanda süre yazacak yer.</Ç></p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'seviye' }} />
          </div>
        </div>
      </section>
      <section className="kap yaz-bugun">
        <div className="yaz-bugun-bas">
          <h2 className="h3"><Ç>Bugünün PDF’leri</Ç></h2>
          <span className="kucuk"><Ç>Her gün yenilenir</Ç></span>
        </div>
        <ul className="yaz-seviyeler">
          {ornekler.map(({ x, bulmacalar }) => (
            <li key={x.slug}>
              <Link href={`/yazdirilabilir/${x.slug}`} className="yaz-seviye">
                <span className="yaz-mini-kagit" aria-hidden="true">
                  {bulmacalar.map((b, i) => <MiniIzgara key={i} bulmaca={b.bulmaca} yaziBoyu="4px" />)}
                </span>
                <span className="yaz-seviye-metin">
                  <b>{x.ad.replace(ç(' sudoku PDF'), '')}</b>
                  <span className="kucuk"><Ç>8 bulmaca · 2 sayfa</Ç></span>
                </span>
                <span className="yaz-indir"><Ç>İndir</Ç></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="kap yaz-alt">
        <div className="kart yaz-kart makale">
          <h2 style={{ marginTop: 0 }}><Ç>Sudoku kitabı yerine ücretsiz PDF</Ç></h2>
          <p><Ç>Seviyeleri sırayla yazdırıp kendi</Ç> <Link href="/sudoku-kitabi"><Ç>sudoku kitabını</Ç></Link> <Ç>hazırlayabilirsin. Bulmacalar her gün yenilenir; “Başka bulmacalar” düğmesiyle istediğin kadar farklı set indirebilirsin. Yolculukta, bekleme salonunda ya da sınıfta çözebileceğin sudokulara kitap almadan ulaşırsın. Kâğıtta takılırsan</Ç> <Link href="/sudoku-taktikleri/sudoku-cozme-yontemleri"><Ç>sudoku çözme yöntemlerine</Ç></Link> <Ç>göz at.</Ç></p>
        </div>
        <div className="kart yaz-kart makale">
          <h2 style={{ marginTop: 0 }}><Ç>Anne babalar ve öğretmenler için</Ç></h2>
          <ul>
            <li><Ç>İlk bulmacada kuralı birlikte söyleyin: “Her satırda, her sütunda ve her kalın kutuda her rakam bir kez.”</Ç></li>
            <li><Ç>Takıldığında hangi rakamın eksik olduğunu sormak, cevabı söylemekten daha öğreticidir.</Ç></li>
            <li><Ç>Kurşun kalem ve silgi kullanmak hatadan korkmayı azaltır.</Ç></li>
            <li><Ç>4×4 kolay gelmeye başlayınca 6×6’ya, o da kolaylaşınca büyük kutulu 9×9’a geçin. Ekranda</Ç> <Link href="/4x4-sudoku-oyna"><Ç>Mini 4×4</Ç></Link> ve <Link href="/6x6-sudoku-oyna"><Ç>Mini 6×6</Ç></Link> <Ç>da var.</Ç></li>
            <li><Ç>Yaşa ve sınıfa göre sayfalar:</Ç> <Link href="/okul-oncesi-sudoku"><Ç>okul öncesi</Ç></Link>, <Link href="/1-sinif-sudoku"><Ç>1. sınıf</Ç></Link>, <Link href="/2-sinif-sudoku"><Ç>2. sınıf</Ç></Link> ve <Link href="/3-sinif-sudoku"><Ç>3. sınıf sudoku</Ç></Link>.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
