/** Birden çok sayfada kullanılan bölümler */
import Link from 'next/link';
import { SEVIYE, SEVIYE_SIRASI } from '../lib/seviye.ts';
import { ldMetni, yolVerisi } from '../lib/icerik/seo.ts';

export function SeviyeListesi() {
  return (
    <ol className="sv-liste">
      {SEVIYE_SIRASI.map((s, k) => (
        <li key={s}>
          <Link href={`/oyna/${s}`} className="sv">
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

export function Sss({ sorular, baslik = 'Sık sorulanlar' }: { sorular: { s: string; c: string }[]; baslik?: string }) {
  return (
    <section className="bolum" aria-labelledby="sss">
      <div className="kap-dar">
        <h2 id="sss" className="h2" style={{ marginBottom: 24 }}>{baslik}</h2>
        <div className="sss">
          {sorular.map((x) => (
            <details key={x.s}><summary>{x.s}</summary><p>{x.c}</p></details>
          ))}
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
