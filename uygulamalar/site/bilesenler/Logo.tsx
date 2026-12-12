/** MaviSudoku logosu: açıktan koyuya mavi kareler (kolaydan zora seviyeler) */
const RENK = ['#AFCBF2', '#84B1EB', '#5895E2', '#2B7BDC', '#0066D6'];

export function Logo({ boyut = 20, className }: { boyut?: number; className?: string }) {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 66 66" aria-hidden="true" className={className}>
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 23} y={r * 23} width="20" height="20" rx="5" fill={RENK[r + c]} />))}
    </svg>
  );
}
