import { Ç } from '../../../../bilesenler/Dil.tsx';
import { cevirmen, dilAl } from '../../../../sunucu/dil.ts';
import { yerelMeta } from '../../../../sunucu/meta.ts';
import { Bag as Link } from '../../../../bilesenler/Dil.tsx';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { gununTohumu, seviyeBulmacalari } from '../../../../sunucu/yazdir.ts';
import { PDF_SAYFALARI, pdfSayfasi } from '../../../../lib/icerik/pdf-sayfalari.ts';
import { MiniIzgara } from '../../../../bilesenler/MiniIzgara.tsx';
import { PdfFormu } from '../../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi } from '../../../../bilesenler/Bolumler.tsx';
import { Reklam } from '../../../../bilesenler/Reklam.tsx';

export const dynamic = 'force-dynamic';
export const generateStaticParams = () => PDF_SAYFALARI.map((p) => ({ seviye: p.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ seviye: string }> }): Promise<Metadata> {
  const p = pdfSayfasi((await params).seviye);
  return p ? yerelMeta({ title: p.baslik, description: p.aciklama, alternates: { canonical: `/yazdirilabilir/${p.slug}` } }, `/yazdirilabilir/${p.slug}`) : {};
}

export default async function SeviyePdfSayfasi({ params }: { params: Promise<{ seviye: string }> }) {
  const ç = await cevirmen();
  const p = pdfSayfasi((await params).seviye);
  if (!p) notFound();
  const tohum = gununTohumu();
  const dil = await dilAl();
  const ornekler = seviyeBulmacalari(p.seviye, 2, tohum);
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], [ç('Yazdırılabilir sudoku'), '/yazdirilabilir-sudoku'], [ç(p.h1), `/yazdirilabilir/${p.slug}`]]} baslik={ç(p.h1)} aciklama={ç(p.giris)} />
      </div>
      <section className="kap" style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="kart" style={{ padding: 32, flex: '1 1 420px', minWidth: 0 }}>
          <h2 className="h3" style={{ marginBottom: 20 }}>{ç('{0} indir', ç(p.ad))}</h2>
          <PdfFormu gunluk={tohum} secim={{ tur: 'seviye', sabit: p.seviye }} />
        </div>
        <div style={{ flex: '0 1 460px', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {ornekler.map((o, i) => <figure key={i} style={{ margin: 0, width: 220 }}><MiniIzgara bulmaca={o.bulmaca} /><figcaption className="kucuk" style={{ marginTop: 8 }}><Ç>Bugünün PDF’inden ·</Ç> {i + 1}</figcaption></figure>)}
        </div>
      </section>
      <Reklam yer="icerik" bicim="yatay" dis={{ margin: ç('72px 0 24px') }} />
      <section className="kap-dar makale" style={{ paddingBottom: 96 }}>
        <h2><Ç>Bu seviyede neler var?</Ç></h2>
        {p.paragraflar.map((x) => <p key={x}><Ç>{x}</Ç></p>)}
        <p><Ç>Ekranda oynamak istersen</Ç> <Link href={p.oyna[1]}>{ç(p.oyna[0]).toLocaleLowerCase(dil === 'tr' ? 'tr' : undefined)}</Link> <Ç>sayfasında ipucu ve not modu var. Teknikler için</Ç> <Link href="/sudoku-taktikleri/sudoku-cozme-yontemleri"><Ç>sudoku çözme yöntemleri</Ç></Link>.</p>
        <h2><Ç>Diğer seviyeler</Ç></h2>
        <ul>
          {PDF_SAYFALARI.filter((x) => x.slug !== p.slug).map((x) => <li key={x.slug}><Link href={`/yazdirilabilir/${x.slug}`}><Ç>{x.ad}</Ç></Link></li>)}
          <li><Link href="/yazdirilabilir-sudoku"><Ç>Çocuklar için 4×4 ve 6×6 sudoku PDF</Ç></Link></li>
        </ul>
      </section>
    </main>
  );
}
