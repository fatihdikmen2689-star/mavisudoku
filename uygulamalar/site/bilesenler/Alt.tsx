import Link from 'next/link';
import { CerezTercihi } from './CerezBandi.tsx';
import { HataBildirDugme } from './HataBildir.tsx';
import { INSTAGRAM, INSTAGRAM_ADRESI } from '../lib/icerik/seo.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol } from '../lib/dil/yollar.ts';
import { ACIK_DILLER, DIL, type Dil } from '../lib/dil/ayar.ts';
import { ekleMetni } from '../lib/dil/ekle.ts';

const SUTUNLAR: [string, [string, string][]][] = [
  ['Oyna', [['Günün sudokusu', '/gunluk-sudoku-oyna'], ['Kolay sudoku', '/kolay-sudoku-oyna'], ['Zor sudoku', '/zor-sudoku-oyna'], ['Kazık sudoku', '/kazik-sudoku-oyna'], ['Arkadaşınla oyna', '/arkadasinla-sudoku-oyna']]],
  ['Öğren', [['Sudoku nasıl oynanır', '/sudoku-taktikleri/sudoku-nasil-oynanir'], ['Sudoku kuralları', '/sudoku-kurallari'], ['Çözme yöntemleri', '/sudoku-taktikleri'], ['Sudoku örnekleri', '/sudoku-ornekleri'], ['Sudoku çözücü', '/sudoku-cozucu']]],
  ['Yazdır', [['Sudoku PDF', '/yazdirilabilir-sudoku'], ['Kolay sudoku PDF', '/yazdirilabilir/kolay-sudoku-pdf'], ['Sudoku kitabı', '/sudoku-kitabi'], ['Okul öncesi sudoku', '/okul-oncesi-sudoku'], ['1. sınıf sudoku', '/1-sinif-sudoku'], ['2. sınıf sudoku', '/2-sinif-sudoku'], ['3. sınıf sudoku', '/3-sinif-sudoku']]],
  ['MaviSudoku', [['Blog', '/sudoku-blog'], ['Puanlama', '/puanlama'], ['Hakkımızda', '/hakkimizda'], ['İletişim', '/iletisim'], ['Mini sudoku 4×4', '/4x4-sudoku-oyna'], ['Mini sudoku 6×6', '/6x6-sudoku-oyna'], ['Sitene sudoku ekle', '/sitene-sudoku-ekle']]],
];

/** Dil bağlantıları: her dilin ana sayfası (alt bilgide, bütün dillerde) */
function DilBaglantilari({ dil }: { dil: Dil }) {
  const diller: Dil[] = ['tr', ...ACIK_DILLER];
  return (
    <nav aria-label={arayuz(dil).alt.diller} className="alt-diller" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px', marginTop: 28 }}>
      {diller.map((d) => <Link key={d} href={yol(d, { tur: 'ana' })} hrefLang={DIL[d].hreflang} lang={DIL[d].hreflang} aria-current={d === dil ? 'true' : undefined}>{DIL[d].ad}</Link>)}
    </nav>
  );
}

function DilAlt({ dil }: { dil: Dil }) {
  const t = arayuz(dil), a = t.alt;
  const sv = (s: 'kolay' | 'orta' | 'zor' | 'uzman' | 'ekstrem' | 'mini4' | 'mini6'): [string, string] => [s.startsWith('mini') ? `Sudoku ${t.seviye[s].ad.replace('Mini ', '')}` : a.seviyeSudoku(t.seviye[s].ad), yol(dil, { tur: 'seviye', seviye: s })];
  const sutunlar: [string, [string, string][]][] = [
    [a.oyna, [[a.gunluk, yol(dil, { tur: 'gunluk' })], sv('kolay'), sv('orta'), sv('zor'), sv('uzman'), sv('ekstrem')]],
    [a.ogren, [[a.nasil, yol(dil, { tur: 'yazi', id: 'sudoku-nasil-oynanir' })], [a.kurallar, yol(dil, { tur: 'kurallar' })], [a.teknikler, yol(dil, { tur: 'ogren' })], [a.ipuclari, yol(dil, { tur: 'yazi', id: 'sudoku-ipuclari' })]]],
    [a.yazdir, [[a.pdf, yol(dil, { tur: 'yazdir' })], [a.cocuk, yol(dil, { tur: 'cocuk' })], sv('mini4'), sv('mini6'), [ekleMetni(dil).kisaAd, yol(dil, { tur: 'ekle' })]]],
  ];
  return (
    <footer className="alt">
      <div className="kap">
        <p className="alt-not">{a.not}</p>
        <div className="alt-sutunlar">
          {sutunlar.map(([bas, baglar]) => (
            <nav key={bas} aria-label={bas}>
              <b>{bas}</b>
              {baglar.map(([ad, href]) => <Link key={href} href={href}>{ad}</Link>)}
            </nav>
          ))}
        </div>
        <DilBaglantilari dil={dil} />
        <div className="alt-son">
          <span className="alt-sol">
            <span>© {new Date().getFullYear()} MaviSudoku. {t.genel.hakSakli}</span>
            {INSTAGRAM_ADRESI && (
              <a href={INSTAGRAM_ADRESI} target="_blank" rel="noopener" className="alt-instagram" aria-label={t.genel.instagram(INSTAGRAM)}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                <span>@{INSTAGRAM}</span>
              </a>
            )}
          </span>
          <nav aria-label={t.genel.yasal}>
            <Link href={yol(dil, { tur: 'gizlilik' })}>{a.gizlilik}</Link>
            <Link href={yol(dil, { tur: 'cerezler' })}>{a.cerezler}</Link>
            <CerezTercihi dil={dil} />
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function Alt({ dil = 'tr' }: { dil?: Dil }) {
  if (dil !== 'tr') return <DilAlt dil={dil} />;
  return (
    <footer className="alt">
      <div className="kap">
        <p className="alt-not">
          Sudoku (kimi zaman “su doku” diye de yazılır) 9×9 ızgarada her satır, sütun ve kutuya 1’den 9’a kadar rakamları birer kez yerleştirdiğin bir mantık bulmacasıdır. MaviSudoku’da su doku oyna: her bulmacanın tek bir çözümü vardır, hepsi ücretsizdir ve üyelik gerekmez.
        </p>
        <div className="alt-sutunlar">
          {SUTUNLAR.map(([bas, baglar]) => (
            <nav key={bas} aria-label={bas}>
              <b>{bas}</b>
              {baglar.map(([ad, href]) => <Link key={href} href={href}>{ad}</Link>)}
            </nav>
          ))}
        </div>
        {ACIK_DILLER.length > 0 && <DilBaglantilari dil="tr" />}
        <div className="alt-son">
          <span className="alt-sol">
            <span>© {new Date().getFullYear()} MaviSudoku. Tüm hakları saklıdır.</span>
            {INSTAGRAM_ADRESI && (
              <a href={INSTAGRAM_ADRESI} target="_blank" rel="noopener" className="alt-instagram" aria-label={`MaviSudoku Instagram hesabı (@${INSTAGRAM})`}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                <span>@{INSTAGRAM}</span>
              </a>
            )}
          </span>
          <nav aria-label="Yasal">
            <Link href="/gizlilik">Gizlilik</Link>
            <Link href="/cerezler">Çerezler</Link>
            <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
            <CerezTercihi />
            <HataBildirDugme cesit="alt" />
          </nav>
        </div>
      </div>
    </footer>
  );
}
