/** Birden çok sayfada kullanılan bölümler */
import Link from 'next/link';
import { SEVIYE, SEVIYE_SIRASI, oynaYolu } from '../lib/seviye.ts';
import { ldMetni, yolVerisi } from '../lib/icerik/seo.ts';

export function SeviyeListesi() {
  return (
    <ol className="sv-liste">
      {SEVIYE_SIRASI.map((s, k) => (
        <li key={s}>
          <Link href={oynaYolu(s)} className="sv">
            <span className="sv-no">0{k + 1}</span>
            <span className="sv-ad"><b>{SEVIYE[s].ad}</b><span>{SEVIYE[s].teknik}</span></span>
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

export function SeviyeKarolari() {
  return (
    <ol className="sv-karolar">
      {SEVIYE_SIRASI.map((s, k) => (
        <li key={s}>
          <Link href={oynaYolu(s)} className={`sv-karo gorun${KARO[k].acik ? '' : ' koyu'}`} style={{ background: KARO[k].zemin }}>
            <span className="sv-karo-ust"><span>0{k + 1}</span><span>{SEVIYE[s].sure}</span></span>
            <b>{SEVIYE[s].ad}</b>
            <span className="sv-karo-alt">{SEVIYE[s].teknik}</span>
            <span className="sv-karo-ok" aria-hidden="true">Oyna ›</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

const soru = (x: { s: string; c: string }) => (
  <details key={x.s}><summary>{x.s}<span className="sss-isaret" aria-hidden="true" /></summary><p>{x.c}</p></details>
);

export function Sss({ sorular, baslik = 'Sık sorulanlar.', alt = 'Aradığını bulamazsan bize yaz.', ilk = 4 }: { sorular: { s: string; c: string }[]; baslik?: string; alt?: string; ilk?: number }) {
  return (
    <section className="bolum" aria-labelledby="sss" style={{ paddingTop: 72, paddingBottom: 72 }}>
      <div className="kap sss-duzen">
        <div className="sss-sol">
          <h2 id="sss" className="h2">{baslik}</h2>
          <p className="orta-metin" style={{ marginTop: 12 }}>{alt}</p>
          <div className="dugmeler" style={{ marginTop: 20, gap: 20 }}>
            <Link href="/sudoku-taktikleri/sudoku-nasil-oynanir" className="bag">Sudoku nasıl oynanır</Link>
            <Link href="/iletisim" className="bag">İletişim</Link>
          </div>
        </div>
        <div className="sss">
          {sorular.slice(0, ilk).map(soru)}
          {sorular.length > ilk && (
            <details className="sss-daha">
              <summary><span className="kapali">Diğer sorular ({sorular.length - ilk})</span><span className="acik">Daha az göster</span></summary>
              {sorular.slice(ilk).map(soru)}
            </details>
          )}
        </div>
      </div>
    </section>
  );
}

/** Sayfa başlığı: içerik yolu, H1 ve açıklama */
export function SayfaBasi({ yol, baslik, aciklama, ust, children }: { yol: [string, string][]; baslik: React.ReactNode; aciklama?: React.ReactNode; ust?: string; children?: React.ReactNode }) {
  return (
    <header className="sayfa-bas">
      <nav aria-label="Konum" className="ekmek">
        {yol.map(([ad, href], k) => (
          <span key={href} style={{ display: 'contents' }}>
            {k > 0 && <span aria-hidden="true">/</span>}
            {k < yol.length - 1 ? <Link href={href}>{ad}</Link> : <span aria-current="page">{ad}</span>}
          </span>
        ))}
      </nav>
      {ust && <p className="ust-baslik">{ust}</p>}
      <h1 className="h1">{baslik}</h1>
      {aciklama && <p className="alt-metin">{aciklama}</p>}
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi(yol)) }} />
    </header>
  );
}
