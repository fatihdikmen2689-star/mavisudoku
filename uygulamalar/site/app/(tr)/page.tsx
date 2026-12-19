import { gunAnahtari } from '../../lib/tarih.ts';
import { DIL } from '../../lib/dil/ayar.ts';
import { Ç } from '../../bilesenler/Dil.tsx';
import { yerelMeta } from '../../sunucu/meta.ts';
import { cevirmen, dilAl } from '../../sunucu/dil.ts';
import { icerik as dilIcerigi } from '../../lib/dil/icerik.ts';
import { Metin, hedefYolu } from '../../bilesenler/DilMetin.tsx';
import { Bag as Link } from '../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { gununBulmacasi, seviyeninGunlukBulmacasi } from '../../sunucu/bulmaca.ts';
import { SEVIYE } from '../../lib/seviye.ts';
import { ANA_SAYFA_SSS, anaSayfaVerisi, ldMetni } from '../../lib/icerik/seo.ts';
import { TAM_IZGARA, satirHucreleri, sutunHucreleri, kutuHucreleri } from '../../lib/icerik/sekiller.ts';
import { GeriSayim } from '../../bilesenler/Canli.tsx';
import { Sss } from '../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../bilesenler/Reklam.tsx';
import { SeviyeSekmesi } from '../../bilesenler/SeviyeSekmesi.tsx';
import { GunlukKart } from '../../bilesenler/GunlukKart.tsx';
import { SeviyeOyun } from '../../bilesenler/SeviyeOyun.tsx';
import { TaktikSekil } from '../../bilesenler/TaktikSekil.tsx';
import { SiralamaTablosu } from '../../bilesenler/Siralama.tsx';
import { Logo } from '../../bilesenler/Logo.tsx';
import { MiniIzgara } from '../../bilesenler/MiniIzgara.tsx';
import { dilAlternatifleri } from '../../lib/dil/yollar.ts';

export const generateMetadata = () => yerelMeta({
  title: { absolute: 'Sudoku oyna: ücretsiz online sudoku (su doku) · MaviSudoku' },
  description: 'Sudoku oyna: ücretsiz online sudoku (su doku). Kolaydan ekstreme 8 seviye, her gün yeni bulmaca, açıklamalı ipucu, not modu ve arkadaşlarla oyna. Üyelik gerekmez.',
  alternates: { canonical: '/', languages: dilAlternatifleri({ tur: 'ana' }) },
}, '/');

export const dynamic = 'force-dynamic';

const tam = Object.fromEntries(TAM_IZGARA.map((v, i) => [i, v]));

const KURALLAR = [
  { b: 'Her satır', m: '1’den 9’a kadar rakamlar her yatay satırda birer kez bulunur.', sekil: satirHucreleri(1) },
  { b: 'Her sütun', m: 'Aynı rakam bir dikey sütunda iki kez yer alamaz.', sekil: sutunHucreleri(6) },
  { b: 'Her 3×3 kutu', m: 'Kalın çizgili dokuz kutunun her birinde 1–9 birer kez olur.', sekil: kutuHucreleri(4) },
];


const YAZILAR: [string, string, string][] = [
  ['Sudoku nasıl oynanır?', 'Kurallar ve adım adım örnek', '/sudoku-taktikleri/sudoku-nasil-oynanir'],
  ['Sudoku çözme yöntemleri', 'Tek aday, gizli tekli, X-Wing', '/sudoku-taktikleri/sudoku-cozme-yontemleri'],
  ['Sudoku ipuçları', 'Daha hızlı çözmek için 10 öneri', '/sudoku-taktikleri/sudoku-ipuclari'],
  ['Sudokunun tarihi', 'Sudoku ne demek, nereden çıktı?', '/sudoku-taktikleri/sudoku-tarihi'],
];

