import Link from 'next/link';
import type { Metadata } from 'next';
import { bulmacaUret, type SeviyeId } from '@mavisudoku/motor';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { MiniIzgara } from '../../bilesenler/MiniIzgara.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { gununTohumu } from '../../sunucu/yazdir.ts';
import { yolVerisi, ldMetni } from '../../lib/seo.ts';

/** "sudoku örnekleri" aramasına yanıt: her seviyeden bir çözümlü örnek */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Sudoku örnekleri: çözümlü kolay ve zor sudoku',
  description: 'Kolaydan usta seviyeye çözümlü sudoku örnekleri: çocuklar için 4x4 ve 6x6, yetişkinler için 9×9. Her örneğin cevabını gör, aynı seviyede hemen ücretsiz oyna.',
  alternates: { canonical: '/sudoku-ornekleri' },
};

const ORNEKLER: { seviye: SeviyeId; baslik: string; yazi: string; oyna: string; rehber?: [string, string] }[] = [
  { seviye: 'mini4', baslik: '4x4 sudoku örneği', yazi: 'Yalnızca 1, 2, 3 ve 4 rakamları kullanılır; her satır, sütun ve 2×2 kutuda her rakam bir kez yer alır. Okul öncesi ve 1. sınıf çocukları için ilk adım.', oyna: '/oyna/mini4', rehber: ['1. sınıf sudoku', '/1-sinif-sudoku'] },
  { seviye: 'mini6', baslik: '6x6 sudoku örneği', yazi: '1\'den 6\'ya kadar rakamlar ve 2×3 kutular. 4×4\'ü rahat çözen çocuklar için bir sonraki basamak.', oyna: '/oyna/mini6', rehber: ['2. sınıf sudoku', '/2-sinif-sudoku'] },
  { seviye: 'kolay', baslik: 'Kolay sudoku örneği', yazi: 'Verilen rakam çoktur; her boş hücre tarama ya da tek aday yöntemiyle bulunur, not almak gerekmez.', oyna: '/oyna/kolay', rehber: ['Tek aday yöntemi', '/taktikler/tek-aday'] },
  { seviye: 'orta', baslik: 'Orta seviye sudoku örneği', yazi: 'Tarama tek başına yetmez; bir rakamın gidebileceği tek yeri bulduğun gizli tekli yöntemi gerekir.', oyna: '/oyna/orta', rehber: ['Gizli tekli yöntemi', '/taktikler/gizli-tekli'] },
  { seviye: 'zor', baslik: 'Zor sudoku örneği', yazi: 'Aday işaretlemeden ilerlemek zordur; işaretleme ve çıplak çift gibi teknikler devreye girer.', oyna: '/oyna/zor', rehber: ['Zor sudoku nasıl çözülür?', '/taktikler/zor-sudoku-nasil-cozulur'] },
  { seviye: 'uzman', baslik: 'Uzman sudoku örneği', yazi: 'Gizli çiftler, aday üçlüleri ve düzenli not takibi gerekir. İlk hamleyi bulmak bile düşünmeyi gerektirir.', oyna: '/oyna/uzman', rehber: ['Sudoku çözme yöntemleri', '/taktikler/sudoku-cozme-yontemleri'] },
  { seviye: 'usta', baslik: 'Çok zor sudoku örneği (usta)', yazi: 'X-Wing ve XY-Wing gibi ileri teknikler gerektirir; yine de tek çözümlüdür ve tahmin gerekmez.', oyna: '/oyna/usta', rehber: ['X-Wing tekniği', '/taktikler/x-wing'] },
];

export default async function SudokuOrnekleri() {
  const tohum = gununTohumu();
  const ornekler = ORNEKLER.map((o, i) => ({ ...o, b: bulmacaUret(o.seviye, (tohum + i * 104729) >>> 0) }));
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} />
      <main className="sayfa" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <header>
          <Maskot hal="mutlu" boyut={72} className="baslik-maskot" />
          <h1 style={{ margin: '6px 0 10px', fontSize: 34, lineHeight: 1.15, fontWeight: 700, color: 'var(--lacivert)' }}>Sudoku örnekleri: kolaydan zora çözümlü bulmacalar</h1>
          <p style={{ margin: 0, fontSize: 17, color: '#3B4A60', maxWidth: 720 }}>Her seviyeden bir örnek sudoku ve cevabı. Seviyeler arasındaki farkı gör, sana uygun olanı seç, aynı seviyede hemen ücretsiz oyna. Örnekler her gün yenilenir.</p>
        </header>

        {ornekler.map((o) => o.b && (
          <section key={o.seviye} className="kart" aria-labelledby={`ornek-${o.seviye}`}>
            <h2 id={`ornek-${o.seviye}`}>{o.baslik}</h2>
            <p>{o.yazi}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' }}>
              <figure style={{ margin: 0 }}>
                <MiniIzgara bulmaca={o.b.bulmaca} boyut={230} />
                <figcaption style={{ fontSize: 13, color: 'var(--soluk)', marginTop: 6 }}>Bulmaca · {o.b.ipucuSayisi} verilen rakam</figcaption>
              </figure>
              <details>
                <summary style={{ cursor: 'pointer', fontWeight: 600, padding: '6px 0' }}>Çözümünü göster</summary>
                <MiniIzgara bulmaca={o.b.cozum} boyut={230} />
              </details>
            </div>
            <p style={{ margin: '12px 0 0' }}>
              <Link href={o.oyna} style={{ fontWeight: 600 }}>{o.baslik.replace(' örneği', '').replace(' (usta)', '')} oyna</Link>
              {o.rehber && <> · <Link href={o.rehber[1]}>{o.rehber[0]}</Link></>}
            </p>
          </section>
        ))}

        <section className="kart">
          <h2>Sudoku örnekleri nasıl çözülür?</h2>
          <p>Her örnekte kural aynıdır: her satır, her sütun ve her kutu rakamları birer kez içermelidir. Önce bir rakamın satırlarda ve kutularda nereye gelebileceğini tara; tek yer kaldıysa yaz. Bu yetmediğinde boş hücrelere olası rakamları not al ve notları eleyerek ilerle. Adım adım anlatım için <Link href="/taktikler/sudoku-nasil-oynanir">sudoku nasıl oynanır</Link> rehberine bak; kendi bulmacanın çözümünü görmek için <Link href="/sudoku-cozucu">sudoku çözücüyü</Link> kullan.</p>
        </section>

        <section className="kart">
          <h2>Daha fazla sudoku örneği</h2>
          <p>Kâğıtta çözmek için her seviyeden cevap anahtarlı <Link href="/yazdirilabilir">sudoku PDF</Link> indirebilirsin: <Link href="/yazdirilabilir/kolay-sudoku-pdf">kolay</Link>, <Link href="/yazdirilabilir/orta-sudoku-pdf">orta</Link>, <Link href="/yazdirilabilir/zor-sudoku-pdf">zor</Link>, <Link href="/yazdirilabilir/uzman-sudoku-pdf">uzman</Link> ve <Link href="/yazdirilabilir/cok-zor-sudoku-pdf">çok zor</Link>. Ekranda oynamak istersen tüm <Link href="/seviyeler">sudoku seviyelerine</Link> göz at ya da herkesin aynı bulmacayı çözdüğü <Link href="/gunluk">günün sudokusunu</Link> dene.</p>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Sudoku örnekleri', '/sudoku-ornekleri']])) }} />
    </>
  );
}
