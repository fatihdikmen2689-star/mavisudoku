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
  // Takvim karosu için gün, kısa ay ve gün adı (Türkiye tarihi)
  const tarihUtc = new Date(`${anahtar}T12:00:00Z`);
  const gunSayi = tarihUtc.getUTCDate();
  const ayKisa = new Intl.DateTimeFormat('tr-TR', { timeZone: 'UTC', month: 'short' }).format(tarihUtc).toLocaleUpperCase('tr-TR');
  const gunAdi = new Intl.DateTimeFormat('tr-TR', { timeZone: 'UTC', weekday: 'long' }).format(tarihUtc);
  const bugunSira = (new Date(`${anahtar}T12:00:00Z`).getUTCDay() + 6) % 7;
  return (
    <main className="kap-genis oyun-sayfa gunluk-sayfa">
      <header className="gunluk-karo-bas">
        <div className="gunluk-karo-sol">
          <div className="gunluk-karo" aria-hidden="true"><span className="gunluk-karo-gun">{gunAdi}</span><b>{gunSayi}</b><span className="gunluk-karo-ay">{ayKisa}</span></div>
          <div>
            <h1 className="h1">Günün sudokusu</h1>
            <p className="gunluk-karo-alt"><span className="gizli">{uzunTarih(anahtar)} · </span><span className="gunluk-karo-gunadi" aria-hidden="true">{gunAdi} · </span><span className="gunluk-karo-zor">{SEVIYE[b.seviye].ad}</span> · <span className="gunluk-karo-no">#{b.no}</span></p>
          </div>
        </div>
        <p className="gunluk-karo-sayac" aria-label="Yeni bulmacaya kalan süre"><span className="gunluk-saat" aria-hidden="true" /><span><small>Yeni bulmacaya</small><GeriSayim kisa /></span></p>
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
