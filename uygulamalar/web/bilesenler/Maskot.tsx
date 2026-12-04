/**
 * Kare — MaviSudoku'nun maskotu: üstünde soluk sudoku çizgileri olan, iri gözlü mavi bir kare.
 * Ruh hâlleri: selam (el sallar), mutlu, kutlama (kollar yukarıda, yıldızlar), dusunuyor, uzgun.
 * Hareketler globals.css'te; "hareketi azalt" açıksa durur.
 */
export type MaskotHali = 'selam' | 'mutlu' | 'kutlama' | 'dusunuyor' | 'uzgun';

const KOYU = '#0B2545';

export function Maskot({ hal = 'mutlu', boyut = 120, className = '' }: { hal?: MaskotHali; boyut?: number; className?: string }) {
  const kollarYukari = hal === 'kutlama';
  return (
    <svg viewBox="0 0 120 132" width={boyut} height={boyut * 1.1} className={`maskot maskot-${hal} ${className}`} role="img" aria-label="MaviSudoku maskotu Kare">
      <ellipse cx="60" cy="124" rx="34" ry="5" fill="#0B2545" opacity=".14" className="m-golge" />
      <g className="m-govde">
        {/* Ayaklar */}
        <ellipse cx="44" cy="110" rx="10" ry="6" fill="#1D5FD1" />
        <ellipse cx="76" cy="110" rx="10" ry="6" fill="#1D5FD1" />
        {/* Sol kol */}
        <path className="m-kol-sol" d={kollarYukari ? 'M22 60 Q8 46 12 30' : 'M22 70 Q9 78 13 92'} stroke="#2F7BF5" strokeWidth="9" strokeLinecap="round" fill="none" />
        {/* Sağ kol: selamda el sallar */}
        <path className="m-kol-sag" d={kollarYukari || hal === 'selam' ? 'M98 60 Q112 46 108 30' : hal === 'dusunuyor' ? 'M98 72 Q106 80 84 84' : 'M98 70 Q111 78 107 92'} stroke="#2F7BF5" strokeWidth="9" strokeLinecap="round" fill="none" />
        {/* Gövde */}
        <rect x="18" y="18" width="84" height="90" rx="26" fill="#2F7BF5" />
        <rect x="18" y="62" width="84" height="46" rx="26" fill="#2A6FE0" />
        <rect x="18" y="18" width="84" height="60" rx="26" fill="#3485FA" />
        {/* Soluk sudoku çizgileri */}
        <path d="M46 24V102M74 24V102M24 47H96M24 78H96" stroke="#fff" strokeOpacity=".16" strokeWidth="2" />
        {/* Yanaklar */}
        <ellipse cx="34" cy="74" rx="7" ry="4.5" fill="#FF9DB4" opacity=".75" />
        <ellipse cx="86" cy="74" rx="7" ry="4.5" fill="#FF9DB4" opacity=".75" />
        {/* Gözler */}
        <g className="m-gozler">
          <ellipse cx="45" cy="55" rx="11" ry="13" fill="#fff" />
          <ellipse cx="75" cy="55" rx="11" ry="13" fill="#fff" />
          {hal === 'dusunuyor'
            ? <><circle cx="49" cy="50" r="6" fill={KOYU} /><circle cx="79" cy="50" r="6" fill={KOYU} /></>
            : <><circle cx="46" cy="57" r="6.5" fill={KOYU} /><circle cx="76" cy="57" r="6.5" fill={KOYU} /></>}
          <circle cx={hal === 'dusunuyor' ? 51 : 48} cy={hal === 'dusunuyor' ? 48 : 54} r="2.2" fill="#fff" />
          <circle cx={hal === 'dusunuyor' ? 81 : 78} cy={hal === 'dusunuyor' ? 48 : 54} r="2.2" fill="#fff" />
        </g>
        {hal === 'uzgun' && <path d="M35 40 L52 44 M85 40 L68 44" stroke={KOYU} strokeWidth="3" strokeLinecap="round" />}
        {/* Ağız */}
        {hal === 'kutlama' ? (
          <g><path d="M48 73 Q60 92 72 73 Z" fill={KOYU} /><path d="M53 82 Q60 88 67 82 Q60 79 53 82 Z" fill="#FF7E95" /></g>
        ) : hal === 'uzgun' ? (
          <path d="M51 82 Q60 75 69 82" stroke={KOYU} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        ) : hal === 'dusunuyor' ? (
          <path d="M54 79 Q60 77 67 80" stroke={KOYU} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M49 74 Q60 85 71 74" stroke={KOYU} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        )}
      </g>
      {hal === 'kutlama' && (
        <g className="m-yildizlar" fill="#FFC93D">
          <path className="m-y1" d="M10 14l2.4 5 5.4.7-4 3.7 1 5.3-4.8-2.6-4.8 2.6 1-5.3-4-3.7 5.4-.7z" />
          <path className="m-y2" d="M108 8l2 4.2 4.6.6-3.4 3.1.9 4.5-4.1-2.2-4.1 2.2.9-4.5-3.4-3.1 4.6-.6z" />
          <circle className="m-y3" cx="114" cy="40" r="3" />
          <circle className="m-y4" cx="6" cy="44" r="2.5" />
        </g>
      )}
      {hal === 'dusunuyor' && (
        <g fill="#fff" stroke="#C9D6E8" strokeWidth="1.5" className="m-dusunce">
          <circle cx="104" cy="22" r="4" /><circle cx="112" cy="12" r="6" />
        </g>
      )}
    </svg>
  );
}
