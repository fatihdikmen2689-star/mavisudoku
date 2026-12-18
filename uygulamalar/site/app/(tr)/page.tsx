import Link from 'next/link';
import type { Metadata } from 'next';
import { dilAlternatifleri } from '../../lib/dil/yollar.ts';
import { gununBulmacasi, seviyeninGunlukBulmacasi } from '../../sunucu/bulmaca.ts';
import { SEVIYE } from '../../lib/seviye.ts';
import { ANA_SAYFA_SSS, anaSayfaVerisi, ldMetni } from '../../lib/icerik/seo.ts';
import { TAM_IZGARA, satirHucreleri, sutunHucreleri, kutuHucreleri } from '../../lib/icerik/sekiller.ts';
import { GeriSayim } from '../../bilesenler/Canli.tsx';
import { Sss } from '../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../bilesenler/Reklam.tsx';
import { SeviyeSekmesi } from '../../bilesenler/SeviyeSekmesi.tsx';
import { Oyun } from '../../bilesenler/Oyun.tsx';
import { TaktikSekil } from '../../bilesenler/TaktikSekil.tsx';
import { SiralamaTablosu } from '../../bilesenler/Siralama.tsx';
import { Logo } from '../../bilesenler/Logo.tsx';

export const metadata: Metadata = {
  title: { absolute: 'Sudoku oyna: ücretsiz online sudoku (su doku) · MaviSudoku' },
  description: 'Sudoku oyna: ücretsiz online sudoku (su doku). Kolaydan ekstreme 8 seviye, her gün yeni bulmaca, açıklamalı ipucu, not modu ve arkadaşlarla oyna. Üyelik gerekmez.',
  alternates: { canonical: '/', languages: dilAlternatifleri({ tur: 'ana' }) },
};

export const revalidate = 300;

const tam = Object.fromEntries(TAM_IZGARA.map((v, i) => [i, v]));

const KURALLAR = [
  { b: 'Her satır', m: '1’den 9’a kadar rakamlar her yatay satırda birer kez bulunur.', sekil: satirHucreleri(1) },
  { b: 'Her sütun', m: 'Aynı rakam bir dikey sütunda iki kez yer alamaz.', sekil: sutunHucreleri(6) },
  { b: 'Her 3×3 kutu', m: 'Kalın çizgili dokuz kutunun her birinde 1–9 birer kez olur.', sekil: kutuHucreleri(4) },
];

const KISAYOL = [
  { ust: 'Her gün yeni', b: 'Günün sudokusu', m: 'Herkes aynı bulmacayı çözer, sıralamaya girersin.', href: '/gunluk-sudoku-oyna', koyu: false },
  { ust: '2–8 kişi', b: 'Arkadaşınla oyna', m: 'Oda kur, WhatsApp’tan paylaş. İlk bitiren kazanır.', href: '/arkadasinla-sudoku-oyna', koyu: true },
  { ust: 'Puan tablosu', b: 'Sıralama', m: 'Bugünün, haftanın ve tüm zamanların en iyileri.', href: '/sudoku-siralamasi', koyu: false },
];

const YAZILAR: [string, string, string][] = [
  ['Sudoku nasıl oynanır?', 'Kurallar ve adım adım örnek', '/sudoku-taktikleri/sudoku-nasil-oynanir'],
  ['Sudoku çözme yöntemleri', 'Tek aday, gizli tekli, X-Wing', '/sudoku-taktikleri/sudoku-cozme-yontemleri'],
  ['Sudoku ipuçları', 'Daha hızlı çözmek için 10 öneri', '/sudoku-taktikleri/sudoku-ipuclari'],
  ['Sudokunun tarihi', 'Sudoku ne demek, nereden çıktı?', '/sudoku-taktikleri/sudoku-tarihi'],
];

