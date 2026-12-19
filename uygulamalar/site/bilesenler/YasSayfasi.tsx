import Link from 'next/link';
import type { Metadata } from 'next';
import { SayfaBasi, Sss } from './Bolumler.tsx';
import { YasOyun } from './YasOyun.tsx';
import { seviyeninGunlukBulmacasi } from '../sunucu/bulmaca.ts';
import { gununTohumu } from '../sunucu/yazdir.ts';
import { gunAnahtari } from '../lib/tarih.ts';
import { DIL, type Dil } from '../lib/dil/ayar.ts';
import { acikYazilar } from '../lib/dil/icerik.ts';
import { dilAlternatifleri, yol } from '../lib/dil/yollar.ts';
import { ldMetni } from '../lib/icerik/seo.ts';
import { YASLAR, YAS_SECENEK, yasMetni, yasOrtak, type YasId } from '../lib/icerik/yas-sayfalari.ts';

/** Türkçe yaş sayfalarının meta verisi (yabancı diller [dil] sayfasında) */
export function yasMetaVerisi(yas: YasId): Metadata {
  const m = yasMetni('tr', yas);
  const adres = yol('tr', { tur: 'yas', yas });
  return {
    title: m.baslik, description: m.aciklama,
    alternates: { canonical: adres, languages: dilAlternatifleri({ tur: 'yas', yas }, acikYazilar()) },
    openGraph: { title: m.baslik, description: m.aciklama, type: 'article', url: adres },
  };
}

/** /4-5-yas-sudoku, /en/sudoku-for-6-7-year-olds … · çocuk sayfası: reklam yok */
export function YasSayfasi({ dil, yas }: { dil: Dil; yas: YasId }) {
  const m = yasMetni(dil, yas);
  const o = yasOrtak(dil);
  const gun = gunAnahtari(new Date(), DIL[dil].tz);
  const secenekler = YAS_SECENEK[yas].map((x) => ({ ad: o.boyut[x.boyut], boyut: x.boyut, ilk: seviyeninGunlukBulmacasi(x.seviye, gun) }));
  const adres = yol(dil, { tur: 'yas', yas });
  const sss = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: m.sss.map((x) => ({ '@type': 'Question', name: x.s, acceptedAnswer: { '@type': 'Answer', text: x.c } })) };
  return (
    <main>
      <div className="kap-genis oyun-sayfa" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <SayfaBasi dil={dil} yol={[['MaviSudoku', yol(dil, { tur: 'ana' })], [o.cocuk, yol(dil, { tur: 'cocuk' })], [o.kisa[yas], adres]]} baslik={m.h1} aciklama={m.giris} />
      </div>
      <YasOyun baslik={o.oyna} baslikMetni={o.oynaMetin} secenekler={secenekler} dil={dil} tohum={gununTohumu()} pdfBaslik={o.pdfBaslik} pdfMetin={o.pdfMetin} />
      <section className="kap-dar makale" style={{ paddingTop: 56 }}>
        <h2 style={{ marginTop: 0 }}>{o.nasil}</h2>
        <ol>{m.adimlar.map((a) => <li key={a}>{a}</li>)}</ol>
        <h2>{o.diger}</h2>
        <ul>
          {YASLAR.filter((x) => x !== yas).map((x) => <li key={x}><Link href={yol(dil, { tur: 'yas', yas: x })}>{o.kisa[x]}</Link></li>)}
          <li><Link href={yol(dil, { tur: 'cocuk' })}>{o.rehber}</Link></li>
        </ul>
      </section>
      <Sss sorular={m.sss} dil={dil} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(sss) }} />
    </main>
  );
}
