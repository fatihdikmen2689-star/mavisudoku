import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BulmacaGorunumu } from '../../../bilesenler/BulmacaGorunumu.tsx';
import { veritabani } from '../../../sunucu/db.ts';
import { bulmacaBilgisi } from '../../../sunucu/oyun.ts';
import { SEVIYE_UI } from '../../../lib/bicim.ts';

export const dynamic = 'force-dynamic';

const kimlikNo = async (params: Promise<{ id: string }>) => {
  const id = Number((await params).id);
  return Number.isInteger(id) && id > 0 ? id : null;
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const id = await kimlikNo(params);
  if (!id) return {};
  const b = await bulmacaBilgisi(await veritabani(), id);
  return b ? { title: `Bulmaca #${b.id} · ${SEVIYE_UI[b.seviye].ad} sudoku`, description: `${SEVIYE_UI[b.seviye].ad} seviyede sudoku, tek çözümlü. ${b.cozulme > 0 ? `${b.cozulme} kişi çözdü; s` : 'İlk çözen sen ol, s'}ıralamada yerini gör ve taktiğini yorumlarda paylaş. Ücretsiz online oyna.`, alternates: { canonical: `/bulmaca/${b.id}` } } : {};
}

export default async function BulmacaSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const id = await kimlikNo(params);
  if (!id) notFound();
  return <BulmacaGorunumu id={id} />;
}
