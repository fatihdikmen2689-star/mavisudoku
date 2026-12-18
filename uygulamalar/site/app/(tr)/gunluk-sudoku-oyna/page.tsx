import Link from 'next/link';
import type { Metadata } from 'next';
import { GunlukOyun } from '../../../bilesenler/GunlukOyun.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { GeriSayim, KisiselDegerler, HaftaTakvimi } from '../../../bilesenler/Canli.tsx';
import { gununBulmacasi, gununSonrakiBulmacasi } from '../../../sunucu/bulmaca.ts';
import { SiralamaTablosu } from '../../../bilesenler/Siralama.tsx';
import { SEVIYE } from '../../../lib/seviye.ts';
import { uzunTarih, gunAnahtari } from '../../../lib/tarih.ts';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';

export const revalidate = 300;
export const metadata: Metadata = {
  title: 'Günün sudokusu: her gün yeni günlük sudoku',
  description: 'Günün sudokusu: herkes aynı bulmacayı çözer, her gece yarısı yenilenir. Ücretsiz günlük sudoku (su doku) oyna, serini büyüt. Üyelik gerekmez.',
  alternates: { canonical: '/gunluk-sudoku-oyna', languages: dilAlternatifleri({ tur: 'gunluk' }) },
};

const ZORLUK: Record<string, number> = { Kolay: 1, Orta: 2, Zor: 3, Uzman: 4 };
const GUNLER: [string, string][] = [['Pazartesi', 'Kolay'], ['Salı', 'Orta'], ['Çarşamba', 'Orta'], ['Perşembe', 'Zor'], ['Cuma', 'Zor'], ['Cumartesi', 'Orta'], ['Pazar', 'Uzman']];

export default function Gunluk() {
  const anahtar = gunAnahtari();
  const b = gununBulmacasi(anahtar);
  // Pazartesi 0 ... Pazar 6 (gün anahtarı Türkiye tarihidir)
  const bugunSira = (new Date(`${anahtar}T12:00:00Z`).getUTCDay() + 6) % 7;
  return (
    <main className="kap-genis oyun-sayfa gunluk-sayfa">
      <header className="gunluk-bas gunluk-yalin" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap', marginBottom: 28 }}>
        <div>
          <p className="ust-baslik gunluk-ust" style={{ fontSize: 15, marginBottom: 0, textTransform: 'capitalize' }}>{uzunTarih(anahtar)} · {SEVIYE[b.seviye].ad} · #{b.no}</p>
          <h1 className="h1" style={{ marginTop: 6 }}>Günün sudokusu</h1>
        </div>
        <p className="kucuk gunluk-sayac" style={{ fontSize: 15 }} aria-label="Yeni bulmacaya kalan süre"><span className="gunluk-saat" aria-hidden="true" /><span className="gunluk-sayac-yazi">Yeni bulmaca </span><GeriSayim kisa /><span className="gunluk-sayac-yazi"> sonra</span></p>
      </header>
      <GunlukOyun key={b.kimlik} gunun={b} sonraki={gununSonrakiBulmacasi(anahtar)} />

      <div className="gunluk-bento">
        <section className="kart gunluk-serin">
          <div className="gunluk-serin-metin">
            <h2 className="bk-ust bk-turuncu">Serin</h2>
            <p className="orta-metin">Her gün günün sudokusunu çözdükçe serin büyür. Bir gün atlarsan sıfırdan başlar.</p>
            <KisiselDegerler />
          </div>
          <div aria-hidden="true" className="gunluk-serin-takvim"><HaftaTakvimi /></div>
        </section>

        <section className="kart gunluk-sira" aria-labelledby="gun-sira">
          <div className="gunluk-kart-bas">
            <h2 id="gun-sira"><span className="bk-ust bk-turuncu">Sıralama</span>Bugünün sıralaması</h2>
            <Link href="/sudoku-siralamasi" className="bag" style={{ fontSize: 15 }}>Tümü</Link>
          </div>
          <SiralamaTablosu tur="gun" limit={10} />
        </section>
      </div>

      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 56 }} />

      <section className="kart gunluk-gunler" aria-labelledby="gun-zorluk">
        <h2 id="gun-zorluk">Hangi gün hangi zorluk?</h2>
        <p>Hafta başı daha kolay, hafta sonuna doğru daha zor bulmacalar gelir:</p>
        <ol className="gun-karolar">
          {GUNLER.map(([g, s], i) => (
            <li key={g} className={i === bugunSira ? 'bugun' : ''}>
              <span className="gun-ad">{g}{i === bugunSira && <b> · Bugün</b>}</span>
              <span className="gun-seviye">{s}</span>
              <span className="gun-nokta" aria-hidden="true">{[1, 2, 3, 4].map((n) => <i key={n} className={n <= ZORLUK[s] ? 'dolu' : ''} />)}</span>
            </li>
          ))}
        </ol>
        <p className="kucuk" style={{ marginTop: 14 }}>Bugünkü bulmaca sana kolay ya da zor geldiyse <Link href="/sudoku-seviyeleri">seviyeler</Link> sayfasından istediğin zorlukta yeni bir sudoku açabilirsin.</p>
      </section>

      <section className="kart gunluk-nedir">
        <div>
          <h2>Günün sudokusu nedir?</h2>
          <p>Günün sudokusu, o gün herkesin çözdüğü tek bir bulmacadır. Her gece yarısı (Türkiye saati) yenilenir. Bulmacanın tek bir çözümü vardır ve tahmin yürütmeden, yalnızca mantıkla çözülür.</p>
        </div>
        <Link href="/sudoku-taktikleri/sudoku-nasil-oynanir" className="dugme dugme-beyaz">Sudoku nasıl oynanır?</Link>
      </section>
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 64 }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Günün sudokusu', '/gunluk-sudoku-oyna']])) }} />
    </main>
  );
}
