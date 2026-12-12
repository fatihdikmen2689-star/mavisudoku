import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Maskot } from '../../../bilesenler/Maskot.tsx';
import { UstMenu } from '../../../bilesenler/UstMenu.tsx';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { SeviyeYazdirFormu } from '../../../bilesenler/SeviyeYazdirFormu.tsx';
import { mevcutOyuncu } from '../../../sunucu/istek.ts';
import { gununTohumu, seviyeBulmacalari } from '../../../sunucu/yazdir.ts';
import { PDF_SAYFALARI, pdfSayfasi } from '../../../lib/pdf-sayfalari.ts';
import { yolVerisi, ldMetni } from '../../../lib/seo.ts';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ seviye: string }> }): Promise<Metadata> {
  const p = pdfSayfasi((await params).seviye);
  return p ? { title: p.baslik, description: p.aciklama, alternates: { canonical: `/yazdirilabilir/${p.slug}` } } : {};
}

export default async function SeviyePdfSayfasi({ params }: { params: Promise<{ seviye: string }> }) {
  const p = pdfSayfasi((await params).seviye);
  if (!p) notFound();
  const tohum = gununTohumu();
  const ornekler = seviyeBulmacalari(p.seviye, 2, tohum);
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} aktif="yazdirilabilir" />
      <main className="sayfa iki-sutun" style={{ gap: 28 }}>
        <div className="ana-sutun">
          <header>
            <Maskot hal="mutlu" boyut={72} className="baslik-maskot" />
            <h1 style={{ margin: '6px 0 10px', fontSize: 34, lineHeight: 1.15, fontWeight: 700, color: 'var(--lacivert)' }}>{p.h1}</h1>
            <p style={{ margin: 0, fontSize: 17, color: '#3B4A60', maxWidth: 640 }}>{p.giris}</p>
          </header>
          <section className="kart" aria-labelledby="pdf-indir">
            <h2 id="pdf-indir">{p.ad} indir</h2>
            <SeviyeYazdirFormu gunluk={tohum} sabit={p.seviye} />
          </section>
          <section className="kart">
            <h2>Bu seviyede neler var?</h2>
            {p.paragraflar.map((x) => <p key={x} style={{ fontSize: 15.5, lineHeight: 1.6 }}>{x}</p>)}
            <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6 }}>Ekranda oynamak istersen <Link href={p.oyna[1]}>{p.oyna[0].toLocaleLowerCase('tr')}</Link> sayfasında ipucu, not modu ve sıralama var. Teknikler için <Link href="/taktikler/sudoku-cozme-yontemleri">sudoku çözme yöntemleri</Link>.</p>
          </section>
          <section className="kart">
            <h2>Diğer seviyeler</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {PDF_SAYFALARI.filter((x) => x.slug !== p.slug).map((x) => <li key={x.slug}><Link href={`/yazdirilabilir/${x.slug}`}>{x.ad}</Link></li>)}
              <li><Link href="/yazdirilabilir">Çocuklar için 4×4 ve 6×6 sudoku PDF</Link></li>
            </ul>
          </section>
        </div>
        <aside className="yan-sutun">
          <section className="kart" style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
            <h2 style={{ alignSelf: 'flex-start' }}>Bugünün PDF&apos;inden</h2>
            {ornekler.map((o, i) => <MiniIzgara key={i} bulmaca={o.bulmaca} boyut={230} />)}
          </section>
        </aside>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Yazdırılabilir sudoku', '/yazdirilabilir'], [p.h1, `/yazdirilabilir/${p.slug}`]])) }} />
    </>
  );
}
