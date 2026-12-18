import Link from 'next/link';
import type { Metadata } from 'next';
import { bulmacaUret, type SeviyeId } from '@mavisudoku/motor';
import { gununTohumu } from '../../../lib/tarih.ts';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';

/** "sudoku örnekleri" aramasına yanıt: her seviyeden çözümlü bir örnek, her gün yenilenir */
export const revalidate = 3600;
export const metadata: Metadata = {
  title: 'Sudoku örnekleri: çözümlü kolay ve zor sudoku',
  description: 'Kolaydan usta seviyeye çözümlü sudoku örnekleri: çocuklar için 4x4 ve 6x6, yetişkinler için 9×9. Her örneğin cevabını gör, aynı seviyede hemen ücretsiz oyna.',
  alternates: { canonical: '/sudoku-ornekleri' },
};

const ORNEKLER: { seviye: SeviyeId; baslik: string; yazi: string; oyna: string; rehber?: [string, string] }[] = [
  { seviye: 'mini4', baslik: '4x4 sudoku örneği', yazi: 'Yalnızca 1, 2, 3 ve 4 rakamları kullanılır; her satır, sütun ve 2×2 kutuda her rakam bir kez yer alır. Okul öncesi ve 1. sınıf çocukları için ilk adım.', oyna: '/4x4-sudoku-oyna', rehber: ['1. sınıf sudoku', '/1-sinif-sudoku'] },
  { seviye: 'mini6', baslik: '6x6 sudoku örneği', yazi: '1\'den 6\'ya kadar rakamlar ve 2×3 kutular. 4×4\'ü rahat çözen çocuklar için bir sonraki basamak.', oyna: '/6x6-sudoku-oyna', rehber: ['2. sınıf sudoku', '/2-sinif-sudoku'] },
  { seviye: 'kolay', baslik: 'Kolay sudoku örneği', yazi: 'Verilen rakam çoktur; her boş hücre tarama ya da tek aday yöntemiyle bulunur, not almak gerekmez.', oyna: '/kolay-sudoku-oyna', rehber: ['Tek aday yöntemi', '/sudoku-taktikleri/tek-aday'] },
  { seviye: 'orta', baslik: 'Orta seviye sudoku örneği', yazi: 'Tarama tek başına yetmez; bir rakamın gidebileceği tek yeri bulduğun gizli tekli yöntemi gerekir.', oyna: '/orta-sudoku-oyna', rehber: ['Gizli tekli yöntemi', '/sudoku-taktikleri/gizli-tekli'] },
  { seviye: 'zor', baslik: 'Zor sudoku örneği', yazi: 'Aday işaretlemeden ilerlemek zordur; işaretleme ve çıplak çift gibi teknikler devreye girer.', oyna: '/zor-sudoku-oyna', rehber: ['Zor sudoku nasıl çözülür?', '/sudoku-taktikleri/zor-sudoku-nasil-cozulur'] },
  { seviye: 'uzman', baslik: 'Uzman sudoku örneği', yazi: 'Gizli çiftler, aday üçlüleri ve düzenli not takibi gerekir. İlk hamleyi bulmak bile düşünmeyi gerektirir.', oyna: '/uzman-sudoku-oyna', rehber: ['Sudoku çözme yöntemleri', '/sudoku-taktikleri/sudoku-cozme-yontemleri'] },
  { seviye: 'usta', baslik: 'Çok zor sudoku örneği (usta)', yazi: 'X-Wing ve XY-Wing gibi ileri teknikler gerektirir; yine de tek çözümlüdür ve tahmin gerekmez.', oyna: '/usta-sudoku-oyna', rehber: ['X-Wing tekniği', '/sudoku-taktikleri/x-wing'] },
];

