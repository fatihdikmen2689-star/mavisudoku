import Link from 'next/link';
import { gununBulmacasi, seviyeninGunlukBulmacasi } from '../../../sunucu/bulmaca.ts';
import { TAM_IZGARA, satirHucreleri, sutunHucreleri, kutuHucreleri } from '../../../lib/icerik/sekiller.ts';
import { ldMetni, kurumVerisi, siteKokAdresi } from '../../../lib/icerik/seo.ts';
import { arayuz } from '../../../lib/dil/arayuz.ts';
import { GeriSayim } from '../../../bilesenler/Canli.tsx';
import { Sss } from '../../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../../bilesenler/Reklam.tsx';
import { SeviyeSekmesi } from '../../../bilesenler/SeviyeSekmesi.tsx';
import { Oyun } from '../../../bilesenler/Oyun.tsx';
import { TaktikSekil } from '../../../bilesenler/TaktikSekil.tsx';
import { SiralamaTablosu } from '../../../bilesenler/Siralama.tsx';
import { Logo } from '../../../bilesenler/Logo.tsx';
import { Metin, hedefYolu } from '../../../bilesenler/DilMetin.tsx';
import { dilGunu, y, type SayfaProps } from './ortak.ts';

const tam = Object.fromEntries(TAM_IZGARA.map((v, i) => [i, v]));
const SEKIL = [satirHucreleri(1), sutunHucreleri(6), kutuHucreleri(4)];

export function Ana({ dil, c }: SayfaProps) {
  const a = c.ana;
  const gunu = dilGunu(dil);
  const b = seviyeninGunlukBulmacasi('kolay', gunu);
  const gun = gununBulmacasi(gunu);
  const sv = arayuz(dil).seviye;
  const site = siteKokAdresi();
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      kurumVerisi(),
      { '@type': 'WebApplication', name: 'MaviSudoku', url: site + y(dil, { tur: 'ana' }), applicationCategory: 'GameApplication', operatingSystem: 'Web, Android, iOS', inLanguage: dil, isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@id': `${site}/#kurum` } },
      { '@type': 'FAQPage', inLanguage: dil, mainEntity: a.sss.map((x) => ({ '@type': 'Question', name: x.s, acceptedAnswer: { '@type': 'Answer', text: x.c } })) },
    ],
  };
  return (
    <main>
      <section className="kap-genis oyun-sayfa ana-oyun" aria-labelledby="ana-baslik">
        <header className="ana-bas">
          <div>
            <h1 id="ana-baslik" className="ana-h1">{a.h1}</h1>
            <p className="ana-alt">{a.alt}</p>
          </div>
          <Link href={y(dil, { tur: 'gunluk' })} className="ana-gunluk"><span className="nabiz" />{a.gunlukEtiket}<span className="ana-gunluk-ek"> #{gun.no} · {sv[gun.seviye].ad}</span><b>›</b></Link>
        </header>
        <SeviyeSekmesi aktif="kolay" dil={dil} />
        <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={c.bulmaca.baslik(b.no)} seviye="kolay" bulmaca={b.bulmaca} cozum={b.cozum} dil={dil} />
      </section>

      <section className="kap-genis oyun-sayfa" style={{ paddingTop: 0, paddingBottom: 24 }}>
        <div className="kisayollar">
          {a.kisayol.map((k, i) => (
            <Link key={k.hedef} href={hedefYolu(dil, k.hedef)} className={`kisayol${i === 1 ? ' koyu' : ''}`}>
              <span className="kisayol-ust">{k.ust}</span>
              <b>{k.b}</b>
              <span className="kisayol-m">{k.m}</span>
              {k.hedef === 'gunluk' && <span className="kisayol-m">{a.yeniBulmacaya} <GeriSayim dil={dil} /></span>}
              <span className="kisayol-ok" aria-hidden="true">›</span>
            </Link>
          ))}
        </div>
      </section>

      <ReklamBolumu dil={dil} />

      <section className="bolum" aria-labelledby="nasil">
        <div className="kap">
          <div className="bolum-bas gorun">
            <h2 id="nasil" className="h2">{a.nasilBaslik}</h2>
            <p className="orta-metin">{a.nasilMetin}</p>
          </div>
          <div className="kural-karolar">
            {a.kurallar.map((k, i) => (
              <figure key={k.b} className="kart gorun">
                <TaktikSekil sekil={{ rakamlar: tam, bolge: SEKIL[i], aciklama: '' }} />
                <figcaption><b>{k.b}</b><span>{k.m}</span></figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: '10px 24px' }}><Link href={y(dil, { tur: 'kurallar' })} className="bag">{a.kurallarBag}</Link><Link href={y(dil, { tur: 'yazi', id: 'sudoku-nasil-oynanir' })} className="bag">{a.ornekBag}</Link></p>
        </div>
      </section>

      <section className="bolum" aria-labelledby="sira">
        <div className="kap sv-duzen">
          <div className="sv-sol gorun">
            <h2 id="sira" className="h2">{a.siraBaslik}</h2>
            <p className="orta-metin">{a.siraMetin}</p>
            <div className="dugmeler" style={{ marginTop: 22, gap: 24 }}>
              <Link href={y(dil, { tur: 'gunluk' })} className="dugme">{a.senDe}</Link>
            </div>
          </div>
          <div className="kart" style={{ flex: '1 1 480px', minWidth: 0, padding: 16 }}><SiralamaTablosu tur="gun" limit={5} dil={dil} gun={gunu} /></div>
        </div>
      </section>

      <ReklamBolumu dil={dil} />

      <section className="bolum bolum-gri" aria-labelledby="nedir">
        <div className="kap nedir-duzen">
          <div className="makale gorun">
            <h2 id="nedir" className="h2" style={{ marginTop: 0, color: 'var(--metin)' }}>{a.nedirBaslik}</h2>
            {a.nedir.map((p, i) => <p key={i} style={i === 0 ? { marginTop: 16 } : undefined}><Metin m={p} dil={dil} /></p>)}
          </div>
          <div className="yazi-listesi">
            {a.yazilar.map((x) => (
              <Link key={x.hedef} href={hedefYolu(dil, x.hedef)} className="kart-bag gorun" style={{ background: '#fff' }}><b>{x.b}</b><span>{x.m}</span></Link>
            ))}
            <Link href={y(dil, { tur: 'ogren' })} className="bag" style={{ marginTop: 6 }}>{a.tumYazilar}</Link>
          </div>
        </div>
      </section>

      <Sss sorular={a.sss} dil={dil} />

      <section className="kap ortali" style={{ paddingBottom: 88 }}>
        <Logo boyut={48} className="ortali-logo" />
        <h2 className="h2" style={{ marginTop: 18 }}>{a.sonBaslik}</h2>
        <div className="dugmeler" style={{ marginTop: 22 }}>
          <Link href={y(dil, { tur: 'gunluk' })} className="dugme">{a.sonDugme}</Link>
          <Link href={y(dil, { tur: 'seviye', seviye: 'orta' })} className="bag">{a.sonBag}</Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(ld) }} />
    </main>
  );
}
