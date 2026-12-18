import { Oyun } from '../../../bilesenler/Oyun.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { GeriSayim, KisiselDegerler, HaftaTakvimi } from '../../../bilesenler/Canli.tsx';
import { SiralamaTablosu } from '../../../bilesenler/Siralama.tsx';
import { Metin } from '../../../bilesenler/DilMetin.tsx';
import { gununBulmacasi } from '../../../sunucu/bulmaca.ts';
import { DIL } from '../../../lib/dil/ayar.ts';
import { arayuz } from '../../../lib/dil/arayuz.ts';
import { haftaninSeviyeleri, uzunTarih } from '../../../lib/tarih.ts';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';
import { dilGunu, y, type SayfaProps } from './ortak.ts';

export function Gunluk({ dil, c }: SayfaProps) {
  const g = c.gunluk;
  const anahtar = dilGunu(dil);
  const b = gununBulmacasi(anahtar);
  const sv = arayuz(dil).seviye;
  const hafta = haftaninSeviyeleri();
  return (
    <main className="kap-genis oyun-sayfa" style={{ paddingTop: 40 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap', marginBottom: 28 }}>
        <div>
          <p className="ust-baslik" style={{ fontSize: 15, marginBottom: 0 }}>{uzunTarih(anahtar, DIL[dil].yerel)} · {sv[b.seviye].ad} · #{b.no}</p>
          <h1 className="h1" style={{ marginTop: 6 }}>{g.h1}</h1>
        </div>
        <p className="kucuk" style={{ fontSize: 15 }}>{g.yeniBulmacaya} <GeriSayim dil={dil} /></p>
      </header>
      <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={`#${b.no}`} seviye={b.seviye} bulmaca={b.bulmaca} cozum={b.cozum} gunluk dil={dil} />

      <section className="kart" style={{ marginTop: 56, maxWidth: 866, padding: 24 }} aria-labelledby="gun-sira">
        <div style={{ padding: '0 10px 8px' }}>
          <h2 id="gun-sira" style={{ fontSize: 21, fontWeight: 700 }}>{g.siraBaslik}</h2>
        </div>
        <SiralamaTablosu tur="gun" limit={10} dil={dil} gun={anahtar} />
      </section>

      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} dil={dil} />

      <section className="mavi-bant" style={{ margin: '72px 0 0' }}>
        <div style={{ flex: '1 1 380px', maxWidth: 460, minWidth: 0 }}>
          <h2 className="h2">{g.seriBaslik}</h2>
          <p className="orta-metin">{g.seriMetin}</p>
          <KisiselDegerler dil={dil} />
        </div>
        <div aria-hidden="true" style={{ flex: '0 1 300px', minWidth: 220 }}><HaftaTakvimi dil={dil} /></div>
      </section>

      <section className="makale" style={{ marginTop: 88, maxWidth: 760 }}>
        <h2 style={{ marginTop: 0 }}>{g.nedirBaslik}</h2>
        {g.nedir.map((p, i) => <p key={i}><Metin m={p} dil={dil} /></p>)}
        <h2>{g.gunlerBaslik}</h2>
        <p>{g.gunlerMetin}</p>
        <table>
          <thead><tr><th>{g.gunSutun}</th><th>{g.seviyeSutun}</th></tr></thead>
          <tbody>{g.gunler.map((gun, i) => <tr key={gun}><td>{gun}</td><td>{sv[hafta[i]].ad}</td></tr>)}</tbody>
        </table>
        <p><Metin m={g.son} dil={dil} /></p>
      </section>
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 64 }} dil={dil} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', y(dil, { tur: 'ana' })], [g.h1, y(dil, { tur: 'gunluk' })]])) }} />
    </main>
  );
}
