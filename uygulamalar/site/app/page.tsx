import Link from 'next/link';
import type { Metadata } from 'next';
import { gununBulmacasi } from '../sunucu/bulmaca.ts';
import { SEVIYE } from '../lib/seviye.ts';
import { ANA_SAYFA_SSS, anaSayfaVerisi, ldMetni } from '../lib/icerik/seo.ts';
import { GeriSayim, KisiselDegerler, HaftaTakvimi } from '../bilesenler/Canli.tsx';
import { SeviyeKarolari, Sss } from '../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../bilesenler/Reklam.tsx';
import { MiniIzgara } from '../bilesenler/MiniIzgara.tsx';
import { SiralamaTablosu } from '../bilesenler/Siralama.tsx';

export const metadata: Metadata = {
  title: { absolute: 'Sudoku (su doku) oyna: ücretsiz online sudoku · MaviSudoku' },
  description: 'Ücretsiz online sudoku oyna. Su doku severler için her gün yeni bulmaca, 8 seviye (mini, kolay, orta, zor, uzman, usta, ekstrem), açıklamalı ipucu ve not modu. Üyelik gerekmez.',
  alternates: { canonical: '/' },
};

// Günün bulmacası her gün değişir: sayfa saatlik yenilenir
export const revalidate = 300;

const ONE_CIKANLAR = [
  { kat: 'Günün sudokusu', baslik: 'Her gün yeni.\nHerkese aynı.', metin: 'Gece yarısı yenilenir. Çöz, serini büyüt.', simge: '', koyu: false, href: '/gunluk' },
  { kat: 'Açıklamalı ipucu', baslik: 'Cevabı değil, yolu gösterir.', metin: 'Takıldığında hangi yöntemin işe yaradığını adım adım gör.', simge: '?', koyu: true, href: '/oyna/orta' },
  { kat: 'Not modu', baslik: 'Kalemle yazar gibi.', metin: 'Adayları not al; doğru rakamı girince notlar kendiliğinden silinir.', simge: '1 2\n3 ·', koyu: false, href: '/taktikler/sudokuda-not-alma' },
  { kat: 'Kazık sudoku', baslik: 'Kafesler ve toplamlar.', metin: 'Killer sudokunun Türkçesi. Her gün yeni bir kazık bulmaca.', simge: '17', koyu: true, href: '/kazik-sudoku' },
  { kat: 'Sudoku çözücü', baslik: 'Takıldığın bulmacayı çöz.', metin: 'Gazetedeki sudokuyu gir, çözümü ve izlenecek yolu gör.', simge: '✓', koyu: false, href: '/sudoku-cozucu' },
];

