import Link from 'next/link';
import { CerezTercihi } from '../../../bilesenler/CerezBandi.tsx';
import { BolumGoster } from '../../../bilesenler/DilMetin.tsx';
import { ldMetni, yolVerisi } from '../../../lib/icerik/seo.ts';
import { y, type SayfaProps } from './ortak.ts';

/** Gizlilik ve çerez metinleri (yabancı diller) */
export function Yasal({ dil, c, tur }: SayfaProps & { tur: 'gizlilik' | 'cerezler' }) {
  const m = c[tur];
  const l = c.yasal;
  const bolumler = m.bolumler.filter((b) => b.id && b.baslik);
  return (
    <main className="kap-dar" style={{ padding: '64px 22px 96px' }}>
      <article className="makale">
        <h1 className="h1" style={{ color: 'var(--metin)' }}>{m.h1}</h1>
        <p className="giris-metni" style={{ marginTop: 14 }}>{m.ozet}</p>
        <p className="kucuk" style={{ marginBottom: 18 }}>{l.sonGuncelleme}: {c.site.sonGuncelleme}</p>
        {bolumler.length > 2 && (
          <nav aria-label={l.icindekiler} className="icindekiler">
            <b>{l.icindekiler}</b>
            <ol>{bolumler.map((b) => <li key={b.id}><a href={`#${b.id}`}>{b.baslik}</a></li>)}</ol>
          </nav>
        )}
        {m.bolumler.map((b, i) => <BolumGoster key={i} b={b} dil={dil} ek={b.tercihDugmesi ? <p><CerezTercihi dil={dil} /></p> : undefined} />)}
        <p className="kucuk" style={{ marginTop: 32 }}>
          {l.diger}: <Link href={y(dil, { tur: 'gizlilik' })}>{c.gizlilik.h1}</Link> · <Link href={y(dil, { tur: 'cerezler' })}>{c.cerezler.h1}</Link>
        </p>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', y(dil, { tur: 'ana' })], [m.h1, y(dil, { tur })]])) }} />
    </main>
  );
}
