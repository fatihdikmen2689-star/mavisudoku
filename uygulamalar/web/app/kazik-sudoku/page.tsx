import Link from 'next/link';
import type { Metadata } from 'next';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { KazikOyun } from '../../bilesenler/KazikOyun.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { kazikBulmacasi, gununKazikTohumu } from '../../sunucu/kazik.ts';
import { yolVerisi, ldMetni, siteKokAdresi } from '../../lib/seo.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Kazık sudoku oyna: ücretsiz online killer sudoku',
  description: 'Ücretsiz online kazık sudoku (killer sudoku) oyna. Her gün yeni bulmaca, kolay ve zor seviye, not modu. Kafes toplamlarıyla çözülen sudoku; kuralları ve çözüm ipuçları bu sayfada.',
  alternates: { canonical: '/kazik-sudoku' },
};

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
  const sp = await searchParams;
  const seviye = sp.seviye === 'kolay' ? 'kolay' : 'zor';
  const istenen = Number.parseInt(sp.b ?? '', 10);
  const gunluk = !(Number.isFinite(istenen) && istenen > 0);
  const tohum = gunluk ? gununKazikTohumu() : istenen % 2 ** 31;
  const b = kazikBulmacasi(tohum, seviye);
  const yeni = Math.floor(Math.random() * 2 ** 31) + 1;
  const adres = (s: 'kolay' | 'zor', t?: number) => `/kazik-sudoku?${new URLSearchParams({ ...(s === 'kolay' ? { seviye: s } : {}), ...(t ? { b: String(t) } : {}) })}`.replace(/\?$/, '');
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'MaviSudoku kazık sudoku', url: `${siteKokAdresi()}/kazik-sudoku`, applicationCategory: 'GameApplication', genre: 'Bulmaca', operatingSystem: 'Web', inLanguage: 'tr', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SSS.map((x) => ({ '@type': 'Question', name: x.s, acceptedAnswer: { '@type': 'Answer', text: x.c } })) },
    yolVerisi([['MaviSudoku', '/'], ['Kazık sudoku', '/kazik-sudoku']]),
  ];
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} />
      <main className="sayfa" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <header>
          <Maskot hal="dusunuyor" boyut={72} className="baslik-maskot" />
          <h1 style={{ margin: '6px 0 10px', fontSize: 34, lineHeight: 1.15, fontWeight: 700, color: 'var(--lacivert)' }}>Kazık sudoku (killer sudoku) oyna</h1>
          <p style={{ margin: 0, fontSize: 17, color: '#3B4A60', maxWidth: 720 }}>Noktalı kafeslerin köşesindeki sayı, kafesteki rakamların toplamı. Sudoku kurallarına uy, kafes toplamlarını tuttur ve bir kafeste aynı rakamı iki kez kullanma. Ücretsiz, üyelik gerekmez; her gün yeni bir kazık sudoku.</p>
        </header>
        <section className="kart kz-kart" aria-label="Kazık sudoku oyunu">
          <div className="kz-secim">
            <nav className="zorluk" aria-label="Seviye">
              <span className="zorluk-baslik">Seviye</span>
              <Link href={adres('kolay', gunluk ? undefined : tohum)} aria-current={seviye === 'kolay' ? 'page' : undefined} rel="nofollow">Kolay</Link>
              <Link href={adres('zor', gunluk ? undefined : tohum)} aria-current={seviye === 'zor' ? 'page' : undefined} rel="nofollow">Zor</Link>
            </nav>
            <span className="kz-bilgi">{gunluk ? 'Günün kazık sudokusu' : `Bulmaca #${tohum}`}</span>
            <div className="kz-gecis">
              {!gunluk && <Link className="ikincil-btn kucuk" href={adres(seviye)}>Günün bulmacası</Link>}
              <Link className="ikincil-btn kucuk" href={adres(seviye, yeni)} rel="nofollow" prefetch={false}>Yeni bulmaca</Link>
            </div>
          </div>
          <KazikOyun key={`${seviye}:${tohum}`} kafesler={b.kafesler} verilen={b.verilen} cozum={b.cozum} anahtar={`${seviye}:${tohum}`} />
          <p className="kz-ipucu">Hücreye dokun, rakamı yaz. Klavyede 1-9 rakam, Sil tuşu silme, N tuşu not modu, ok tuşları hücre değiştirir. İlerlemen bu cihazda saklanır.</p>
        </section>
        <section className="kart">
          <h2>Kazık sudoku kuralları</h2>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, lineHeight: 1.6 }}>
            <li>Her satır, her sütun ve her 3×3 kutu 1&apos;den 9&apos;a kadar rakamları birer kez içerir.</li>
            <li>Noktalı çizgiyle çevrili her kafesin rakamlarının toplamı, kafesin köşesinde yazan sayıya eşittir.</li>
            <li>Bir kafesin içinde aynı rakam iki kez kullanılamaz.</li>
            <li>Her bulmacanın tek bir çözümü vardır; tahmin gerekmez.</li>
          </ul>
          <p style={{ marginBottom: 0 }}>Klasik sudokunun kurallarını hatırlamak istersen <Link href="/sudoku-kurallari">sudoku kuralları</Link> sayfasına bak.</p>
        </section>
        <section className="kart">
          <h2>Kazık sudoku nasıl çözülür?</h2>
          <h3>1. Tek şekilde yazılabilen kafesler</h3>
          <p>Bazı toplamlar yalnızca bir rakam grubuyla elde edilir. Bunları ezberlemek ilk hamleleri hemen bulmanı sağlar:</p>
          <ul className="kz-kombinasyon">
            {KOMBINASYONLAR.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}
          </ul>
          <h3>2. 45 kuralı</h3>
          <p>Bir satırın, sütunun ya da 3×3 kutunun rakamları toplamı her zaman 45&apos;tir. Bir kutunun içinde tamamen kalan kafeslerin toplamını 45&apos;ten çıkarırsan, kutudan dışarı taşan ya da kafese girmeyen hücrelerin toplamını bulursun. Bu sayı tek bir hücreye aitse rakam doğrudan çıkar.</p>
          <h3>3. Notları kafeslerle birlikte kullan</h3>
          <p>Bir kafesin olası rakamlarını not al ve satır, sütun, kutu kurallarıyla ele. Örneğin 2 hücrelik 5 kafesi 1+4 ya da 2+3 olabilir; kafesin bulunduğu satırda 1 zaten varsa 1+4 olamaz, demek ki kafeste 2 ve 3 vardır.</p>
          <p style={{ marginBottom: 0 }}>Klasik tekniklerin hepsi kazık sudokuda da işe yarar: <Link href="/taktikler/gizli-tekli">gizli tekli</Link>, <Link href="/taktikler/ciplak-cift">aday çifti</Link> ve <Link href="/taktikler/x-wing">X-Wing</Link>. Daha kolay bir başlangıç için <Link href="/oyna/kolay">kolay sudoku</Link> oyna.</p>
        </section>
        <section className="kart sss" aria-labelledby="sss-kz">
          <h2 id="sss-kz">Sık sorulan sorular</h2>
          {SSS.map((x) => <details key={x.s}><summary><h3>{x.s}</h3></summary><p>{x.c}</p></details>)}
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
    </>
  );
}
