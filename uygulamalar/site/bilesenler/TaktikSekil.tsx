import type { Sekil } from '../lib/icerik/sekiller.ts';

const R = { bolge: '#EEF3FC', anahtar: '#C9DCF8', cevap: '#E3F4E8' };

/** Taktik yazılarındaki açıklamalı 9×9 ızgara */
export function TaktikSekil({ sekil }: { sekil: Sekil }) {
  const H = 40, N = 9, W = H * N;
  const bolge = new Set(sekil.bolge ?? []), anahtar = new Set(sekil.anahtar ?? []);
  const ogeler = [];
  for (let i = 0; i < 81; i++) {
    const x = (i % 9) * H, y = Math.floor(i / 9) * H;
    const fon = sekil.cevap?.[i] ? R.cevap : anahtar.has(i) ? R.anahtar : bolge.has(i) ? R.bolge : null;
    if (fon) ogeler.push(<rect key={`f${i}`} x={x} y={y} width={H} height={H} fill={fon} />);
    const v = sekil.rakamlar[i] ?? sekil.cevap?.[i];
    if (v) {
      ogeler.push(<text key={`r${i}`} x={x + H / 2} y={y + H * 0.7} textAnchor="middle" fontSize={H * 0.55} fontWeight={500} fill={sekil.cevap?.[i] ? '#1E8E3E' : anahtar.has(i) ? '#0066D6' : '#1D1D1F'}>{v}</text>);
    } else if (sekil.adaylar?.[i]) {
      for (const d of sekil.adaylar[i]) {
        const tek = sekil.adaylar[i].length === 1;
        const cx = tek ? x + H / 2 : x + ((d - 1) % 3) * (H / 3) + H / 6, cy = tek ? y + H / 2 : y + Math.floor((d - 1) / 3) * (H / 3) + H / 6;
        const sil = sekil.silinen?.[i]?.includes(d);
        ogeler.push(<text key={`a${i}-${d}`} x={cx} y={cy + (tek ? 6 : 4)} textAnchor="middle" fontSize={tek ? 17 : 11} fontWeight={500} fill={sil ? '#D70015' : anahtar.has(i) ? '#0066D6' : '#6E6E73'}>{d}</text>);
        if (sil) ogeler.push(<path key={`s${i}-${d}`} d={tek ? `M${cx - 9} ${cy + 9}L${cx + 9} ${cy - 9}` : `M${cx - 6} ${cy + 6}L${cx + 6} ${cy - 6}`} stroke="#D70015" strokeWidth={1.6} />);
      }
    }
  }
  const cizgi = [];
  for (let k = 1; k < N; k++) {
    const kalin = k % 3 === 0;
    cizgi.push(<path key={`v${k}`} d={`M${k * H} 0V${W}`} stroke={kalin ? '#1D1D1F' : '#E5E5EA'} strokeWidth={kalin ? 2 : 1} />);
    cizgi.push(<path key={`h${k}`} d={`M0 ${k * H}H${W}`} stroke={kalin ? '#1D1D1F' : '#E5E5EA'} strokeWidth={kalin ? 2 : 1} />);
  }
  return (
    <figure style={{ margin: '24px 0 28px' }}>
      <svg viewBox={`-2 -2 ${W + 4} ${W + 4}`} role="img" aria-label={sekil.aciklama} style={{ width: '100%', maxWidth: 440, height: 'auto' }}>
        <rect x={0} y={0} width={W} height={W} fill="#fff" rx={10} />
        {ogeler}
        {cizgi}
        <rect x={0} y={0} width={W} height={W} fill="none" stroke="#1D1D1F" strokeWidth={2.5} rx={10} />
      </svg>
      <figcaption style={{ marginTop: 10, fontSize: 14, color: 'var(--ikincil)', maxWidth: 440 }}>{sekil.aciklama}</figcaption>
    </figure>
  );
}
