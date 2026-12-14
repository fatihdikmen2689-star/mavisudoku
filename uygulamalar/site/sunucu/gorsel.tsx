/** Paylaşım görselleri için ortak parçalar: yazı tipleri ve logo */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function yaziTipleri() {
  const klasor = join(process.cwd(), 'sunucu', 'yazitipi');
  const [kalin, orta] = await Promise.all([readFile(join(klasor, 'Inter-Bold.ttf')), readFile(join(klasor, 'Inter-Medium.ttf'))]);
  return [{ name: 'Inter', data: kalin, weight: 700 as const }, { name: 'Inter', data: orta, weight: 500 as const }];
}

const TON = ['#AFCBF2', '#84B1EB', '#5895E2', '#2B7BDC', '#0066D6'];
export function Logo({ boyut = 44, yazi = 30, renk = '#1D1D1F' }: { boyut?: number; yazi?: number; renk?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: boyut * 0.32, fontSize: yazi, fontWeight: 700, color: renk }}>
      <svg width={boyut} height={boyut} viewBox="0 0 66 66">{[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 23} y={r * 23} width="20" height="20" rx="5" fill={TON[r + c]} />))}</svg>
      MaviSudoku
    </div>
  );
}
