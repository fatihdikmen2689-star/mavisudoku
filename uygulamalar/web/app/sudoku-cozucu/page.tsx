import Link from 'next/link';
import type { Metadata } from 'next';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { SudokuCozucu } from '../../bilesenler/SudokuCozucu.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { yolVerisi, ldMetni, siteKokAdresi } from '../../lib/seo.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Sudoku çözücü: sudoku çöz, çözümü adım adım gör',
  description: 'Ücretsiz online sudoku çözücü: bulmacanı gir, sudoku çözümünü tek tıkla gör ya da her adımın nedenini açıklayan adım adım çözümle öğren. 9×9, 6×6 ve 4×4 sudoku.',
  alternates: { canonical: '/sudoku-cozucu' },
};

const SSS = [
  { s: 'Sudoku çözücü nasıl kullanılır?', c: 'Izgarada bir hücreye dokun ve rakamı yaz (klavye ya da ekrandaki rakam tuşları). Bütün verilen rakamları girdikten sonra "Adım adım çöz" ile her adımın açıklamasını gör ya da "Tümünü çöz" ile cevabı tek seferde al.' },
  { s: 'Adım adım çözüm ne işe yarar?', c: 'Çözücü her adımda en kolay mantıklı hamleyi bulur ve neden o rakamın oraya geldiğini anlatır: son boş hücre, tek aday ya da gizli tekli. Böylece yalnızca cevabı değil, yöntemi de öğrenirsin.' },
  { s: 'Çözücü "birden fazla çözüm var" diyor, ne demek?', c: 'Girilen rakamlar tek bir çözüme yetmiyor. Gerçek bir sudokunun tek çözümü olur; büyük ihtimalle bir rakam eksik ya da yanlış girildi.' },
  { s: 'Bulmacanın zorluğunu da gösteriyor mu?', c: 'Evet. 9×9 bulmacalarda çözümün hangi teknikleri gerektirdiğine bakar ve bulmacayı Kolay, Orta, Zor, Uzman, Usta ya da Ekstrem olarak sınıflandırır.' },
];

export default async function CozucuSayfasi() {
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'MaviSudoku sudoku çözücü', url: `${siteKokAdresi()}/sudoku-cozucu`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', inLanguage: 'tr', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' } },
    yolVerisi([['MaviSudoku', '/'], ['Sudoku çözücü', '/sudoku-cozucu']]),
  ];
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} />
      <main className="sayfa" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <header>
          <Maskot hal="dusunuyor" boyut={72} className="baslik-maskot" />
          <h1 style={{ margin: '6px 0 10px', fontSize: 34, lineHeight: 1.15, fontWeight: 700, color: 'var(--lacivert)' }}>Sudoku çözücü</h1>
          <p style={{ margin: 0, fontSize: 17, color: '#3B4A60', maxWidth: 720 }}>Gazetedeki ya da kitaptaki bulmacayı gir; cevabı tek tıkla gör ya da adım adım çözümle her rakamın neden oraya geldiğini öğren. Ücretsiz, üyelik gerekmez, her şey tarayıcında çalışır.</p>
        </header>
        <section className="kart"><SudokuCozucu /></section>
        <section className="kart">
          <h2>Sudoku çözümü: cevap değil, yöntem</h2>
          <p>Çoğu sudoku çözücü yalnızca sonucu verir. MaviSudoku çözücüsü her adımda en kolay mantıklı hamleyi bulur ve açıklar: bir birimde kalan son boş hücre, tek aday ya da gizli tekli. Takıldığın yerde yalnızca bir adım ilerleyip bulmacanın kalanını kendin çözebilirsin.</p>
          <p>Teknikleri ayrıntılı öğrenmek için <Link href="/taktikler/sudoku-cozme-yontemleri">sudoku çözme yöntemleri</Link> rehberine, en baştan başlamak için <Link href="/taktikler/sudoku-nasil-oynanir">sudoku nasıl oynanır</Link> yazısına göz at. Kendi bulmacanı çözmek yerine yenisini istersen <Link href="/oyna/kolay">kolay</Link>, <Link href="/oyna/zor">zor</Link> ya da <Link href="/oyna/uzman">uzman sudoku</Link> oyna.</p>
        </section>
        <section className="kart sss" aria-labelledby="sss-b">
          <h2 id="sss-b">Sık sorulan sorular</h2>
          {SSS.map((x) => <details key={x.s}><summary>{x.s}</summary><p>{x.c}</p></details>)}
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
    </>
  );
}
