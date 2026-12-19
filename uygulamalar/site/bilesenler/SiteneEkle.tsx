import { SayfaBasi } from './Bolumler.tsx';
import { KodKopyala } from './KodKopyala.tsx';
import type { Dil } from '../lib/dil/ayar.ts';
import { ekleMetni, kutuKodu, kutuYolu } from '../lib/dil/ekle.ts';
import { yol } from '../lib/dil/yollar.ts';
import { ldMetni, siteKokAdresi } from '../lib/icerik/seo.ts';

/** "Sitene ekle" sayfası (bütün dillerde aynı düzen): önizleme, kopyalanacak kod, adımlar, sorular */
export function SiteneEkle({ dil }: { dil: Dil }) {
  const m = ekleMetni(dil);
  const site = siteKokAdresi();
  const kod = kutuKodu(dil, site, yol(dil, { tur: 'gunluk' }));
  const sssVerisi = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: m.sss.map((x) => ({ '@type': 'Question', name: x.s, acceptedAnswer: { '@type': 'Answer', text: x.c } })),
  };
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi dil={dil} yol={[['MaviSudoku', yol(dil, { tur: 'ana' })], [m.kisaAd, yol(dil, { tur: 'ekle' })]]} baslik={m.h1} aciklama={m.ozet} />

      <div className="ekle-duzen">
        <section className="ekle-onizleme" aria-labelledby="ekle-onizleme">
          <h2 id="ekle-onizleme" className="ekle-etiket">{m.onizleme}</h2>
          <div className="ekle-cerceve">
            <iframe src={kutuYolu(dil)} title={m.iframeBaslik} width="100%" height="600" loading="lazy" />
          </div>
          <p className="kucuk" style={{ marginTop: 12, textAlign: 'center' }}>{m.onizlemeNot}</p>
        </section>

        <div className="ekle-sag">
          <section aria-labelledby="ekle-kod-bas">
            <h2 id="ekle-kod-bas" className="h3">{m.kodBaslik}</h2>
            <p className="ekle-metin">{m.kodMetin}</p>
            <KodKopyala kod={kod} kopyala={m.kopyala} kopyalandi={m.kopyalandi} etiket={m.kodBaslik} />
          </section>

          <section aria-labelledby="ekle-adim" className="ekle-adimlar">
            <h2 id="ekle-adim" className="h3">{m.adimlarBaslik}</h2>
            <ol>
              {m.adimlar.map((a, i) => <li key={i}><span className="ekle-no" aria-hidden="true">{i + 1}</span><span>{a}</span></li>)}
            </ol>
          </section>
        </div>
      </div>

      <section className="ekle-sss" aria-labelledby="ekle-sss">
        <h2 id="ekle-sss" className="h2">{m.sssBaslik}</h2>
        <div className="sss" style={{ marginTop: 24 }}>
          {m.sss.map((x) => <details key={x.s}><summary>{x.s}<span className="sss-isaret" aria-hidden="true" /></summary><p>{x.c}</p></details>)}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(sssVerisi) }} />
    </main>
  );
}
