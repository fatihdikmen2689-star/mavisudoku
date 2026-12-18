import Link from 'next/link';
import type { Metadata } from 'next';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { PdfFormu } from '../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi, Sss } from '../../../bilesenler/Bolumler.tsx';
import { cocukBulmacalari, gununTohumu } from '../../../sunucu/yazdir.ts';
import { SINIFLAR } from '../../../lib/icerik/siniflar.ts';

export const revalidate = 3600;
export const metadata: Metadata = {
  title: 'Okul öncesi sudoku: 4×4 oyna ve yazdır (5–6 yaş)',
  description: 'Okul öncesi çocuklar için 4×4 sudoku: ücretsiz online oyna, cevap anahtarlı PDF etkinlik sayfası yazdır. 5–6 yaşa sudoku nasıl öğretilir, adım adım.',
  alternates: { canonical: '/okul-oncesi-sudoku' },
};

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
export default function OkulOncesiSudoku() {
  const tohum = gununTohumu();
  const ornek = cocukBulmacalari(4, 1, tohum + 7)[0];
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Çocuklar için sudoku', '/sudoku-taktikleri/cocuklar-icin-sudoku'], ['Okul öncesi sudoku', '/okul-oncesi-sudoku']]} baslik="Okul öncesi sudoku"
          aciklama="5–6 yaş için en iyi başlangıç 4×4 sudoku: yalnızca 1, 2, 3 ve 4 rakamları var, bir bulmaca birkaç dakikada biter. Ekranda oynayın ya da cevap anahtarlı sayfaları yazdırın." />
      </div>
      <section className="kap" style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start', paddingBottom: 40 }}>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <h2 className="h3">Okul öncesi sudoku oyna</h2>
          <p className="kucuk" style={{ margin: '6px 0 18px', fontSize: 15 }}>Ücretsiz, üyelik gerekmez, reklam yok; telefonda, tablette ve akıllı tahtada çalışır.</p>
          <div className="izgara-2">
            <Link href="/4x4-sudoku-oyna" className="kart-bag"><b>4×4 sudoku</b><span>İlk adım: 1–4 rakamları</span></Link>
            <Link href="/6x6-sudoku-oyna" className="kart-bag"><b>6×6 sudoku</b><span>4×4 kolaylaşınca</span></Link>
          </div>
        </div>
        {ornek && (
          <figure style={{ margin: 0, width: 200 }}>
            <MiniIzgara bulmaca={ornek.bulmaca} etiket="Örnek bulmaca" />
            <figcaption className="kucuk" style={{ marginTop: 8 }}>Örnek bulmaca · <Link href="/4x4-sudoku-oyna">Ekranda çöz</Link></figcaption>
          </figure>
        )}
      </section>
      <section className="bolum bolum-gri" style={{ padding: '72px 0' }}>
        <div className="kap-dar">
          <h2 className="h3" style={{ marginBottom: 6 }}>Yazdırılabilir okul öncesi sudoku (PDF)</h2>
          <p className="kucuk" style={{ marginBottom: 22, fontSize: 15 }}>4×4 sudoku etkinlik sayfaları, ad ve tarih satırı ve cevap anahtarıyla. Kolaydan zora sıralı, her gün yenilenir.</p>
          <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk', sabit: 4 }} />
        </div>
      </section>
      <section className="kap-dar makale" style={{ paddingTop: 64 }}>
        <h2 style={{ marginTop: 0 }}>Okul öncesi çocuğa sudoku nasıl öğretilir?</h2>
        <ol>{ADIMLAR.map((a) => <li key={a}>{a}</li>)}</ol>
        <h2>Öğretmenler ve veliler için</h2>
        <ul>{IPUCLARI.map((a) => <li key={a}>{a}</li>)}</ul>
        <h2>Sonraki adımlar</h2>
        <ul>
          {SINIFLAR.map((x) => <li key={x.no}><Link href={`/${x.slug}`}>{x.no}. sınıf sudoku</Link></li>)}
          <li><Link href="/sudoku-taktikleri/cocuklar-icin-sudoku">Çocuklar için sudoku rehberi</Link></li>
          <li><Link href="/sudoku-kitabi">Ücretsiz sudoku kitabı (PDF)</Link></li>
        </ul>
      </section>
      <Sss sorular={SSS} />
    </main>
  );
}
