import { gununTohumu, seviyeBulmacalari } from '../../../sunucu/yazdir.ts';
import { arayuz } from '../../../lib/dil/arayuz.ts';

/** Türkçe sayfadaki gibi: bugünün beş seviye PDF'i, her biri doğrudan indirilir */
const PDF_SEVIYELERI = ['kolay', 'orta', 'zor', 'uzman', 'usta'] as const;
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { PdfFormu } from '../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { BolumGoster } from '../../../bilesenler/DilMetin.tsx';
import { kubiMetni } from '../../../lib/dil/kubi.ts';
import { y, type SayfaProps } from './ortak.ts';

/** Çocuklara da yönelik sayfa: reklam yok */
export function Yazdir({ dil, c }: SayfaProps) {
  const p = c.yazdir;
  const tohum = gununTohumu();
  const kapak = seviyeBulmacalari('kolay', 4, tohum);
  const a = arayuz(dil);
  const kagit = (sinif: string) => (
    <div className={`yaz-kagit-kap ${sinif}`} aria-hidden="true">
      <div className="yaz-kagit yaz-kagit-arka" />
      <div className="yaz-kagit">
        <div className="yaz-kagit-bas"><span>MaviSudoku</span><span>{p.kagit}</span></div>
        <div className="yaz-kagit-izgara">
          {kapak.map((b, i) => <div key={i}><MiniIzgara bulmaca={b.bulmaca} yaziBoyu="7px" /><small>#{i + 1}</small></div>)}
        </div>
      </div>
    </div>
  );
  return (
    <main>
      <div className="kap yaz-bas">
        <SayfaBasi dil={dil} yol={[['MaviSudoku', y(dil, { tur: 'ana' })], [p.baslik.split(':')[0], y(dil, { tur: 'yazdir' })]]} baslik={p.h1} aciklama={p.ozet} />
        {kagit('yaz-kagit-pc')}
      </div>
      <section className="kap yaz-ust">
        <div className="yaz-formlar">
          <div className="kart yaz-kart yaz-form yaz-kubi-kart">
            <div className="yaz-kubi" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/maskot/kubi-wave.webp" alt="" width={84} height={112} />
              <span>{kubiMetni(dil).benimleOyna}</span>
            </div>
            <p className="bk-ust yaz-yesil">{p.cocukUst}</p>
            <h2 className="h3">{p.cocukBaslik}</h2>
            <p className="kucuk yaz-acik">{p.cocukMetin}</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk' }} dil={dil} />
          </div>
          {kagit('yaz-kagit-tel')}
          <div className="kart yaz-kart yaz-form">
            <p className="bk-ust">{p.seviyeUst}</p>
            <h2 className="h3">{p.seviyeBaslik}</h2>
            <p className="kucuk yaz-acik">{p.seviyeMetin}</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'seviye' }} dil={dil} />
          </div>
        </div>
      </section>
      <section className="kap yaz-bugun">
        <div className="yaz-bugun-bas">
          <h2 className="h3">{p.bugun}</h2>
          <span className="kucuk">{p.yenilenir}</span>
        </div>
        <ul className="yaz-seviyeler">
          {PDF_SEVIYELERI.map((sv) => (
            <li key={sv}>
              <a href={`/api/yazdir?${new URLSearchParams({ seviye: sv, adet: '8', tohum: String(tohum), dil })}`} className="yaz-seviye" rel="nofollow">
                <span className="yaz-mini-kagit" aria-hidden="true">
                  {seviyeBulmacalari(sv, 4, tohum).map((b, i) => <MiniIzgara key={i} bulmaca={b.bulmaca} yaziBoyu="4px" />)}
                </span>
                <span className="yaz-seviye-metin">
                  <b>{a.seviye[sv].ad}</b>
                  <span className="kucuk">{a.pdf.bugunSet}</span>
                </span>
                <span className="yaz-indir">{a.pdf.kisaIndir}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="kap yaz-alt">
        {p.bolumler.map((b, i) => (
          <div key={i} className="kart yaz-kart makale ilk-bolum"><BolumGoster b={b} dil={dil} /></div>
        ))}
      </section>
    </main>
  );
}
