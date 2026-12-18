import type { Metadata } from 'next';
import { OyuncuProfili } from '../../../../bilesenler/OyuncuProfili.tsx';
import { SayfaBasi } from '../../../../bilesenler/Bolumler.tsx';

const ad = async (params: Promise<{ rumuz: string }>) => { try { return decodeURIComponent((await params).rumuz).slice(0, 20); } catch { return ''; } };

export async function generateMetadata({ params }: { params: Promise<{ rumuz: string }> }): Promise<Metadata> {
  const r = await ad(params);
  return {
    title: `${r} · oyuncu profili`,
    description: `${r} MaviSudoku'da sudoku çözüyor. Unvanını, rozetlerini gör ve onunla yarış.`,
    robots: { index: false, follow: false },
  };
}

export default async function OyuncuSayfasi({ params }: { params: Promise<{ rumuz: string }> }) {
  const r = await ad(params);
  return (
    <main className="kap" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Sıralama', '/sudoku-siralamasi'], [r, `/oyuncu/${encodeURIComponent(r)}`]]} baslik="Oyuncu profili." />
      <OyuncuProfili rumuz={r} />
    </main>
  );
}
