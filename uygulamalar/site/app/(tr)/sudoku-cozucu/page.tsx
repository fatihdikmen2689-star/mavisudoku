import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { Cozucu } from '../../../bilesenler/Cozucu.tsx';
import { SayfaBasi, Sss } from '../../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../../bilesenler/Reklam.tsx';
import { ldMetni, siteKokAdresi } from '../../../lib/icerik/seo.ts';

export const generateMetadata = () => yerelMeta({
  title: 'Sudoku çözücü: sudoku çöz, çözümü adım adım gör',
  description: 'Ücretsiz online sudoku çözücü: bulmacanı gir, sudoku çözümünü tek tıkla gör ya da her adımın nedenini açıklayan adım adım çözümle öğren. 9×9, 6×6 ve 4×4 sudoku.',
  alternates: { canonical: '/sudoku-cozucu' },
}, '/sudoku-cozucu');

const SSS = [
  { s: 'Sudoku çözücü nasıl kullanılır?', c: 'Izgarada bir hücreye dokun ve rakamı yaz (klavye ya da ekrandaki rakam tuşları). Bütün verilen rakamları girdikten sonra "Adım adım çöz" ile her adımın açıklamasını gör ya da "Tümünü çöz" ile cevabı tek seferde al.' },
  { s: 'Adım adım çözüm ne işe yarar?', c: 'Çözücü her adımda en kolay mantıklı hamleyi bulur ve neden o rakamın oraya geldiğini anlatır: son boş hücre, tek aday ya da gizli tekli. Böylece yalnızca cevabı değil, yöntemi de öğrenirsin.' },
  { s: 'Çözücü "birden fazla çözüm var" diyor, ne demek?', c: 'Girilen rakamlar tek bir çözüme yetmiyor. Gerçek bir sudokunun tek çözümü olur; büyük ihtimalle bir rakam eksik ya da yanlış girildi.' },
  { s: 'Bulmacanın zorluğunu da gösteriyor mu?', c: 'Evet. 9×9 bulmacalarda çözümün hangi teknikleri gerektirdiğine bakar ve bulmacayı Kolay, Orta, Zor, Uzman, Usta ya da Ekstrem olarak sınıflandırır.' },
];

export default async function CozucuSayfasi() {
  const ç = await cevirmen();
  const ld = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'MaviSudoku sudoku çözücü', url: `${siteKokAdresi()}/sudoku-cozucu`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', inLanguage: 'tr', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' } };
  return (
    <main>
      <div className="kap-genis">
        <SayfaBasi yol={[['MaviSudoku', '/'], [ç('Sudoku çözücü'), '/sudoku-cozucu']]} baslik={ç('Sudoku çözücü')}
          aciklama={ç('Gazetedeki ya da kitaptaki bulmacayı gir. Cevabı tek tıkla gör ya da her rakamın neden oraya geldiğini adım adım öğren.')} />
        <Cozucu />
      </div>
      <div style={{ marginTop: 72 }}><ReklamBolumu /></div>
      <section className="kap-dar makale" style={{ paddingTop: 32 }}>
        <h2 style={{ marginTop: 0 }}><Ç>Sudoku çözümü: cevap değil, yöntem</Ç></h2>
        <p><Ç>Çoğu sudoku çözücü yalnızca sonucu verir. MaviSudoku çözücüsü her adımda en kolay mantıklı hamleyi bulur ve açıklar: bir birimde kalan son boş hücre, tek aday ya da gizli tekli. Takıldığın yerde yalnızca bir adım ilerleyip bulmacanın kalanını kendin çözebilirsin.</Ç></p>
        <p><Ç>Teknikleri ayrıntılı öğrenmek için</Ç> <Link href="/sudoku-taktikleri/sudoku-cozme-yontemleri"><Ç>sudoku çözme yöntemleri</Ç></Link> <Ç>rehberine, en baştan başlamak için</Ç> <Link href="/sudoku-taktikleri/sudoku-nasil-oynanir"><Ç>sudoku nasıl oynanır</Ç></Link> <Ç>yazısına göz at. Yeni bir bulmaca istersen</Ç> <Link href="/kolay-sudoku-oyna">kolay</Link>, <Link href="/zor-sudoku-oyna">zor</Link> <Ç>ya da</Ç> <Link href="/uzman-sudoku-oyna"><Ç>uzman sudoku</Ç></Link> oyna.</p>
      </section>
      <Sss sorular={SSS} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
    </main>
  );
}
