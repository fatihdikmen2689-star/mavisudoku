import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { gununTohumu, seviyeBulmacalari } from '../../../../sunucu/yazdir.ts';
import { PDF_SAYFALARI, pdfSayfasi } from '../../../../lib/icerik/pdf-sayfalari.ts';
import { MiniIzgara } from '../../../../bilesenler/MiniIzgara.tsx';
import { PdfFormu } from '../../../../bilesenler/PdfFormu.tsx';
import { SayfaBasi } from '../../../../bilesenler/Bolumler.tsx';
import { Reklam } from '../../../../bilesenler/Reklam.tsx';

export const revalidate = 3600;
export const generateStaticParams = () => PDF_SAYFALARI.map((p) => ({ seviye: p.slug }));
export const dynamicParams = false;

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
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Yazdırılabilir sudoku', '/yazdirilabilir-sudoku'], [p.h1, `/yazdirilabilir/${p.slug}`]]} baslik={p.h1} aciklama={p.giris} />
      </div>
      <section className="kap" style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="kart" style={{ padding: 32, flex: '1 1 420px', minWidth: 0 }}>
          <h2 className="h3" style={{ marginBottom: 20 }}>{p.ad} indir</h2>
          <PdfFormu gunluk={tohum} secim={{ tur: 'seviye', sabit: p.seviye }} />
        </div>
        <div style={{ flex: '0 1 460px', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {ornekler.map((o, i) => <figure key={i} style={{ margin: 0, width: 220 }}><MiniIzgara bulmaca={o.bulmaca} /><figcaption className="kucuk" style={{ marginTop: 8 }}>Bugünün PDF’inden · {i + 1}</figcaption></figure>)}
        </div>
      </section>
      <Reklam yer="icerik" bicim="yatay" dis={{ margin: '72px 0 24px' }} />
      <section className="kap-dar makale" style={{ paddingBottom: 96 }}>
        <h2>Bu seviyede neler var?</h2>
        {p.paragraflar.map((x) => <p key={x}>{x}</p>)}
        <p>Ekranda oynamak istersen <Link href={p.oyna[1]}>{p.oyna[0].toLocaleLowerCase('tr')}</Link> sayfasında ipucu ve not modu var. Teknikler için <Link href="/sudoku-taktikleri/sudoku-cozme-yontemleri">sudoku çözme yöntemleri</Link>.</p>
        <h2>Diğer seviyeler</h2>
        <ul>
          {PDF_SAYFALARI.filter((x) => x.slug !== p.slug).map((x) => <li key={x.slug}><Link href={`/yazdirilabilir/${x.slug}`}>{x.ad}</Link></li>)}
          <li><Link href="/yazdirilabilir-sudoku">Çocuklar için 4×4 ve 6×6 sudoku PDF</Link></li>
        </ul>
      </section>
    </main>
  );
}
