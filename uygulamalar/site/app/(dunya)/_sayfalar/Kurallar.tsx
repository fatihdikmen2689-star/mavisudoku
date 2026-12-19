import Link from 'next/link';
import { TAM_IZGARA, satirHucreleri, sutunHucreleri, kutuHucreleri } from '../../../lib/icerik/sekiller.ts';
import { TaktikSekil } from '../../../bilesenler/TaktikSekil.tsx';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { BolumGoster } from '../../../bilesenler/DilMetin.tsx';
import { y, type SayfaProps } from './ortak.ts';

const tam = Object.fromEntries(TAM_IZGARA.map((v, i) => [i, v]));
const BOLGE = [satirHucreleri(1), sutunHucreleri(6), kutuHucreleri(4)];

export function Kurallar({ dil, c }: SayfaProps) {
  const k = c.kurallar;
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi dil={dil} yol={[['MaviSudoku', y(dil, { tur: 'ana' })], [c.ogren.kisaAd, y(dil, { tur: 'ogren' })], [k.h1, y(dil, { tur: 'kurallar' })]]} baslik={k.h1} aciklama={k.ozet} />
      <article className="makale">
        {k.bolumler.map((b, i) => (
          <div key={i} className={i === 0 ? "ilk-bolum" : undefined}>
            <BolumGoster b={b} dil={dil} ek={i === 0 ? (
              <div className="izgara-3" style={{ gap: 16 }}>
                {k.sekiller.map((a, j) => <TaktikSekil key={a} sekil={{ rakamlar: tam, bolge: BOLGE[j], aciklama: a }} />)}
              </div>
            ) : undefined} />
            {i === 2 && <Reklam yer="icerik" bicim="yatay" dis={{ margin: '36px 0' }} dil={dil} />}
          </div>
        ))}
      </article>
      <div style={{ marginTop: 40 }}><Link href={y(dil, { tur: 'seviye', seviye: 'kolay' })} className="dugme">{k.dugme}</Link></div>
    </main>
  );
}
