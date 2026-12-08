import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UstMenu } from '../../../bilesenler/UstMenu.tsx';
import { OyunEkrani } from '../../../bilesenler/OyunEkrani.tsx';
import { mevcutOyuncu } from '../../../sunucu/istek.ts';
import { veritabani } from '../../../sunucu/db.ts';
import { oyuncuOzeti, seviyeMi } from '../../../sunucu/oyun.ts';
import { SEVIYE_UI } from '../../../lib/bicim.ts';
import { SEVIYE_SEO, yolVerisi, ldMetni } from '../../../lib/seo.ts';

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
      <OyunEkrani seviye={seviye} bulmacaId={Number.isInteger(b) && b > 0 ? b : undefined} ozet={{ cozulen: s?.cozulen ?? 0, enIyi: s?.enIyi ?? null }} uye={oyuncu?.tip === 'uye'} yeniBaslat={sp.yeni === '1'} devamSorulsun={sp.sor === '1'} />
      <section className="seviye-bilgi" aria-label="Seviye hakkında">
        <h2>{SEVIYE_SEO[seviye].baslik}</h2>
        <p>{SEVIYE_SEO[seviye].aciklama}</p>
        <p>Her satır, sütun ve kutuda rakamlar birer kez yer alır; her bulmacanın tek çözümü vardır. Takılırsan <a href="/taktikler">sudoku taktiklerine</a> göz at ya da <a href="/seviyeler">diğer seviyeleri</a> dene.</p>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], ['Seviyeler', '/seviyeler'], [SEVIYE_UI[seviye].ad, `/oyna/${seviye}`]])) }} />
    </>
  );
}
