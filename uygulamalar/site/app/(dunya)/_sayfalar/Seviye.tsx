import Link from 'next/link';
import type { SeviyeId } from '@mavisudoku/motor';
import { Oyun } from '../../../bilesenler/Oyun.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { SeviyeSekmesi } from '../../../bilesenler/SeviyeSekmesi.tsx';
import { BolumGoster, Metin, hedefYolu } from '../../../bilesenler/DilMetin.tsx';
import { seviyeninGunlukBulmacasi, numaraliBulmaca } from '../../../sunucu/bulmaca.ts';
import { SEVIYE } from '../../../lib/seviye.ts';
import { arayuz } from '../../../lib/dil/arayuz.ts';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';
import { dilGunu, y, type SayfaProps } from './ortak.ts';

export function Seviye({ dil, c, seviye }: SayfaProps & { seviye: SeviyeId }) {
  const b = seviyeninGunlukBulmacasi(seviye, dilGunu(dil));
  const s = c.seviye[seviye];
  const ad = arayuz(dil).seviye[seviye].ad;
  const reklamli = !SEVIYE[seviye].cocuk;
  return (
    <main className="kap-genis oyun-sayfa">
      <SeviyeSekmesi aktif={seviye} dil={dil} />
      <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={c.bulmaca.baslik(b.no)} seviye={seviye} bulmaca={b.bulmaca} cozum={b.cozum} dil={dil} />

      {reklamli && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} dil={dil} />}

      <section style={{ marginTop: 72, maxWidth: 760 }} className="makale">
        <h1 className="h1" style={{ color: 'var(--metin)' }}>{s.h1}</h1>
        <p className="giris-metni" style={{ marginTop: 14 }}>{s.aciklama}</p>
        <h2>{c.seviyeOrtak.nasil(ad)}</h2>
        {s.paragraflar.map((x, i) => <p key={i}><Metin m={x} dil={dil} /></p>)}
        <h2>{c.seviyeOrtak.rehberler(ad)}</h2>
        <div className="izgara-3" style={{ marginTop: 14 }}>
          {s.baglantilar.map(([etiket, hedef, alt]) => (
            <Link key={hedef} href={hedefYolu(dil, hedef)} className="kart-bag"><b>{etiket}</b><span>{alt}</span></Link>
          ))}
        </div>
        {s.ek?.map((e, i) => <BolumGoster key={i} b={e} dil={dil} />)}
        <p style={{ marginTop: 28 }}><Link href={y(dil, { tur: 'kurallar' })} className="bag">{c.seviyeOrtak.kurallar}</Link> · <Link href={y(dil, { tur: 'gunluk' })} className="bag">{c.seviyeOrtak.gunluk}</Link></p>
      </section>

      {reklamli && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 64 }} dil={dil} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', y(dil, { tur: 'ana' })], [s.h1, y(dil, { tur: 'seviye', seviye })]])) }} />
    </main>
  );
}

/** Paylaşılan numaralı bulmaca (dizine eklenmez) */
export function Bulmaca({ dil, c, no }: SayfaProps & { no: number }) {
  const b = numaraliBulmaca(no);
  if (!b) return null;
  const ad = arayuz(dil).seviye[b.seviye].ad;
  return (
    <main className="kap-genis oyun-sayfa">
      <SeviyeSekmesi aktif={b.seviye} dil={dil} />
      <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={c.bulmaca.baslik(no)} seviye={b.seviye} bulmaca={b.bulmaca} cozum={b.cozum} dil={dil} />
      {!SEVIYE[b.seviye].cocuk && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} dil={dil} />}
      <section style={{ marginTop: 64, maxWidth: 760 }}>
        <h1 className="h3">{c.bulmaca.baslik(no)} · {ad}</h1>
        <p className="orta-metin" style={{ marginTop: 10, fontSize: 17 }}>{b.seviye === 'ekstrem' ? c.bulmaca.ekstrem : c.bulmaca.aciklama}</p>
        <p style={{ marginTop: 18 }}><Link href={y(dil, { tur: 'seviye', seviye: b.seviye })} className="bag">{c.seviye[b.seviye].h1}</Link></p>
      </section>
    </main>
  );
}
