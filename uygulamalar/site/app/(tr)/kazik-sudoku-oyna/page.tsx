import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { GunlukKart } from '../../../bilesenler/GunlukKart.tsx';
import { KazikOyun } from '../../../bilesenler/KazikOyun.tsx';
import { OyunTuru } from '../../../bilesenler/OyunTuru.tsx';
import { KayanSecici } from '../../../bilesenler/KayanSecici.tsx';
import { Sss } from '../../../bilesenler/Bolumler.tsx';
import { Reklam, ReklamBolumu } from '../../../bilesenler/Reklam.tsx';
import { kazikBulmacasi, gununKazikTohumu } from '../../../sunucu/kazik.ts';
import { ldMetni, siteKokAdresi, yolVerisi } from '../../../lib/icerik/seo.ts';

export const generateMetadata = () => yerelMeta({
  title: 'Kazık sudoku oyna: ücretsiz online killer sudoku',
  description: 'Ücretsiz online kazık sudoku (killer sudoku) oyna. Her gün yeni bulmaca, kolay ve zor seviye, not modu. Kafes toplamlarıyla çözülen sudoku; kuralları ve çözüm ipuçları bu sayfada.',
  alternates: { canonical: '/kazik-sudoku-oyna' },
}, '/kazik-sudoku-oyna');

const SSS = [
  { s: 'Kazık sudoku nedir?', c: 'Kazık sudoku, klasik sudokuya kafesler eklenmiş hâlidir. Izgara noktalı çizgilerle kafeslere bölünür ve her kafesin köşesinde içindeki rakamların toplamı yazar. Başta çok az rakam verilir ya da hiç verilmez; bulmaca toplamlar ve sudoku kurallarıyla çözülür.' },
  { s: 'Kazık sudoku ile killer sudoku aynı şey mi?', c: 'Evet. İngilizcede killer sudoku denen bulmaca Türkçede kazık sudoku ya da toplamlı sudoku olarak bilinir. Kurallar aynıdır.' },
  { s: 'Kazık sudoku nasıl çözülür?', c: 'Önce tek bir şekilde yazılabilen kafesleri bul: örneğin iki hücrede 3 toplamı yalnızca 1 ve 2 ile olur. Sonra 45 kuralını kullan: her satır, sütun ve 3×3 kutunun toplamı 45\'tir. Bir kutunun içindeki kafeslerin toplamından dışarı taşan hücrelerin değerini bulabilirsin.' },
  { s: 'Sudokuda 45 kuralı nedir?', c: '1\'den 9\'a kadar rakamların toplamı 45\'tir. Bu yüzden her satırın, her sütunun ve her 3×3 kutunun toplamı 45 olur. Kazık sudokuda bir kutunun içinde kalan kafeslerin toplamını 45\'ten çıkararak kalan hücrelerin toplamını bulursun.' },
  { s: 'Kafeste aynı rakam iki kez kullanılabilir mi?', c: 'Hayır. Bir kafesteki rakamlar birbirinden farklı olmalıdır. Satır, sütun ve 3×3 kutu kuralları da klasik sudokudaki gibi geçerlidir.' },
];
const KOMBINASYONLAR: [string, string][] = [
  ['2 hücrede 3', '1 + 2'], ['2 hücrede 4', '1 + 3'], ['2 hücrede 16', '7 + 9'], ['2 hücrede 17', '8 + 9'],
  ['3 hücrede 6', '1 + 2 + 3'], ['3 hücrede 7', '1 + 2 + 4'], ['3 hücrede 23', '6 + 8 + 9'], ['3 hücrede 24', '7 + 8 + 9'],
  ['4 hücrede 10', '1 + 2 + 3 + 4'], ['4 hücrede 30', '6 + 7 + 8 + 9'],
];

