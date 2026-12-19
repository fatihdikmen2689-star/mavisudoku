import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { GunlukKutu } from '../../../../bilesenler/GunlukKutu.tsx';
import { gununBulmacasi } from '../../../../sunucu/bulmaca.ts';
import { ACIK_DILLER, DIL, acikDilMi, type Dil } from '../../../../lib/dil/ayar.ts';
import { arayuz } from '../../../../lib/dil/arayuz.ts';
import { ekleMetni } from '../../../../lib/dil/ekle.ts';
import { yol } from '../../../../lib/dil/yollar.ts';
import { gunAnahtari } from '../../../../lib/tarih.ts';

/** /embed (Türkçe), /embed/en, /embed/es … : günün sudokusu kutusu. Bulmaca, sitedeki günün sudokusunun aynısı. */
export const revalidate = 300;

type Parametre = { params: Promise<{ dil?: string[] }> };

export function generateStaticParams() {
  return [{ dil: [] }, ...ACIK_DILLER.map((d) => ({ dil: [d] }))];
}

async function dilBul(params: Parametre['params']): Promise<Dil | null> {
  const p = (await params).dil ?? [];
  if (p.length === 0) return 'tr';
  if (p.length === 1 && acikDilMi(p[0])) return p[0];
  return null;
}

export async function generateMetadata({ params }: Parametre): Promise<Metadata> {
  const dil = await dilBul(params);
  if (!dil) return {};
  const m = ekleMetni(dil);
  return { title: m.iframeBaslik, robots: { index: false, follow: true } };
}

const site = (process.env.SITE_URL ?? 'https://mavisudoku.com').replace(/\/$/, '');
const izle = 'utm_source=kutu&utm_medium=embed';

export default async function Kutu({ params }: Parametre) {
  const dil = await dilBul(params);
  if (!dil) notFound();
  const b = gununBulmacasi(gunAnahtari(new Date(), DIL[dil].tz));
  return (
    <main>
      <GunlukKutu
        kimlik={b.kimlik} no={b.no} seviyeAdi={arayuz(dil).seviye[b.seviye].ad}
        bulmaca={b.bulmaca} cozum={b.cozum} dil={dil}
        gunlukAdres={`${site}${yol(dil, { tur: 'gunluk' })}?${izle}`}
        anaAdres={`${site}${yol(dil, { tur: 'ana' })}?${izle}`}
      />
    </main>
  );
}
