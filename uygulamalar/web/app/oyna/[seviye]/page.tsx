import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UstMenu } from '../../../bilesenler/UstMenu.tsx';
import { OyunEkrani } from '../../../bilesenler/OyunEkrani.tsx';
import { mevcutOyuncu } from '../../../sunucu/istek.ts';
import { veritabani } from '../../../sunucu/db.ts';
import { oyuncuOzeti, seviyeMi } from '../../../sunucu/oyun.ts';
import { SEVIYE_UI } from '../../../lib/bicim.ts';
import { SEVIYE_SEO, SEVIYE_ICERIK, yolVerisi, ldMetni } from '../../../lib/seo.ts';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ seviye: string }> }): Promise<Metadata> {
  const { seviye } = await params;
  return seviyeMi(seviye) ? { title: SEVIYE_SEO[seviye].baslik, description: SEVIYE_SEO[seviye].aciklama, alternates: { canonical: `/oyna/${seviye}` } } : {};
}

export default async function OynaSayfasi({ params, searchParams }: { params: Promise<{ seviye: string }>; searchParams: Promise<{ bulmaca?: string; yeni?: string; sor?: string }> }) {
  const { seviye } = await params;
  if (!seviyeMi(seviye)) notFound();
  const sp = await searchParams;
  const b = Number(sp.bulmaca);
  const oyuncu = await mevcutOyuncu();
  const ozet = await oyuncuOzeti(await veritabani(), oyuncu);
  const s = ozet.seviyeler[seviye];
  return (
    <>
      <UstMenu oyuncu={oyuncu} aktif="seviyeler" seri={ozet.seri} serit={false} />
      <OyunEkrani seviye={seviye} bulmacaId={Number.isInteger(b) && b > 0 ? b : undefined} ozet={{ cozulen: s?.cozulen ?? 0, enIyi: s?.enIyi ?? null }} uye={oyuncu?.tip === 'uye'} yeniBaslat={sp.yeni === '1'} devamSorulsun={sp.sor === '1'} baslikH1={false} />
      <section className="seviye-bilgi" aria-label="Seviye hakkında">
        <h1>{SEVIYE_ICERIK[seviye].h1}</h1>
        <p>{SEVIYE_SEO[seviye].aciklama}</p>
        <h2>{SEVIYE_UI[seviye].ad} sudoku nasıl çözülür?</h2>
        {SEVIYE_ICERIK[seviye].paragraflar.map((x) => <p key={x}>{x}</p>)}
        <h2>{SEVIYE_UI[seviye].ad} sudoku için rehberler</h2>
        <p>{SEVIYE_ICERIK[seviye].baglantilar.map(([ad, yol], k) => <span key={yol + ad}>{k ? ' · ' : ''}<Link href={yol}>{ad}</Link></span>)} · <Link href="/seviyeler">Tüm seviyeler</Link></p>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Seviyeler', '/seviyeler'], [SEVIYE_UI[seviye].ad, `/oyna/${seviye}`]])) }} />
    </>
  );
}
