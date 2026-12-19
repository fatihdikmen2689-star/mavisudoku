import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen, dilAl } from '../../../sunucu/dil.ts';
import { DIL } from '../../../lib/dil/ayar.ts';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { GunlukOyun } from '../../../bilesenler/GunlukOyun.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { KisiselDegerler, HaftaTakvimi, GunlukSeriRozeti, GunlukSayac } from '../../../bilesenler/Canli.tsx';
import { gununBulmacasi, gununSonrakiBulmacasi } from '../../../sunucu/bulmaca.ts';
import { SiralamaTablosu } from '../../../bilesenler/Siralama.tsx';
import { SEVIYE } from '../../../lib/seviye.ts';
import { uzunTarih, gunAnahtari } from '../../../lib/tarih.ts';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => yerelMeta({
  title: 'Günün sudokusu: her gün yeni günlük sudoku',
  description: 'Günün sudokusu: herkes aynı bulmacayı çözer, her gece yarısı yenilenir. Ücretsiz günlük sudoku (su doku) oyna, serini büyüt. Üyelik gerekmez.',
  alternates: { canonical: '/gunluk-sudoku-oyna', languages: dilAlternatifleri({ tur: 'gunluk' }) },
}, '/gunluk-sudoku-oyna');

const ZORLUK: Record<string, number> = { Kolay: 1, Orta: 2, Zor: 3, Uzman: 4 };
const GUNLER: [string, string][] = [['Pazartesi', 'Kolay'], ['Salı', 'Orta'], ['Çarşamba', 'Orta'], ['Perşembe', 'Zor'], ['Cuma', 'Zor'], ['Cumartesi', 'Orta'], ['Pazar', 'Uzman']];

export default async function Gunluk() {
  const ç = await cevirmen();
  const dil = await dilAl();
  // Günün sudokusu her dilde o ülkenin gece yarısında değişir
  const anahtar = gunAnahtari(new Date(), DIL[dil].tz);
  const b = gununBulmacasi(anahtar);
  // Pazartesi 0 ... Pazar 6 (gün anahtarı Türkiye tarihidir)
  // Takvim karosu için gün, kısa ay ve gün adı (Türkiye tarihi)
  const tarihUtc = new Date(`${anahtar}T12:00:00Z`);
  const gunSayi = tarihUtc.getUTCDate();
  const ayKisa = new Intl.DateTimeFormat(DIL[dil].yerel, { timeZone: 'UTC', month: 'short' }).format(tarihUtc).toLocaleUpperCase(DIL[dil].yerel);
  const gunAdi = new Intl.DateTimeFormat(DIL[dil].yerel, { timeZone: 'UTC', weekday: 'long' }).format(tarihUtc);
  const bugunSira = (new Date(`${anahtar}T12:00:00Z`).getUTCDay() + 6) % 7;
  return (
    <main className="kap-genis oyun-sayfa gunluk-sayfa">
      <header className="gunluk-karo-bas">
        <div className="gunluk-karo-sol">
          <div className="gunluk-karo" aria-hidden="true"><span className="gunluk-karo-gun"><Ç>{gunAdi}</Ç></span><b><Ç>{gunSayi}</Ç></b><span className="gunluk-karo-ay"><Ç>{ayKisa}</Ç></span></div>
          <div>
            <h1 className="h1"><Ç>Günün sudokusu</Ç></h1>
            <p className="gunluk-karo-alt"><span className="gizli">{uzunTarih(anahtar, DIL[dil].yerel)} · </span><span className="gunluk-karo-gunadi" aria-hidden="true"><Ç>{gunAdi}</Ç> · </span><span className="gunluk-karo-zor"><Ç>{SEVIYE[b.seviye].ad}</Ç></span> · <span className="gunluk-karo-no">#{b.no}</span></p>
          </div>
        </div>
        <div className="gunluk-karo-sag"><GunlukSeriRozeti /><GunlukSayac /></div>
      </header>
      <GunlukOyun key={b.kimlik} gunun={b} sonraki={gununSonrakiBulmacasi(anahtar)} />

      <div className="gunluk-bento">
        <section className="kart gunluk-serin">
          <div className="gunluk-serin-metin">
            <h2 className="bk-ust bk-turuncu"><Ç>Serin</Ç></h2>
            <p className="orta-metin"><Ç>Her gün günün sudokusunu çözdükçe serin büyür. Bir gün atlarsan sıfırdan başlar.</Ç></p>
            <KisiselDegerler />
          </div>
          <div aria-hidden="true" className="gunluk-serin-takvim"><HaftaTakvimi /></div>
        </section>

        <section className="kart gunluk-sira" aria-labelledby="gun-sira">
          <div className="gunluk-kart-bas">
            <h2 id="gun-sira"><span className="bk-ust bk-turuncu"><Ç>Sıralama</Ç></span><Ç>Bugünün sıralaması</Ç></h2>
            <Link href="/sudoku-siralamasi" className="bag" style={{ fontSize: 15 }}><Ç>Tümü</Ç></Link>
          </div>
          <SiralamaTablosu tur="gun" limit={10} />
        </section>
      </div>

      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 56 }} />

      <section className="kart gunluk-gunler" aria-labelledby="gun-zorluk">
        <h2 id="gun-zorluk"><Ç>Hangi gün hangi zorluk?</Ç></h2>
        <p><Ç>Hafta başı daha kolay, hafta sonuna doğru daha zor bulmacalar gelir:</Ç></p>
        <ol className="gun-karolar">
          {GUNLER.map(([g, s], i) => (
            <li key={g} className={i === bugunSira ? 'bugun' : ''}>
              <span className="gun-ad"><Ç>{g}</Ç>{i === bugunSira && <b> <Ç>· Bugün</Ç></b>}</span>
              <span className="gun-seviye"><Ç>{s}</Ç></span>
              <span className="gun-nokta" aria-hidden="true">{[1, 2, 3, 4].map((n) => <i key={n} className={n <= ZORLUK[s] ? 'dolu' : ''} />)}</span>
            </li>
          ))}
        </ol>
        <p className="kucuk" style={{ marginTop: 14 }}><Ç>Bugünkü bulmaca sana kolay ya da zor geldiyse</Ç> <Link href="/sudoku-seviyeleri"><Ç>seviyeler</Ç></Link> <Ç>sayfasından istediğin zorlukta yeni bir sudoku açabilirsin.</Ç></p>
      </section>

      <section className="kart gunluk-nedir">
        <div>
          <h2><Ç>Günün sudokusu nedir?</Ç></h2>
          <p><Ç>Günün sudokusu, o gün herkesin çözdüğü tek bir bulmacadır. Her gece yarısı (Türkiye saati) yenilenir. Bulmacanın tek bir çözümü vardır ve tahmin yürütmeden, yalnızca mantıkla çözülür.</Ç></p>
        </div>
        <Link href="/sudoku-taktikleri/sudoku-nasil-oynanir" className="dugme dugme-beyaz"><Ç>Sudoku nasıl oynanır?</Ç></Link>
      </section>
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 64 }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], [ç('Günün sudokusu'), '/gunluk-sudoku-oyna']])) }} />
    </main>
  );
}
