import { Ç } from './Dil.tsx';
import { dilAl } from '../sunucu/dil.ts';
/** Birden çok sayfada kullanılan bölümler */
import { Bag as Link } from './Dil.tsx';
import { SEVIYE, SEVIYE_SIRASI, oynaYolu } from '../lib/seviye.ts';
import { ldMetni, yolVerisi } from '../lib/icerik/seo.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol as dilYolu } from '../lib/dil/yollar.ts';
import type { Dil } from '../lib/dil/ayar.ts';

export function SeviyeListesi() {
  return (
    <ol className="sv-liste">
      {SEVIYE_SIRASI.map((s, k) => (
        <li key={s}>
          <Link href={oynaYolu(s)} className="sv">
            <span className="sv-no">0{k + 1}</span>
            <span className="sv-ad"><b><Ç>{SEVIYE[s].ad}</Ç></b><span><Ç>{SEVIYE[s].teknik}</Ç></span></span>
            <span className="sv-sure">{SEVIYE[s].sure}</span>
            <span className="sv-ok" aria-hidden="true">›</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Zorluk karoları: açıktan koyuya mavi, logodaki basamaklar gibi */
const KARO: { zemin: string; acik: boolean }[] = [
  { zemin: '#EEF3FC', acik: true }, { zemin: '#DCE8FA', acik: true }, { zemin: '#C3D9F6', acik: true }, { zemin: '#9DC0F0', acik: true },
  { zemin: '#5895E2', acik: false }, { zemin: '#2B7BDC', acik: false }, { zemin: '#0066D6', acik: false }, { zemin: '#0B3F86', acik: false },
];

export async function SeviyeKarolari({ dil: dilVerilen }: { dil?: Dil }) {
  const dil = dilVerilen ?? await dilAl();
  const t = arayuz(dil);
  const SEVIYE = t.seviye;
  return (
    <ol className="sv-karolar">
      {SEVIYE_SIRASI.map((s, k) => (
        <li key={s}>
          <Link href={dilYolu(dil, { tur: 'seviye', seviye: s })} className={`sv-karo gorun${KARO[k].acik ? '' : ' koyu'}`} style={{ background: KARO[k].zemin }}>
            <span className="sv-karo-ust"><span>0{k + 1}</span><span>{SEVIYE[s].sure}</span></span>
            <b><Ç>{SEVIYE[s].ad}</Ç></b>
            <span className="sv-karo-alt"><Ç>{SEVIYE[s].teknik}</Ç></span>
            <span className="sv-karo-ok" aria-hidden="true"><Ç>{t.genel.oyna}</Ç></span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

const soru = (x: { s: string; c: string }) => (
  <details key={x.s}><summary><Ç>{x.s}</Ç><span className="sss-isaret" aria-hidden="true" /></summary><p><Ç>{x.c}</Ç></p></details>
);

export async function Sss({ sorular, baslik, alt, ilk = 4, dil: dilVerilen }: { sorular: { s: string; c: string }[]; baslik?: string; alt?: string; ilk?: number; dil?: Dil }) {
  const dil = dilVerilen ?? await dilAl();
  const m = arayuz(dil).sss;
  return (
    <section className="bolum" aria-labelledby="sss" style={{ paddingTop: 72, paddingBottom: 72 }}>
      <div className="kap sss-duzen">
        <div className="sss-sol">
          <h2 id="sss" className="h2">{baslik ?? m.baslik}</h2>
          <p className="orta-metin" style={{ marginTop: 12 }}>{alt ?? m.alt}</p>
          <div className="dugmeler" style={{ marginTop: 20, gap: 20 }}>
            <Link href={dilYolu(dil, { tur: 'yazi', id: 'sudoku-nasil-oynanir' })} className="bag"><Ç>{m.nasil}</Ç></Link>
            {<Link href="/iletisim" className="bag"><Ç>{m.iletisim}</Ç></Link>}
          </div>
        </div>
        <div className="sss">
          {sorular.slice(0, ilk).map(soru)}
          {sorular.length > ilk && (
            <details className="sss-daha">
              <summary><span className="kapali">{m.diger(sorular.length - ilk)}</span><span className="acik"><Ç>{m.dahaAz}</Ç></span></summary>
              {sorular.slice(ilk).map(soru)}
            </details>
          )}
        </div>
      </div>
    </section>
  );
}

/** Sayfa başlığı: içerik yolu, H1 ve açıklama */
export async function SayfaBasi({ yol, baslik, aciklama, ust, children, dil: dilVerilen }: { yol: [string, string][]; baslik: React.ReactNode; aciklama?: React.ReactNode; ust?: string; children?: React.ReactNode; dil?: Dil }) {
  const dil = dilVerilen ?? await dilAl();
  return (
    <header className="sayfa-bas">
      <nav aria-label={arayuz(dil).genel.konum} className="ekmek">
        {yol.map(([ad, href], k) => (
          <span key={href} style={{ display: 'contents' }}>
            {k > 0 && <span aria-hidden="true">/</span>}
            {k < yol.length - 1 ? <Link href={href}><Ç>{ad}</Ç></Link> : <span aria-current="page"><Ç>{ad}</Ç></span>}
          </span>
        ))}
      </nav>
      {ust && <p className="ust-baslik"><Ç>{ust}</Ç></p>}
      <h1 className="h1"><Ç>{baslik}</Ç></h1>
      {aciklama && <p className="alt-metin"><Ç>{aciklama}</Ç></p>}
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi(yol)) }} />
    </header>
  );
}
