import Link from 'next/link';
import { gununBulmacasi, seviyeninGunlukBulmacasi } from '../../../sunucu/bulmaca.ts';
import { TAM_IZGARA, satirHucreleri, sutunHucreleri, kutuHucreleri } from '../../../lib/icerik/sekiller.ts';
import { ldMetni, kurumVerisi, siteKokAdresi } from '../../../lib/icerik/seo.ts';
import { arayuz } from '../../../lib/dil/arayuz.ts';
import { GeriSayim } from '../../../bilesenler/Canli.tsx';
import { Sss } from '../../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../../bilesenler/Reklam.tsx';
import { SeviyeSekmesi } from '../../../bilesenler/SeviyeSekmesi.tsx';
import { SeviyeOyun } from '../../../bilesenler/SeviyeOyun.tsx';
import { GunlukKart } from '../../../bilesenler/GunlukKart.tsx';
import { TaktikSekil } from '../../../bilesenler/TaktikSekil.tsx';
import { SiralamaTablosu } from '../../../bilesenler/Siralama.tsx';
import { Logo } from '../../../bilesenler/Logo.tsx';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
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
  const k = a.bento;
  return (
    <main>
      <section className="kap-genis oyun-sayfa ana-oyun" aria-labelledby="ana-baslik">
        <header className={`ana-bas${a.h1.length > 12 ? ' ana-bas-uzun' : ''}`}>
          <div>
            <h1 id="ana-baslik" className="ana-h1">{a.h1}</h1>
            <p className="ana-alt">{a.alt}</p>
          </div>
          <Link href={y(dil, { tur: 'gunluk' })} className="ana-gunluk"><span className="nabiz" />{a.gunlukEtiket}<span className="ana-gunluk-ek"> #{gun.no} · {sv[gun.seviye].ad}</span><b>›</b></Link>
        </header>
        <SeviyeSekmesi aktif="kolay" dil={dil} />
        <SeviyeOyun key={b.kimlik} ilk={b} dil={dil} yanKart={<GunlukKart dil={dil} />} />
      </section>

      <section className="kap-genis bento-kap" aria-label={k.etiket}>
        <div className="bento">
          <Link href={y(dil, { tur: 'gunluk' })} className="bk bk-gunluk gorun">
            <div className="bk-yazi">
              <span className="bk-ust">{a.gunlukEtiket}</span>
              <b className="bk-dev sayi">#{gun.no}</b>
              <span className="bk-m">{sv[gun.seviye].ad} · {k.herkesAyni}</span>
              <span className="bk-k">{k.yeniOnce}<GeriSayim dil={dil} />{k.yeniSonra}</span>
              <span className="dugme dugme-kucuk bk-dugme">{k.hemenCoz}</span>
            </div>
            <div className="bk-gunluk-izgara" aria-hidden="true"><MiniIzgara bulmaca={gun.bulmaca} yaziBoyu="11px" /></div>
          </Link>
          <Link href={y(dil, { tur: 'cocuk' })} className="bk bk-mavi bk-arkadas gorun">
            <span className="bk-ust">{k.cocukUst}</span>
            <b className="bk-bas">{k.cocukBas}</b>
            <span className="bk-oda bk-oda-izgara" aria-hidden="true"><MiniIzgara bulmaca="1000002000300004" yaziBoyu="12px" /></span>
            <span className="bk-m">{k.cocukM}</span>
            <span className="bk-beyaz-dugme">{k.cocukDugme}</span>
          </Link>
          <Link href={y(dil, { tur: 'seviye', seviye: 'uzman' })} className="bk bk-lacivert bk-kazik gorun">
            <span className="bk-ust">{k.zorUst}</span>
            <b className="bk-bas">{k.zorBas}</b>
            <span className="bk-m">{k.zorM}</span>
            <span className="bk-kareler" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
            <span className="bk-bag">{k.zorBag}</span>
          </Link>
          <div className="bk bk-siralama gorun" aria-labelledby="sira">
            <span className="bk-ust bk-turuncu">{k.siraUst}</span>
            <h2 id="sira" className="bk-bas">{a.siraBaslik}</h2>
            <p className="bk-m">{a.siraMetin}</p>
            <div className="bk-tablo"><SiralamaTablosu tur="gun" limit={5} dil={dil} gun={gunu} /></div>
            <div className="dugmeler bk-dugmeler">
              <Link href={y(dil, { tur: 'gunluk' })} className="dugme dugme-kucuk">{a.senDe}</Link>
            </div>
          </div>
          <Link href={c.yazilar['tek-aday'] ? y(dil, { tur: 'yazi', id: 'tek-aday' }) : y(dil, { tur: 'ogren' })} className="bk bk-ogren gorun">
            <span className="bk-ust bk-yesil">{k.ogrenUst}</span>
            <b className="bk-bas">{k.ogrenBas}</b>
            <span className="bk-ornek">
              <span className="bk-ornek-izgara" aria-hidden="true"><MiniIzgara bulmaca="528417309" cozum="528417369" hedef={[7]} yaziBoyu="15px" /></span>
              <span><b>{k.ornekBas}</b><span className="bk-m">{k.ornekM}</span></span>
            </span>
            <span className="bk-bag">{k.tumYontemler}</span>
          </Link>
          <Link href={y(dil, { tur: 'yazdir' })} className="bk bk-yazdir gorun">
            <span className="bk-ust">{k.yazdirUst}</span>
            <b className="bk-bas">{k.yazdirBas}</b>
            <span className="bk-m">{k.yazdirM}</span>
            <span className="bk-kagitlar" aria-hidden="true">
              <span className="kagit"><MiniIzgara bulmaca="1000002000300004" yaziBoyu="9px" /></span>
              <span className="kagit"><MiniIzgara bulmaca="0300100002000041" yaziBoyu="9px" /></span>
            </span>
            <span className="dugme dugme-kucuk bk-dugme">{k.yazdirDugme}</span>
          </Link>
        </div>
      </section>

      <ReklamBolumu dil={dil} />

      <section className="kap-genis bento-kap" aria-labelledby="nasil">
        <div className="bk bk-genis gorun">
          <div className="bk-genis-sol">
            <span className="bk-ust">{a.nasilUst}</span>
            <h2 id="nasil" className="h2">{a.nasilBaslik}</h2>
            <p className="orta-metin">{a.nasilMetin}</p>
            <p className="bk-baglar"><Link href={y(dil, { tur: 'kurallar' })} className="bag">{a.kurallarBag}</Link><Link href={y(dil, { tur: 'yazi', id: 'sudoku-nasil-oynanir' })} className="bag">{a.ornekBag}</Link></p>
          </div>
          <div className="kural-karolar">
            {a.kurallar.map((k2, i) => (
              <figure key={k2.b} className="kart">
                <TaktikSekil sekil={{ rakamlar: tam, bolge: SEKIL[i], aciklama: '' }} />
                <figcaption><b>{k2.b}</b><span>{k2.m}</span></figcaption>
              </figure>
            ))}
          </div>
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