export default function SudokuOrnekleri() {
  const tohum = gununTohumu();
  const ornekler = ORNEKLER.map((o, i) => ({ ...o, b: bulmacaUret(o.seviye, (tohum + i * 104729) >>> 0) }));
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Sudoku örnekleri', '/sudoku-ornekleri']]} baslik="Sudoku örnekleri"
        aciklama="Her seviyeden bir örnek sudoku ve çözümü. Farkı gör, sana uygun olanı seç, aynı seviyede hemen oyna. Örnekler her gün yenilenir." />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {ornekler.map((o, k) => o.b && (
          <div key={o.seviye}>
            <section className="kart gorun" aria-labelledby={`ornek-${o.seviye}`} style={{ padding: 32, display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ flex: '1 1 300px', minWidth: 0 }}>
                <h2 id={`ornek-${o.seviye}`} className="h3">{o.baslik}</h2>
                <p style={{ marginTop: 10, fontSize: 17, color: 'var(--koyu-gri)' }}>{o.yazi}</p>
                <p className="kucuk" style={{ marginTop: 8 }}>{o.b.ipucuSayisi} verilen rakam</p>
                <div className="dugmeler" style={{ marginTop: 18, gap: 20 }}>
                  <Link href={o.oyna} className="dugme">Bu seviyede oyna</Link>
                  {o.rehber && <Link href={o.rehber[1]} className="bag">{o.rehber[0]}</Link>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <figure style={{ margin: 0, width: 220 }}>
                  <MiniIzgara bulmaca={o.b.bulmaca} etiket={`${o.baslik}: bulmaca`} />
                  <figcaption className="kucuk" style={{ marginTop: 8 }}>Bulmaca</figcaption>
                </figure>
                <details style={{ width: 220 }}>
                  <summary style={{ cursor: 'pointer', fontSize: 15, color: 'var(--mavi)', listStyle: 'none', padding: '0 0 8px' }}>Çözümü göster ›</summary>
                  <MiniIzgara bulmaca={o.b.bulmaca} cozum={o.b.cozum} etiket={`${o.baslik}: çözüm`} />
                </details>
              </div>
            </section>
            {k === 2 && <Reklam yer="icerik" bicim="yatay" dis={{ margin: '40px 0 24px' }} />}
          </div>
        ))}
      </div>
      <section className="makale" style={{ maxWidth: 760, marginTop: 64 }}>
        <h2>Sudoku örnekleri nasıl çözülür?</h2>
        <p>Her örnekte kural aynıdır: her satır, her sütun ve her kutu rakamları birer kez içermelidir. Önce bir rakamın satırlarda ve kutularda nereye gelebileceğini tara; tek yer kaldıysa yaz. Bu yetmediğinde boş hücrelere olası rakamları not al ve notları eleyerek ilerle. Adım adım anlatım için <Link href="/sudoku-taktikleri/sudoku-nasil-oynanir">sudoku nasıl oynanır</Link> rehberine bak; kendi bulmacanın çözümünü görmek için <Link href="/sudoku-cozucu">sudoku çözücüyü</Link> kullan.</p>
        <h2>Daha fazla sudoku örneği</h2>
        <p>Kâğıtta çözmek için her seviyeden cevap anahtarlı <Link href="/yazdirilabilir-sudoku">sudoku PDF</Link> indirebilirsin: <Link href="/yazdirilabilir/kolay-sudoku-pdf">kolay</Link>, <Link href="/yazdirilabilir/orta-sudoku-pdf">orta</Link>, <Link href="/yazdirilabilir/zor-sudoku-pdf">zor</Link>, <Link href="/yazdirilabilir/uzman-sudoku-pdf">uzman</Link> ve <Link href="/yazdirilabilir/cok-zor-sudoku-pdf">çok zor</Link>. Ekranda oynamak istersen tüm <Link href="/sudoku-seviyeleri">sudoku seviyelerine</Link> göz at ya da <Link href="/gunluk-sudoku-oyna">günün sudokusunu</Link> dene.</p>
      </section>
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 56 }} />
    </main>
  );
}
