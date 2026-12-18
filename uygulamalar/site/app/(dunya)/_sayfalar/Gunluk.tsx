import Link from 'next/link';
import { GunlukOyun } from '../../../bilesenler/GunlukOyun.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { GeriSayim, KisiselDegerler, HaftaTakvimi } from '../../../bilesenler/Canli.tsx';
import { SiralamaTablosu } from '../../../bilesenler/Siralama.tsx';
import { Metin } from '../../../bilesenler/DilMetin.tsx';
import { gununBulmacasi, gununSonrakiBulmacasi } from '../../../sunucu/bulmaca.ts';
import { DIL } from '../../../lib/dil/ayar.ts';
import { arayuz } from '../../../lib/dil/arayuz.ts';
import { haftaninSeviyeleri, uzunTarih } from '../../../lib/tarih.ts';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';
import type { SeviyeId } from '@mavisudoku/motor';
import { dilGunu, y, type SayfaProps } from './ortak.ts';

const ZORLUK: Partial<Record<SeviyeId, number>> = { kolay: 1, orta: 2, zor: 3, uzman: 4, usta: 4, ekstrem: 4 };

export function Gunluk({ dil, c }: SayfaProps) {
  const g = c.gunluk;
  const anahtar = dilGunu(dil);
  const b = gununBulmacasi(anahtar);
  const sv = arayuz(dil).seviye;
  const hafta = haftaninSeviyeleri();
  // Pazartesi 0 ... Pazar 6 (gün anahtarı dilin ülkesinin tarihidir)
  const bugunSira = (new Date(`${anahtar}T12:00:00Z`).getUTCDay() + 6) % 7;
  return (
    <main className="kap-genis oyun-sayfa gunluk-sayfa">
      <header className="gunluk-bas" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap', marginBottom: 28 }}>
        <div>
          <p className="ust-baslik gunluk-ust" style={{ fontSize: 15, marginBottom: 0 }}>{uzunTarih(anahtar, DIL[dil].yerel)} · {sv[b.seviye].ad} · #{b.no}</p>
          <h1 className="h1" style={{ marginTop: 6 }}>{g.h1}</h1>
        </div>
        <p className="kucuk gunluk-sayac" style={{ fontSize: 15 }}><span className="gunluk-saat" aria-hidden="true" />{g.yeniBulmacaya} <GeriSayim dil={dil} /></p>
      </header>
      <GunlukOyun key={b.kimlik} gunun={b} sonraki={gununSonrakiBulmacasi(anahtar)} dil={dil} />

      <div className="gunluk-bento">
        <section className="kart gunluk-serin">
          <div className="gunluk-serin-metin">
            <h2 className="bk-ust bk-turuncu">{g.seriUst}</h2>
            <p className="orta-metin">{g.seriMetin}</p>
            <KisiselDegerler dil={dil} />
          </div>
          <div aria-hidden="true" className="gunluk-serin-takvim"><HaftaTakvimi dil={dil} /></div>
        </section>

        <section className="kart gunluk-sira" aria-labelledby="gun-sira">
          <div className="gunluk-kart-bas">
            <h2 id="gun-sira"><span className="bk-ust bk-turuncu">{g.siraUst}</span>{g.siraBaslik}</h2>
          </div>
          <SiralamaTablosu tur="gun" limit={10} dil={dil} gun={anahtar} />
        </section>
      </div>

      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 56 }} dil={dil} />

      <section className="kart gunluk-gunler" aria-labelledby="gun-zorluk">
        <h2 id="gun-zorluk">{g.gunlerBaslik}</h2>
        <p>{g.gunlerMetin}</p>
        <ol className="gun-karolar">
          {g.gunler.map((gun, i) => (
            <li key={gun} className={i === bugunSira ? 'bugun' : ''}>
              <span className="gun-ad">{gun}{i === bugunSira && <b> · {g.bugun}</b>}</span>
              <span className="gun-seviye">{sv[hafta[i]].ad}</span>
              <span className="gun-nokta" aria-hidden="true">{[1, 2, 3, 4].map((n) => <i key={n} className={n <= (ZORLUK[hafta[i]] ?? 1) ? 'dolu' : ''} />)}</span>
            </li>
          ))}
        </ol>
        <p className="kucuk" style={{ marginTop: 14 }}><Metin m={g.son} dil={dil} /></p>
      </section>

      <section className="kart gunluk-nedir">
        <div>
          <h2>{g.nedirBaslik}</h2>
          {g.nedir.map((p, i) => <p key={i}><Metin m={p} dil={dil} /></p>)}
        </div>
        <Link href={y(dil, { tur: 'yazi', id: 'sudoku-nasil-oynanir' })} className="dugme dugme-beyaz">{g.nasilDugme}</Link>
      </section>
      <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 64 }} dil={dil} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', y(dil, { tur: 'ana' })], [g.h1, y(dil, { tur: 'gunluk' })]])) }} />
    </main>
  );
}
