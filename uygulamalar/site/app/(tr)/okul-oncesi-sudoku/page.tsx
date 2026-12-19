import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { PdfFormu } from '../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi, Sss } from '../../../bilesenler/Bolumler.tsx';
import { cocukBulmacalari, gununTohumu } from '../../../sunucu/yazdir.ts';
import { SINIFLAR } from '../../../lib/icerik/siniflar.ts';
import { sinifAdi } from '../../../bilesenler/SinifSayfasi.tsx';
import { yerelMeta } from '../../../sunucu/meta.ts';

export const dynamic = 'force-dynamic';
const META: Metadata = {
  title: 'Okul öncesi sudoku: 4×4 oyna ve yazdır (5–6 yaş)',
  description: 'Okul öncesi çocuklar için 4×4 sudoku: ücretsiz online oyna, cevap anahtarlı PDF etkinlik sayfası yazdır. 5–6 yaşa sudoku nasıl öğretilir, adım adım.',
  alternates: { canonical: '/okul-oncesi-sudoku' },
};
export const generateMetadata = () => yerelMeta(META, '/okul-oncesi-sudoku');

const ADIMLAR = [
  'Rakamlarla başlamadan önce kuralı oyuncakla gösterin: dört farklı renkte küp alın ve “Her sırada her renkten bir tane olacak” deyin.',
  'Sonra 4×4 ızgaraya geçin. Kuralı tek cümleyle söyleyin: “Her satırda, her sütunda ve her kalın kutuda 1, 2, 3 ve 4 birer kez olacak.”',
  'Üç karesi dolu bir satır gösterin ve sorun: “Hangi rakam eksik?” Çocuk bulunca boş kareye kendisi yazsın.',
  'Aynısını sütunda ve 2×2 kutuda deneyin. Her yeni rakam bir sonrakini kolaylaştırır.',
  'Bitince satırları birlikte okuyun: 1, 2, 3, 4 hepsi var mı? Kendi çözümünü kontrol etmek de oyunun parçası.',
];

const IPUCLARI = [
  'Bir oturum 5–10 dakikayı geçmesin; bir ya da iki bulmaca bu yaş için yeterli.',
  'Rakamları henüz tanımayan çocuklarda rakam yerine renk, hayvan çıkartması ya da şekil kullanın; mantık aynıdır.',
  'Hata yapınca düzeltmek yerine soru sorun: “Bu satırda iki tane 3 var mı?”',
  'Sınıfta tahtaya büyük bir 4×4 çizip birlikte çözmek, kuralı herkese aynı anda öğretir.',
  'Bitirilen sayfaları panoya asmak ya da bir dosyada biriktirmek çocuğu çok motive eder.',
];

const SSS = [
  { s: 'Okul öncesi çocuklar sudoku oynayabilir mi?', c: 'Evet. 4×4 sudoku yalnızca 1, 2, 3 ve 4 rakamlarını kullanır ve toplama çıkarma gerektirmez. Rakamları tanıyan 5–6 yaşındaki çoğu çocuk kuralı ilk bulmacada öğrenir.' },
  { s: 'Kaç yaşında sudokuya başlanır?', c: 'Rakamları tanıyan bir çocuk 5 yaş civarında 4×4 sudokuya başlayabilir. Daha küçükler için rakam yerine renk ya da resim kullanmak daha uygundur.' },
  { s: 'Sudoku çocuğa ne kazandırır?', c: 'Sudoku dikkat, sıralama, kurala uyma ve sabır gerektirir. Çocuk her adımda “hangisi eksik?” diye düşünerek mantık yürütmeyi oyun içinde dener.' },
  { s: '4×4 kolay gelirse ne yapmalı?', c: '6×6 sudokuya geçin. 1–6 rakamlarıyla oynanır ve kutular 2×3 boyutundadır. Sınıfa göre öneriler için 1. sınıf sudoku sayfasına da bakabilirsiniz.' },
];