export default function AnaSayfa() {
  const b = seviyeninGunlukBulmacasi('kolay');
  const gun = gununBulmacasi();
  return (
    <main>
      {/* 1. Hemen oyna */}
      <section className="kap-genis oyun-sayfa ana-oyun" aria-labelledby="ana-baslik">
        <header className="ana-bas">
          <div>
            <h1 id="ana-baslik" className="ana-h1">Sudoku oyna</h1>
            <p className="ana-alt">Ücretsiz online sudoku (su doku). Kolaydan ekstreme, her gün yeni bulmaca, üyelik gerekmez.</p>
          </div>
          <Link href="/gunluk-sudoku-oyna" className="ana-gunluk"><span className="nabiz" />Günün sudokusu<span className="ana-gunluk-ek"> #{gun.no} · {SEVIYE[gun.seviye].ad}</span><b>›</b></Link>
        </header>
        <SeviyeSekmesi aktif="kolay" />
        <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={b.baslik} seviye="kolay" bulmaca={b.bulmaca} cozum={b.cozum} />
      </section>

      {/* 2. Kısayollar */}
      <section className="kap-genis oyun-sayfa" style={{ paddingTop: 0, paddingBottom: 24 }} aria-label="Diğer oyunlar">
        <div className="kisayollar">
          {KISAYOL.map((k) => (
            <Link key={k.href} href={k.href} className={`kisayol${k.koyu ? ' koyu' : ''}`}>
              <span className="kisayol-ust">{k.ust}</span>
              <b>{k.b}</b>
              <span className="kisayol-m">{k.m}</span>
              {k.href === '/gunluk-sudoku-oyna' && <span className="kisayol-m">Yeni bulmacaya <GeriSayim /></span>}
              <span className="kisayol-ok" aria-hidden="true">›</span>
            </Link>
          ))}
        </div>
      </section>

      <ReklamBolumu />

      {/* 3. Nasıl oynanır */}
      <section className="bolum" aria-labelledby="nasil">
        <div className="kap">
          <div className="bolum-bas gorun">
            <h2 id="nasil" className="h2">Sudoku nasıl oynanır?</h2>
            <p className="orta-metin">Tek bir kural var: 9×9 ızgarada her satır, her sütun ve her 3×3 kutu 1’den 9’a kadar rakamları birer kez içerir. Matematik gerekmez, tahmin gerekmez; yalnızca mantık.</p>
          </div>
          <div className="kural-karolar">
            {KURALLAR.map((k) => (
              <figure key={k.b} className="kart gorun">
                <TaktikSekil sekil={{ rakamlar: tam, bolge: k.sekil, aciklama: '' }} />
                <figcaption><b>{k.b}</b><span>{k.m}</span></figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: '10px 24px' }}><Link href="/sudoku-kurallari" className="bag">Sudoku kuralları</Link><Link href="/sudoku-taktikleri/sudoku-nasil-oynanir" className="bag">Adım adım örnek çözüm</Link></p>
        </div>
      </section>

      {/* 5. Sıralama */}
      <section className="bolum" aria-labelledby="sira">
        <div className="kap sv-duzen">
          <div className="sv-sol gorun">
            <h2 id="sira" className="h2">Bugünün en iyileri</h2>
            <p className="orta-metin">Günün sudokusunu en yüksek puanla çözenler. Puan seviyeye, süreye, hata ve ipucu sayısına göre hesaplanır.</p>
            <div className="dugmeler" style={{ marginTop: 22, gap: 24 }}>
              <Link href="/gunluk-sudoku-oyna" className="dugme">Sen de çöz</Link>
              <Link href="/sudoku-siralamasi" className="bag">Tüm sıralama</Link>
            </div>
          </div>
          <div className="kart" style={{ flex: '1 1 480px', minWidth: 0, padding: 16 }}><SiralamaTablosu tur="gun" limit={5} /></div>
        </div>
      </section>

      <ReklamBolumu />

      {/* 6. Sudoku nedir + yazılar */}
      <section className="bolum bolum-gri" aria-labelledby="nedir">
        <div className="kap nedir-duzen">
          <div className="makale gorun">
            <h2 id="nedir" className="h2" style={{ marginTop: 0, color: 'var(--metin)' }}>Sudoku nedir?</h2>
            <p style={{ marginTop: 16 }}>Sudoku, 9×9’luk bir ızgaraya rakamları kurallara uyarak yerleştirdiğin bir mantık bulmacasıdır. Adı Japoncadır ve kabaca “rakamlar tek olmalı” anlamına gelir. Türkiye’de “su doku” diye de aranır; doğru yazımı bitişik “sudoku”dur.</p>
            <p>MaviSudoku’daki her bulmaca kendi sudoku motorumuzla üretilir, tek çözümlüdür ve tahmin gerektirmez. Online sudoku oynarken not alabilir, açıklamalı ipucuyla hangi yöntemin işe yaradığını görebilir, istersen bulmacaları <Link href="/yazdirilabilir-sudoku">PDF olarak yazdırabilirsin</Link>. Çocuklar için <Link href="/4x4-sudoku-oyna">4×4</Link> ve <Link href="/6x6-sudoku-oyna">6×6 mini sudoku</Link> da var.</p>
          </div>
          <div className="yazi-listesi">
            {YAZILAR.map(([b, m, href]) => (
              <Link key={href} href={href} className="kart-bag gorun" style={{ background: '#fff' }}><b>{b}</b><span>{m}</span></Link>
            ))}
            <Link href="/sudoku-blog" className="bag" style={{ marginTop: 6 }}>Tüm yazılar</Link>
          </div>
        </div>
      </section>

      {/* 7. Araçlar */}
      <section className="bolum" style={{ paddingBottom: 0 }} aria-label="Araçlar">
        <div className="kap izgara-3">
          <Link href="/sudoku-cozucu" className="kart-bag" style={{ padding: 28 }}><b style={{ fontSize: 21 }}>Sudoku çözücü</b><span>Takıldığın bulmacayı gir, çözümü adım adım gör.</span></Link>
          <Link href="/yazdirilabilir-sudoku" className="kart-bag" style={{ padding: 28 }}><b style={{ fontSize: 21 }}>Sudoku PDF</b><span>Cevap anahtarlı, kolaydan ustaya yazdırılabilir sudoku.</span></Link>
          <Link href="/sudoku-ornekleri" className="kart-bag" style={{ padding: 28 }}><b style={{ fontSize: 21 }}>Sudoku örnekleri</b><span>Her seviyeden çözümlü bir örnek.</span></Link>
        </div>
      </section>

      <Sss sorular={ANA_SAYFA_SSS} />

      <section className="kap ortali" style={{ paddingBottom: 88 }}>
        <Logo boyut={48} className="ortali-logo" />
        <h2 className="h2" style={{ marginTop: 18 }}>Bir bulmaca daha?</h2>
        <div className="dugmeler" style={{ marginTop: 22 }}>
          <Link href="/gunluk-sudoku-oyna" className="dugme">Günün sudokusu</Link>
          <Link href="/orta-sudoku-oyna" className="bag">Orta seviye sudoku oyna</Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(anaSayfaVerisi(ANA_SAYFA_SSS)) }} />
    </main>
  );
}
