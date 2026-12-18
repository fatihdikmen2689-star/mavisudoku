import { cocukBulmacalari, gununTohumu, seviyeBulmacalari } from '../../../sunucu/yazdir.ts';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { PdfFormu } from '../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { BolumGoster } from '../../../bilesenler/DilMetin.tsx';
import { y, type SayfaProps } from './ortak.ts';

/** Çocuklara da yönelik sayfa: reklam yok */
export function Yazdir({ dil, c }: SayfaProps) {
  const p = c.yazdir;
  const tohum = gununTohumu();
  const o9 = seviyeBulmacalari('kolay', 1, tohum)[0];
  const o4 = cocukBulmacalari(4, 1, tohum)[0];
  const o6 = cocukBulmacalari(6, 1, tohum)[0];
  return (
    <main>
      <div className="kap">
        <SayfaBasi dil={dil} yol={[['MaviSudoku', y(dil, { tur: 'ana' })], [p.baslik.split(':')[0], y(dil, { tur: 'yazdir' })]]} baslik={p.h1} aciklama={p.ozet} />
      </div>
      <section className="kap" style={{ paddingBottom: 24 }}>
        <div className="izgara-2" style={{ gap: 16 }}>
          <div className="kart" style={{ padding: 32 }}>
            <p className="ust-baslik" style={{ fontSize: 15 }}>{p.cocukUst}</p>
            <h2 className="h3">{p.cocukBaslik}</h2>
            <p className="kucuk" style={{ margin: '8px 0 24px', fontSize: 15 }}>{p.cocukMetin}</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'cocuk' }} dil={dil} />
          </div>
          <div className="kart" style={{ padding: 32 }}>
            <p className="ust-baslik" style={{ fontSize: 15 }}>{p.seviyeUst}</p>
            <h2 className="h3">{p.seviyeBaslik}</h2>
            <p className="kucuk" style={{ margin: '8px 0 24px', fontSize: 15 }}>{p.seviyeMetin}</p>
            <PdfFormu gunluk={tohum} secim={{ tur: 'seviye' }} dil={dil} />
          </div>
        </div>
      </section>
      <section className="kap" style={{ padding: '48px 22px 24px' }}>
        <h2 className="h3" style={{ marginBottom: 18 }}>{p.bugun}</h2>
        <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          {o9 && <figure style={{ margin: 0, width: 240 }}><MiniIzgara bulmaca={o9.bulmaca} /><figcaption className="kucuk" style={{ marginTop: 8 }}>{p.kolay}</figcaption></figure>}
          {o6 && <figure style={{ margin: 0, width: 190 }}><MiniIzgara bulmaca={o6.bulmaca} /><figcaption className="kucuk" style={{ marginTop: 8 }}>6×6</figcaption></figure>}
          {o4 && <figure style={{ margin: 0, width: 150 }}><MiniIzgara bulmaca={o4.bulmaca} /><figcaption className="kucuk" style={{ marginTop: 8 }}>4×4</figcaption></figure>}
        </div>
      </section>
      <section className="bolum bolum-gri" style={{ marginTop: 56 }}>
        <div className="kap-dar makale">
          {p.bolumler.map((b, i) => <BolumGoster key={i} b={b} dil={dil} />)}
        </div>
      </section>
    </main>
  );
}
