import Link from 'next/link';
import type { Metadata } from 'next';
import { gununTohumu, seviyeBulmacalari } from '../../../sunucu/yazdir.ts';
import { PDF_SAYFALARI } from '../../../lib/icerik/pdf-sayfalari.ts';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { PdfFormu } from '../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';

export const revalidate = 3600;
export const metadata: Metadata = {
  title: 'Sudoku PDF indir: ücretsiz yazdırılabilir sudoku',
  description: 'Ücretsiz sudoku indir ve yazdır: cevaplı sudoku bulmacaları PDF; kolay, orta, zor, uzman ve usta seviyede 9×9 sudoku; çocuklar için 4×4 ve 6×6. Cevap anahtarı dahil, her gün yeni bulmacalar.',
  alternates: { canonical: '/yazdirilabilir-sudoku', languages: dilAlternatifleri({ tur: 'yazdir' }) },
};

/** Çocuklara da yönelik sayfa: reklam yok */
export default function Yazdirilabilir() {
  const tohum = gununTohumu();
  const ornekler = PDF_SAYFALARI.map((x) => ({ x, bulmacalar: seviyeBulmacalari(x.seviye, 4, tohum) }));
  const kapak = ornekler[0]?.bulmacalar ?? [];
  return (
    <main>
      <div className="kap yaz-bas">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Yazdırılabilir sudoku', '/yazdirilabilir-sudoku']]} baslik="Sudoku PDF indir, kâğıtta çöz."
          aciklama="Sudoku PDF’ini indir ve yazdır. Ücretsiz, üyelik gerekmez. Her bulmacanın tek çözümü var; cevap anahtarı her PDF’in sonunda." />
        <div className="yaz-kagit-kap yaz-kagit-pc" aria-hidden="true">
          <div className="yaz-kagit yaz-kagit-arka" />
          <div className="yaz-kagit">
            <div className="yaz-kagit-bas"><span>MaviSudoku</span><span>Kolay · Sayfa 1</span></div>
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
              <span>Benimle oyna!</span>
            </div>
            <p className="bk-ust yaz-yesil">Çocuklar için</p>
            <h2 className="h3">4×4, 6×6 ve büyük 9×9</h2>
            <p className="kucuk yaz-acik">Ad satırı, sıralı bulmacalar ve Kübi’nin boyama sayfası.</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk' }} />
          </div>
          <div className="yaz-kagit-kap yaz-kagit-tel" aria-hidden="true">
            <div className="yaz-kagit yaz-kagit-arka" />
            <div className="yaz-kagit">
              <div className="yaz-kagit-bas"><span>MaviSudoku</span><span>Kolay · Sayfa 1</span></div>
              <div className="yaz-kagit-izgara">
                {kapak.map((b, i) => <div key={i}><MiniIzgara bulmaca={b.bulmaca} yaziBoyu="7px" /><small>#{i + 1}</small></div>)}
              </div>
            </div>
          </div>
          <div className="kart yaz-kart yaz-form">
            <p className="bk-ust">9×9 · her yaş</p>
            <h2 className="h3">Kolay’dan Usta’ya</h2>
            <p className="kucuk yaz-acik">Sayfa başına 4 bulmaca, alanda süre yazacak yer.</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'seviye' }} />
          </div>
        </div>
      </section>
      <section className="kap yaz-bugun">
        <div className="yaz-bugun-bas">
          <h2 className="h3">Bugünün PDF’leri</h2>
          <span className="kucuk">Her gün yenilenir</span>
        </div>
        <ul className="yaz-seviyeler">
          {ornekler.map(({ x, bulmacalar }) => (
            <li key={x.slug}>
              <Link href={`/yazdirilabilir/${x.slug}`} className="yaz-seviye">
                <span className="yaz-mini-kagit" aria-hidden="true">
                  {bulmacalar.map((b, i) => <MiniIzgara key={i} bulmaca={b.bulmaca} yaziBoyu="4px" />)}
                </span>
                <span className="yaz-seviye-metin">
                  <b>{x.ad.replace(' sudoku PDF', '')}</b>
                  <span className="kucuk">8 bulmaca · 2 sayfa</span>
                </span>
                <span className="yaz-indir">İndir</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="kap yaz-alt">
        <div className="kart yaz-kart makale">
          <h2 style={{ marginTop: 0 }}>Sudoku kitabı yerine ücretsiz PDF</h2>
          <p>Seviyeleri sırayla yazdırıp kendi <Link href="/sudoku-kitabi">sudoku kitabını</Link> hazırlayabilirsin. Bulmacalar her gün yenilenir; “Başka bulmacalar” düğmesiyle istediğin kadar farklı set indirebilirsin. Yolculukta, bekleme salonunda ya da sınıfta çözebileceğin sudokulara kitap almadan ulaşırsın. Kâğıtta takılırsan <Link href="/sudoku-taktikleri/sudoku-cozme-yontemleri">sudoku çözme yöntemlerine</Link> göz at.</p>
        </div>
        <div className="kart yaz-kart makale">
          <h2 style={{ marginTop: 0 }}>Anne babalar ve öğretmenler için</h2>
          <ul>
            <li>İlk bulmacada kuralı birlikte söyleyin: “Her satırda, her sütunda ve her kalın kutuda her rakam bir kez.”</li>
            <li>Takıldığında hangi rakamın eksik olduğunu sormak, cevabı söylemekten daha öğreticidir.</li>
            <li>Kurşun kalem ve silgi kullanmak hatadan korkmayı azaltır.</li>
            <li>4×4 kolay gelmeye başlayınca 6×6’ya, o da kolaylaşınca büyük kutulu 9×9’a geçin. Ekranda <Link href="/4x4-sudoku-oyna">Mini 4×4</Link> ve <Link href="/6x6-sudoku-oyna">Mini 6×6</Link> da var.</li>
            <li>Yaşa ve sınıfa göre sayfalar: <Link href="/okul-oncesi-sudoku">okul öncesi</Link>, <Link href="/1-sinif-sudoku">1. sınıf</Link>, <Link href="/2-sinif-sudoku">2. sınıf</Link> ve <Link href="/3-sinif-sudoku">3. sınıf sudoku</Link>.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