export default async function AnaSayfa() {
  const ç = await cevirmen();
  /** Sayaç yazısı dile göre: "Yenisi 07:15 sonra" / "New one in 07:15" */
  const yenisi = ç('Yenisi {0} sonra').split('{0}');
  const dil = await dilAl();
  const gunKey = gunAnahtari(new Date(), DIL[dil].tz);
  const b = seviyeninGunlukBulmacasi('kolay', gunKey);
  const gun = gununBulmacasi(gunKey);
  // Yabancı dilde başlık ve anlatım bölümleri o dilin içerik paketinden (o ülkenin aramasına göre yazılmış)
  const c = dil === 'tr' ? null : dilIcerigi(dil)!;
  const kurallar = KURALLAR.map((k, i) => (c ? { ...k, ...c.ana.kurallar[i] } : k));
  const sss = c ? c.ana.sss : ANA_SAYFA_SSS;
  return (
    <main>
      {/* 1. Hemen oyna */}
      <section className="kap-genis oyun-sayfa ana-oyun" aria-labelledby="ana-baslik">
        <header className="ana-bas">
          <div>
            <h1 id="ana-baslik" className="ana-h1">{c ? c.ana.h1 : ç('Sudoku oyna')}</h1>
            <p className="ana-alt">{c ? c.ana.alt : ç('Ücretsiz online sudoku (su doku). Kolaydan ekstreme, her gün yeni bulmaca, üyelik gerekmez.')}</p>
          </div>
          <Link href="/gunluk-sudoku-oyna" className="ana-gunluk"><span className="nabiz" /><Ç>Günün sudokusu</Ç><span className="ana-gunluk-ek"> #{gun.no} · <Ç>{SEVIYE[gun.seviye].ad}</Ç></span><b>›</b></Link>
        </header>
        <SeviyeSekmesi aktif="kolay" />
        <SeviyeOyun key={b.kimlik} ilk={b} yanKart={<GunlukKart />} />
      </section>

      {/* 2. Bento: günlük, arkadaş, kazık, sıralama, öğren, yazdır */}
      <section className="kap-genis bento-kap" aria-label={ç('Diğer oyunlar')}>
        <div className="bento">
          <Link href="/gunluk-sudoku-oyna" className="bk bk-gunluk gorun">
            <div className="bk-yazi">
              <span className="bk-ust"><Ç>Günün sudokusu</Ç></span>
              <b className="bk-dev sayi">#{gun.no}</b>
              <span className="bk-m"><Ç>{SEVIYE[gun.seviye].ad}</Ç> <Ç>· herkes aynı bulmaca</Ç></span>
              <span className="bk-k">{yenisi[0]}<GeriSayim />{yenisi[1]}</span>
              <span className="dugme dugme-kucuk bk-dugme"><Ç>Hemen çöz</Ç></span>
            </div>
            <div className="bk-gunluk-izgara" aria-hidden="true"><MiniIzgara bulmaca={gun.bulmaca} yaziBoyu="11px" /></div>
          </Link>
          <Link href="/arkadasinla-sudoku-oyna" className="bk bk-mavi bk-arkadas gorun">
            <span className="bk-ust"><Ç>2–8 kişi</Ç></span>
            <b className="bk-bas"><Ç>Arkadaşınla oyna</Ç></b>
            <span className="bk-oda" aria-hidden="true"><i /><i /><i /><i /><em>+</em></span>
            <span className="bk-m"><Ç>Oda kur, linki paylaş. Aynı bulmacayı ilk bitiren kazanır.</Ç></span>
            <span className="bk-beyaz-dugme"><Ç>Oda kur</Ç></span>
          </Link>
          <Link href="/kazik-sudoku-oyna" className="bk bk-lacivert bk-kazik gorun">
            <span className="bk-ust"><Ç>Yeni oyun türü</Ç></span>
            <b className="bk-bas"><Ç>Kazık sudoku</Ç></b>
            <span className="bk-m"><Ç>Kafes toplamlarıyla çözülen killer sudoku.</Ç></span>
            <span className="bk-kareler" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
            <span className="bk-bag"><Ç>Dene ›</Ç></span>
          </Link>
          <div className="bk bk-siralama gorun" aria-labelledby="sira">
            <span className="bk-ust bk-turuncu"><Ç>Sıralama</Ç></span>
            <h2 id="sira" className="bk-bas"><Ç>Bugünün en iyileri</Ç></h2>
            <p className="bk-m"><Ç>Günün sudokusunu en yüksek puanla çözenler. Puan seviyeye, süreye, hata ve ipucu sayısına göre hesaplanır.</Ç></p>
            <div className="bk-tablo"><SiralamaTablosu tur="gun" limit={5} /></div>
            <div className="dugmeler bk-dugmeler">
              <Link href="/gunluk-sudoku-oyna" className="dugme dugme-kucuk"><Ç>Sen de çöz</Ç></Link>
              <Link href="/sudoku-siralamasi" className="bag"><Ç>Tüm sıralama</Ç></Link>
            </div>
          </div>
          <Link href="/sudoku-taktikleri/sudoku-cozme-yontemleri" className="bk bk-ogren gorun">
            <span className="bk-ust bk-yesil"><Ç>Öğren</Ç></span>
            <b className="bk-bas"><Ç>Çözme yöntemleri</Ç></b>
            <span className="bk-ornek">
              <span className="bk-ornek-izgara" aria-hidden="true"><MiniIzgara bulmaca="528417309" cozum="528417369" hedef={[7]} yaziBoyu="15px" /></span>
              <span><b><Ç>Tek aday</Ç></b><span className="bk-m"><Ç>Kutuda eksik tek rakam kalınca yeri bellidir.</Ç></span></span>
            </span>
            <span className="bk-bag"><Ç>Tüm yöntemler ›</Ç></span>
          </Link>
          <Link href="/yazdirilabilir-sudoku" className="bk bk-yazdir gorun">
            <span className="bk-ust"><Ç>Yazdır</Ç></span>
            <b className="bk-bas"><Ç>Sudoku PDF</Ç></b>
            <span className="bk-m"><Ç>Cevap anahtarlı, A4. Çocuklar için 4×4 ve 6×6.</Ç></span>
            <span className="bk-kagitlar" aria-hidden="true">
              <span className="kagit"><MiniIzgara bulmaca="1000002000300004" yaziBoyu="9px" /></span>
              <span className="kagit"><MiniIzgara bulmaca="0300100002000041" yaziBoyu="9px" /></span>
            </span>
            <span className="dugme dugme-kucuk bk-dugme"><Ç>PDF hazırla</Ç></span>
          </Link>
        </div>
      </section>

      <ReklamBolumu />

      {/* 3. Nasıl oynanır */}
      <section className="kap-genis bento-kap" aria-labelledby="nasil">
        <div className="bk bk-genis gorun">
          <div className="bk-genis-sol">
            <span className="bk-ust">{c ? c.ana.nasilUst : ç('Yeni başlayanlar')}</span>
            <h2 id="nasil" className="h2">{c ? c.ana.nasilBaslik : ç('Sudoku nasıl oynanır?')}</h2>
            <p className="orta-metin">{c ? c.ana.nasilMetin : <><Ç>Tek bir kural var: 9×9 ızgarada her satır, her sütun ve her 3×3 kutu 1’den 9’a kadar rakamları birer kez içerir. Matematik gerekmez, tahmin gerekmez; yalnızca mantık.</Ç></>}</p>
            <p className="bk-baglar"><Link href="/sudoku-kurallari" className="bag">{c ? c.ana.kurallarBag : ç('Sudoku kuralları')}</Link><Link href="/sudoku-taktikleri/sudoku-nasil-oynanir" className="bag">{c ? c.ana.ornekBag : ç('Adım adım örnek çözüm')}</Link></p>
          </div>
          <div className="kural-karolar">
            {kurallar.map((k) => (
              <figure key={k.b} className="kart">
                <TaktikSekil sekil={{ rakamlar: tam, bolge: k.sekil, aciklama: '' }} />
                <figcaption><b><Ç>{k.b}</Ç></b><span><Ç>{k.m}</Ç></span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ReklamBolumu />

      {/* 6. Sudoku nedir + yazılar */}
      <section className="bolum bolum-gri" aria-labelledby="nedir">
        <div className="kap nedir-duzen">
          <div className="makale gorun">
            <h2 id="nedir" className="h2" style={{ marginTop: 0, color: 'var(--metin)' }}>{c ? c.ana.nedirBaslik : ç('Sudoku nedir?')}</h2>
            {c ? c.ana.nedir.map((x, i) => <p key={i} style={i === 0 ? { marginTop: 16 } : undefined}><Metin m={x} dil={dil} /></p>) : <>
            <p style={{ marginTop: 16 }}><Ç>Sudoku, 9×9’luk bir ızgaraya rakamları kurallara uyarak yerleştirdiğin bir mantık bulmacasıdır. Adı Japoncadır ve kabaca “rakamlar tek olmalı” anlamına gelir. Türkiye’de “su doku” diye de aranır; doğru yazımı bitişik “sudoku”dur.</Ç></p>
            <p><Ç>MaviSudoku’daki her bulmaca kendi sudoku motorumuzla üretilir, tek çözümlüdür ve tahmin gerektirmez. Online sudoku oynarken not alabilir, açıklamalı ipucuyla hangi yöntemin işe yaradığını görebilir, istersen bulmacaları</Ç> <Link href="/yazdirilabilir-sudoku"><Ç>PDF olarak yazdırabilirsin</Ç></Link><Ç>. Çocuklar için</Ç> <Link href="/4x4-sudoku-oyna">4×4</Link> ve <Link href="/6x6-sudoku-oyna"><Ç>6×6 mini sudoku</Ç></Link> <Ç>da var.</Ç></p>
            </>}
          </div>
          <div className="yazi-listesi">
            {(c ? c.ana.yazilar.map((y): [string, string, string] => [y.b, y.m, hedefYolu(dil, y.hedef)]) : YAZILAR).map(([b, m, href]) => (
              <Link key={href} href={href} className="kart-bag gorun" style={{ background: '#fff' }}><b><Ç>{b}</Ç></b><span><Ç>{m}</Ç></span></Link>
            ))}
            <Link href={c ? '/sudoku-taktikleri' : '/sudoku-blog'} className="bag" style={{ marginTop: 6 }}>{c ? c.ana.tumYazilar : ç('Tüm yazılar')}</Link>
          </div>
        </div>
      </section>

      {/* 7. Araçlar */}
      <section className="bolum" style={{ paddingBottom: 0 }} aria-label={ç('Araçlar')}>
        <div className="kap izgara-3">
          <Link href="/sudoku-cozucu" className="kart-bag" style={{ padding: 28 }}><b style={{ fontSize: 21 }}><Ç>Sudoku çözücü</Ç></b><span><Ç>Takıldığın bulmacayı gir, çözümü adım adım gör.</Ç></span></Link>
          <Link href="/yazdirilabilir-sudoku" className="kart-bag" style={{ padding: 28 }}><b style={{ fontSize: 21 }}><Ç>Sudoku PDF</Ç></b><span><Ç>Cevap anahtarlı, kolaydan ustaya yazdırılabilir sudoku.</Ç></span></Link>
          <Link href="/sudoku-ornekleri" className="kart-bag" style={{ padding: 28 }}><b style={{ fontSize: 21 }}><Ç>Sudoku örnekleri</Ç></b><span><Ç>Her seviyeden çözümlü bir örnek.</Ç></span></Link>
        </div>
      </section>

      <Sss sorular={sss} />

      <section className="kap ortali" style={{ paddingBottom: 88 }}>
        <Logo boyut={48} className="ortali-logo" />
        <h2 className="h2" style={{ marginTop: 18 }}>{c ? c.ana.sonBaslik : ç('Bir bulmaca daha?')}</h2>
        <div className="dugmeler" style={{ marginTop: 22 }}>
          <Link href="/gunluk-sudoku-oyna" className="dugme">{c ? c.ana.sonDugme : ç('Günün sudokusu')}</Link>
          <Link href="/orta-sudoku-oyna" className="bag">{c ? c.ana.sonBag : ç('Orta seviye sudoku oyna')}</Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(anaSayfaVerisi(sss)) }} />
    </main>
  );
}