/** Okul öncesi sayfası · çocuk sayfası: reklam yok */
export default async function OkulOncesiSudoku() {
  const ç = await cevirmen();
  const tohum = gununTohumu();
  const ornek = cocukBulmacalari(4, 1, tohum + 7)[0];
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], [ç('Çocuklar için sudoku'), '/sudoku-taktikleri/cocuklar-icin-sudoku'], [ç('Okul öncesi sudoku'), '/okul-oncesi-sudoku']]} baslik={ç('Okul öncesi sudoku')}
          aciklama={ç('5–6 yaş için en iyi başlangıç 4×4 sudoku: yalnızca 1, 2, 3 ve 4 rakamları var, bir bulmaca birkaç dakikada biter. Ekranda oynayın ya da cevap anahtarlı sayfaları yazdırın.')} />
      </div>
      <section className="kap" style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start', paddingBottom: 40 }}>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <h2 className="h3"><Ç>Okul öncesi sudoku oyna</Ç></h2>
          <p className="kucuk" style={{ margin: '6px 0 18px', fontSize: 15 }}><Ç>Ücretsiz, üyelik gerekmez, reklam yok; telefonda, tablette ve akıllı tahtada çalışır.</Ç></p>
          <div className="izgara-2">
            <Link href="/4x4-sudoku-oyna" className="kart-bag"><b><Ç>4×4 sudoku</Ç></b><span><Ç>İlk adım: 1–4 rakamları</Ç></span></Link>
            <Link href="/6x6-sudoku-oyna" className="kart-bag"><b><Ç>6×6 sudoku</Ç></b><span><Ç>4×4 kolaylaşınca</Ç></span></Link>
          </div>
        </div>
        {ornek && (
          <figure style={{ margin: 0, width: 200 }}>
            <MiniIzgara bulmaca={ornek.bulmaca} etiket={ç('Örnek bulmaca')} />
            <figcaption className="kucuk" style={{ marginTop: 8 }}><Ç>Örnek bulmaca ·</Ç> <Link href="/4x4-sudoku-oyna"><Ç>Ekranda çöz</Ç></Link></figcaption>
          </figure>
        )}
      </section>
      <section className="bolum bolum-gri" style={{ padding: '72px 0' }}>
        <div className="kap-dar">
          <h2 className="h3" style={{ marginBottom: 6 }}><Ç>Yazdırılabilir okul öncesi sudoku (PDF)</Ç></h2>
          <p className="kucuk" style={{ marginBottom: 22, fontSize: 15 }}><Ç>4×4 sudoku etkinlik sayfaları, ad ve tarih satırı ve cevap anahtarıyla. Kolaydan zora sıralı, her gün yenilenir.</Ç></p>
          <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk', sabit: 4 }} />
        </div>
      </section>
      <section className="kap-dar makale" style={{ paddingTop: 64 }}>
        <h2 style={{ marginTop: 0 }}><Ç>Okul öncesi çocuğa sudoku nasıl öğretilir?</Ç></h2>
        <ol>{ADIMLAR.map((a) => <li key={a}><Ç>{a}</Ç></li>)}</ol>
        <h2><Ç>Öğretmenler ve veliler için</Ç></h2>
        <ul>{IPUCLARI.map((a) => <li key={a}><Ç>{a}</Ç></li>)}</ul>
        <h2><Ç>Sonraki adımlar</Ç></h2>
        <ul>
          {SINIFLAR.map((x) => <li key={x.no}><Link href={`/${x.slug}`}>{ç(sinifAdi(x.no))}</Link></li>)}
          <li><Link href="/sudoku-taktikleri/cocuklar-icin-sudoku"><Ç>Çocuklar için sudoku rehberi</Ç></Link></li>
          <li><Link href="/sudoku-kitabi"><Ç>Ücretsiz sudoku kitabı (PDF)</Ç></Link></li>
        </ul>
      </section>
      <Sss sorular={SSS.map((x) => ({ s: ç(x.s), c: ç(x.c) }))} />
    </main>
  );
}
