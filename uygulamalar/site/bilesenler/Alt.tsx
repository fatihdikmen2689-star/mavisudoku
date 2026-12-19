import Link from 'next/link';
import { Bag, Ç } from './Dil.tsx';
import { dilAl, cevirmen } from '../sunucu/dil.ts';
import { CerezTercihi } from './CerezBandi.tsx';
import { HataBildirDugme } from './HataBildir.tsx';
import { INSTAGRAM, INSTAGRAM_ADRESI } from '../lib/icerik/seo.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol, yolu, trSayfaBul } from '../lib/dil/yollar.ts';
import { ACIK_DILLER, DIL, SECICI_SIRASI, type Dil } from '../lib/dil/ayar.ts';

const SUTUNLAR: [string, [string, string][]][] = [
  ['Oyna', [['Günün sudokusu', '/gunluk-sudoku-oyna'], ['Kolay sudoku', '/kolay-sudoku-oyna'], ['Zor sudoku', '/zor-sudoku-oyna'], ['Kazık sudoku', '/kazik-sudoku-oyna'], ['Arkadaşınla oyna', '/arkadasinla-sudoku-oyna']]],
  ['Öğren', [['Sudoku nasıl oynanır', '/sudoku-taktikleri/sudoku-nasil-oynanir'], ['Sudoku kuralları', '/sudoku-kurallari'], ['Çözme yöntemleri', '/sudoku-taktikleri'], ['Sudoku örnekleri', '/sudoku-ornekleri'], ['Sudoku çözücü', '/sudoku-cozucu']]],
  ['Yazdır', [['Sudoku PDF', '/yazdirilabilir-sudoku'], ['Kolay sudoku PDF', '/yazdirilabilir/kolay-sudoku-pdf'], ['Sudoku kitabı', '/sudoku-kitabi'], ['Okul öncesi sudoku', '/okul-oncesi-sudoku'], ['1. sınıf sudoku', '/1-sinif-sudoku'], ['2. sınıf sudoku', '/2-sinif-sudoku'], ['3. sınıf sudoku', '/3-sinif-sudoku']]],
  ['MaviSudoku', [['Blog', '/sudoku-blog'], ['Puanlama', '/puanlama'], ['Hakkımızda', '/hakkimizda'], ['İletişim', '/iletisim'], ['Mini sudoku 4×4', '/4x4-sudoku-oyna'], ['Mini sudoku 6×6', '/6x6-sudoku-oyna']]],
];

/** Dil bağlantıları: her dilin ana sayfası (alt bilgide, bütün dillerde) */
function DilBaglantilari({ dil }: { dil: Dil }) {
  const diller: Dil[] = SECICI_SIRASI.filter((d) => d === 'tr' || (ACIK_DILLER as Dil[]).includes(d));
  return (
    <nav aria-label={arayuz(dil).alt.diller} className="alt-diller" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px', marginTop: 28 }}>
      {diller.map((d) => <a key={d} href={yol(d, { tur: 'ana' })} hrefLang={DIL[d].hreflang} lang={DIL[d].hreflang} aria-current={d === dil ? 'true' : undefined}>{DIL[d].ad}</a>)}
    </nav>
  );
}

/** Yabancı dilde: o dilde bulunmayan (çevrilmemiş) sayfaların bağlantıları gösterilmez */
const dildeVar = (dil: Dil, href: string) => { if (dil === 'tr') return true; const s = trSayfaBul(href); return !!s && !!yolu(dil, s); };

export async function Alt() {
  const dil = await dilAl();
  const ç = await cevirmen();
  const sutunlar = SUTUNLAR.map(([bas, baglar]): [string, [string, string][]] => [bas, [...baglar, ...(dil !== 'tr' && bas === 'Yazdır' ? [['Çocuklar için sudoku', '/sudoku-taktikleri/cocuklar-icin-sudoku'] as [string, string]] : [])].filter(([, h]) => dildeVar(dil, h))]);
  return (
    <footer className="alt">
      <div className="kap">
        <p className="alt-not"><Ç>
          {'Sudoku (kimi zaman “su doku” diye de yazılır) 9×9 ızgarada her satır, sütun ve kutuya 1’den 9’a kadar rakamları birer kez yerleştirdiğin bir mantık bulmacasıdır. MaviSudoku’da su doku oyna: her bulmacanın tek bir çözümü vardır, hepsi ücretsizdir ve üyelik gerekmez.'}
        </Ç></p>
        <div className="alt-sutunlar">
          {sutunlar.map(([bas, baglar]) => (
            <nav key={bas} aria-label={ç(bas)}>
              <b><Ç>{bas}</Ç></b>
              {baglar.map(([ad, href]) => <Bag key={href} href={href}><Ç>{ad}</Ç></Bag>)}
            </nav>
          ))}
        </div>
        {ACIK_DILLER.length > 0 && <DilBaglantilari dil={dil} />}
        <div className="alt-son">
          <span className="alt-sol">
            <span>© {new Date().getFullYear()} MaviSudoku. <Ç>Tüm hakları saklıdır.</Ç></span>
            {INSTAGRAM_ADRESI && (
              <a href={INSTAGRAM_ADRESI} target="_blank" rel="noopener" className="alt-instagram" aria-label={ç('MaviSudoku Instagram hesabı (@{0})', INSTAGRAM)}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                <span>@{INSTAGRAM}</span>
              </a>
            )}
          </span>
          <nav aria-label={ç('Yasal')}>
            <Bag href="/gizlilik"><Ç>Gizlilik</Ç></Bag>
            <Bag href="/cerezler"><Ç>Çerezler</Ç></Bag>
            <Bag href="/kullanim-kosullari"><Ç>Kullanım koşulları</Ç></Bag>
            <CerezTercihi dil={dil} />
            <HataBildirDugme cesit="alt" />
          </nav>
        </div>
      </div>
    </footer>
  );
}