export default function AnaSayfa() {
  const gun = gununBulmacasi();
  const seviyeAdi = SEVIYE[gun.seviye].ad;
  const simgeli = ONE_CIKANLAR.map((o, k) => (k === 0 ? { ...o, simge: `#${gun.no}` } : o));
  return (
    <main>
      <section className="vitrin">
        <h1>
          <span className="ust-baslik yukari" style={{ display: 'block' }}>Sudoku oyna · Günün sudokusu: {seviyeAdi}</span>
          <span className="dev yukari g1" style={{ display: 'block', maxWidth: 920, margin: '0 auto' }}>Sadece sen ve 81 kare.</span>
        </h1>
        <p className="alt-metin yukari g2">Her gün yeni bir su doku bulmacası. Herkes aynısını çözer. Ücretsiz, üyeliksiz.</p>
        <div className="dugmeler yukari g3">
          <Link href="/gunluk" className="dugme">Günün sudokusunu çöz</Link>
          <Link href="/taktikler/sudoku-nasil-oynanir" className="bag">Nasıl oynanır</Link>
        </div>
        <div className="vitrin-tahta yukari g2">
          <Link href="/gunluk" className="vitrin-cerceve" style={{ display: 'block', color: 'inherit', textDecoration: 'none' }} aria-label={`Günün sudokusu #${gun.no}, ${seviyeAdi}: oynamak için aç`}>
            <div className="vitrin-izgara">
              <svg viewBox="0 0 900 900" aria-hidden="true">
                <g className="ince">{[100, 200, 400, 500, 700, 800].flatMap((x) => [<path key={'d' + x} d={`M${x} 0v900`} />, <path key={'y' + x} d={`M0 ${x}h900`} />])}</g>
                <g className="kalin"><path d="M300 0v900" /><path d="M600 0v900" /><path d="M0 300h900" /><path d="M0 600h900" /></g>
                <rect className="cer" x="3" y="3" width="894" height="894" rx="26" />
              </svg>
              <div className="vitrin-rakamlar" aria-hidden="true">
                {[...gun.bulmaca].map((c, i) => <span key={i} style={{ animationDelay: `${(1.4 + i * 0.01).toFixed(2)}s` }}>{c === '0' ? '' : c}</span>)}
              </div>
            </div>
          </Link>
          <p className="vitrin-alt">Günün sudokusu #{gun.no} · Yeni bulmacaya <GeriSayim /></p>
        </div>
      </section>

      <section className="bolum bolum-gri" aria-labelledby="sv">
        <div className="kap">
          <div className="sv-bas gorun">
            <div>
              <h2 id="sv" className="h2">Bugün hangi zorluk?</h2>
              <p className="orta-metin" style={{ marginTop: 12 }}>Sekiz seviye, açıktan koyuya. Her bulmaca tek çözümlü.</p>
            </div>
            <Link href="/seviyeler" className="bag">Hangisi bana göre</Link>
          </div>
          <SeviyeKarolari />
        </div>
      </section>

      <section className="bolum" aria-labelledby="sira">
        <div className="kap sv-duzen">
          <div className="sv-sol gorun">
            <h2 id="sira" className="h2">Bugünün en iyileri.</h2>
            <p className="orta-metin">Günün sudokusunu en yüksek puanla çözenler. Puan; seviye, süre, hata ve ipucuna göre hesaplanır.</p>
            <div className="dugmeler" style={{ marginTop: 22, gap: 24 }}>
              <Link href="/gunluk" className="dugme">Sen de çöz</Link>
              <Link href="/siralama" className="bag">Tüm sıralama</Link>
            </div>
          </div>
          <div className="kart" style={{ flex: '1 1 480px', minWidth: 0, padding: 16 }}><SiralamaTablosu tur="gun" limit={5} /></div>
        </div>
      </section>

      <ReklamBolumu />

      <section className="bolum" style={{ paddingTop: 64 }} aria-labelledby="one">
        <h2 id="one" className="h2 gorun" style={{ maxWidth: 980, margin: '0 auto 40px', padding: '0 22px' }}>Öne çıkanlar.</h2>
        <div className="serit">
          {simgeli.map((o) => (
            <Link key={o.kat} href={o.href} className={`serit-kart gorun${o.koyu ? ' koyu' : ''}`}>
              <p className="kat">{o.kat}</p>
              <h3 style={{ whiteSpace: 'pre-line' }}>{o.baslik}</h3>
              <p className="ac">{o.metin}</p>
              <span className="simge" aria-hidden="true">{o.simge}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="karolar">
        <div className="karo koyu gorun">
          <h2 className="h2">Arkadaşınla.</h2>
          <p className="orta-metin">Aynı bulmaca. Aynı anda. İlk bitiren kazanır.</p>
          <div className="dugmeler" style={{ justifyContent: 'center', gap: 24 }}>
            <Link href="/arkadas" className="bag">Oda kur</Link>
            <Link href="/arkadas#katil" className="bag">Odaya katıl</Link>
          </div>
          <div className="karo-alt" aria-hidden="true">
            <span className="skor"><b>4:12</b><span>Sen · kazandın</span></span>
            <span className="skor"><b style={{ color: '#8E8E93' }}>4:40</b><span>Arkadaşın</span></span>
          </div>
        </div>
        <div className="karo gorun">
          <h2 className="h2">Kâğıtta da güzel.</h2>
          <p className="orta-metin">Cevap anahtarlı sudoku PDF. Çocuklar için 4×4 ve 6×6.</p>
          <div className="dugmeler" style={{ justifyContent: 'center', gap: 24 }}>
            <Link href="/yazdirilabilir" className="bag">PDF indir</Link>
            <Link href="/1-sinif-sudoku" className="bag">Sınıflar için</Link>
          </div>
          <div className="karo-alt" aria-hidden="true">
            <span className="kagit" style={{ transform: 'rotate(-4deg)' }}><MiniIzgara bulmaca="1004020000304001" yaziBoyu="13px" /></span>
            <span className="kagit" style={{ transform: 'rotate(3deg)' }}><MiniIzgara bulmaca="300040020100006005001000600002040003" yaziBoyu="10px" /></span>
          </div>
        </div>
      </section>

      <ReklamBolumu />

      <section className="mavi-bant">
        <div className="gorun" style={{ flex: '1 1 380px', maxWidth: 460, minWidth: 0 }}>
          <h2 className="h2" style={{ fontSize: 'clamp(40px, 6vw, 64px)', lineHeight: 1 }}>Her gün<br />biraz daha iyi.</h2>
          <p className="orta-metin">Serin, çözdüğün bulmacalar ve en iyi sürelerin bu cihazda tutulur. Hesap açman gerekmez.</p>
          <KisiselDegerler />
          <Link href="/gunluk" className="dugme dugme-beyaz" style={{ marginTop: 34 }}>Bugünün bulmacasına başla</Link>
        </div>
        <div aria-hidden="true" style={{ flex: '0 1 300px', minWidth: 220 }}><HaftaTakvimi /></div>
      </section>

      <Sss sorular={ANA_SAYFA_SSS} />

      <section className="bolum ortali" style={{ paddingTop: 0 }}>
        <div className="kap">
          <h2 className="h2 gorun">Hemen başla.</h2>
          <p className="orta-metin" style={{ margin: '12px auto 30px', maxWidth: 520 }}>Üye olmadan, tarayıcında su doku oyna. Bilgisayarda da telefonda da.</p>
          <div className="dugmeler">
            <Link href="/gunluk" className="dugme">Günün sudokusu</Link>
            <Link href="/oyna/kolay" className="bag">Kolay bir bulmacayla başla</Link>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(anaSayfaVerisi(ANA_SAYFA_SSS)) }} />
    </main>
  );
}