export default async function KazikSudoku({ searchParams }: { searchParams: Promise<{ b?: string; seviye?: string }> }) {
  const ç = await cevirmen();
  const sp = await searchParams;
  const seviye = sp.seviye === 'kolay' ? 'kolay' : 'zor';
  const istenen = Number.parseInt(sp.b ?? '', 10);
  const gunluk = !(Number.isFinite(istenen) && istenen > 0);
  const tohum = gunluk ? gununKazikTohumu() : istenen % 2 ** 31;
  const b = kazikBulmacasi(tohum, seviye);
  const adres = (s: 'kolay' | 'zor', t?: number) => {
    const q = new URLSearchParams({ ...(s === 'kolay' ? { seviye: s } : {}), ...(t ? { b: String(t) } : {}) }).toString();
    return q ? `/kazik-sudoku-oyna?${q}` : '/kazik-sudoku-oyna';
  };
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SSS.map((x) => ({ '@type': 'Question', name: x.s, acceptedAnswer: { '@type': 'Answer', text: x.c } })) };
  const app = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'MaviSudoku kazık sudoku', url: `${siteKokAdresi()}/kazik-sudoku-oyna`, applicationCategory: 'GameApplication', operatingSystem: 'Web', inLanguage: 'tr', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' } };
  return (
    <main>
      <section className="kap-genis oyun-sayfa" aria-labelledby="kz-baslik">
        <header className="ana-bas">
          <div>
            <h1 id="kz-baslik" className="ana-h1"><Ç>Kazık sudoku</Ç></h1>
            <p className="ana-alt"><Ç>Killer sudoku: kafesteki rakamların toplamı köşede yazar, kafeste rakam tekrar etmez.</Ç></p>
          </div>
        </header>
        <div className="secici-grup">
          <OyunTuru aktif="kazik" />
          <div className="kazik-seviye-satir">
            <KayanSecici ad="kazik-seviye" etiket={ç('Kazık sudoku seviyesi')} sinif={ç('segment segment-seviye segment-kisa')}>
              <Link href={adres('kolay', gunluk ? undefined : tohum)} aria-current={seviye === 'kolay' ? 'page' : undefined} rel="nofollow"><Ç>Kolay</Ç></Link>
              <Link href={adres('zor', gunluk ? undefined : tohum)} aria-current={seviye === 'zor' ? 'page' : undefined} rel="nofollow"><Ç>Zor</Ç></Link>
            </KayanSecici>
            <span className="kucuk">{gunluk ? ç('Günün kazık sudokusu') : ç('Bulmaca #{0}', tohum)}</span>
            {!gunluk && <Link href={adres(seviye)} className="kucuk"><Ç>Günün bulmacası</Ç></Link>}
          </div>
        </div>
        <KazikOyun key={`${seviye}:${tohum}`} kafesler={b.kafesler} verilen={b.verilen} cozum={b.cozum} anahtar={`${seviye}:${tohum}`} baslik={gunluk ? ç('Günün bulmacası') : `#${tohum}`} seviye={seviye} yanKart={<GunlukKart />} />
      </section>
      <div style={{ marginTop: 72 }}><ReklamBolumu /></div>
      <section className="kap-dar makale" style={{ paddingTop: 24 }}>
        <h2 style={{ marginTop: 0 }}><Ç>Kazık sudoku kuralları</Ç></h2>
        <ul>
          <li><Ç>Her satır, her sütun ve her 3×3 kutu 1’den 9’a kadar rakamları birer kez içerir.</Ç></li>
          <li><Ç>Noktalı çizgiyle çevrili her kafesin rakamlarının toplamı, kafesin köşesinde yazan sayıya eşittir.</Ç></li>
          <li><Ç>Bir kafesin içinde aynı rakam iki kez kullanılamaz.</Ç></li>
          <li><Ç>Her bulmacanın tek bir çözümü vardır; tahmin gerekmez.</Ç></li>
        </ul>
        <h2><Ç>Kazık sudoku nasıl çözülür?</Ç></h2>
        <h3><Ç>1. Tek şekilde yazılabilen kafesler</Ç></h3>
        <p><Ç>Bazı toplamlar yalnızca bir rakam grubuyla elde edilir. Bunları bilmek ilk hamleleri hemen bulmanı sağlar:</Ç></p>
        <table><tbody>{KOMBINASYONLAR.map(([k, v]) => <tr key={k}><td><Ç>{k}</Ç></td><td><strong>{v}</strong></td></tr>)}</tbody></table>
        <h3><Ç>2. 45 kuralı</Ç></h3>
        <p><Ç>Bir satırın, sütunun ya da 3×3 kutunun rakamları toplamı her zaman 45’tir. Bir kutunun içinde tamamen kalan kafeslerin toplamını 45’ten çıkarırsan, kutudan dışarı taşan ya da kafese girmeyen hücrelerin toplamını bulursun. Bu sayı tek bir hücreye aitse rakam doğrudan çıkar.</Ç></p>
        <Reklam yer="icerik" bicim="yatay" dis={{ margin: ç('32px 0') }} />
        <h3><Ç>3. Notları kafeslerle birlikte kullan</Ç></h3>
        <p><Ç>Bir kafesin olası rakamlarını not al ve satır, sütun, kutu kurallarıyla ele. Örneğin 2 hücrelik 5 kafesi 1+4 ya da 2+3 olabilir; kafesin bulunduğu satırda 1 zaten varsa 1+4 olamaz, demek ki kafeste 2 ve 3 vardır.</Ç></p>
        <p><Ç>Klasik tekniklerin hepsi kazık sudokuda da işe yarar:</Ç> <Link href="/sudoku-taktikleri/gizli-tekli"><Ç>gizli tekli</Ç></Link>, <Link href="/sudoku-taktikleri/ciplak-cift"><Ç>aday çifti</Ç></Link> <Ç>ve</Ç> <Link href="/sudoku-taktikleri/x-wing">X-Wing</Link><Ç>. Daha kolay bir başlangıç için</Ç> <Link href="/kolay-sudoku-oyna"><Ç>kolay sudoku</Ç></Link><Ç>{' oyna.'}</Ç></p>
      </section>
      <Sss sorular={SSS} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni([app, ld, yolVerisi([['MaviSudoku', '/'], ['Kazık sudoku', '/kazik-sudoku-oyna']])]) }} />
    </main>
  );
}
