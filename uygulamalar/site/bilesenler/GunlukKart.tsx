import { Ç } from './Dil.tsx';
import { dilAl } from '../sunucu/dil.ts';
import { Bag as Link } from './Dil.tsx';
import { gununBulmacasi } from '../sunucu/bulmaca.ts';
import { SEVIYE } from '../lib/seviye.ts';
import { gunAnahtari } from '../lib/tarih.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { DIL, type Dil } from '../lib/dil/ayar.ts';
import { yol } from '../lib/dil/yollar.ts';
import { MiniIzgara } from './MiniIzgara.tsx';

/** Bilgisayarda rakam tuşlarının üstündeki boşlukta Günün sudokusu kartı. Telefonda gizli (orada başlığın altındaki bağlantı var). Her dilde aynı kart. */
export async function GunlukKart({ dil: dilVerilen }: { dil?: Dil }) {
  const dil = dilVerilen ?? await dilAl();
  const tr = dil === 'tr';
  const gun = tr ? gununBulmacasi() : gununBulmacasi(gunAnahtari(new Date(), DIL[dil].tz));
  const g = arayuz(dil).gunlukBas;
  const seviyeAdi = tr ? SEVIYE[gun.seviye].ad : arayuz(dil).seviye[gun.seviye].ad;
  return (
    <Link href={tr ? '/gunluk-sudoku-oyna' : yol(dil, { tur: 'gunluk' })} className="gunluk-kart">
      <span className="gunluk-kart-yazi">
        <span className="gunluk-kart-ust"><span className="nabiz" /><Ç>{g.kartUst}</Ç></span>
        <b className="gunluk-kart-bas">#{gun.no} · <Ç>{seviyeAdi}</Ç></b>
        <span className="gunluk-kart-m"><Ç>{g.kartSlogan}</Ç></span>
        <span className="gunluk-kart-dugme"><Ç>{g.kartDugme}</Ç></span>
      </span>
      <span className="gunluk-kart-izgara" aria-hidden="true"><MiniIzgara bulmaca={gun.bulmaca} yaziBoyu="6px" /></span>
    </Link>
  );
}
