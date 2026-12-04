/**
 * Kare — MaviSudoku'nun maskotu: üstünde soluk sudoku çizgileri olan, iri gözlü mavi bir kare.
 * Ruh hâlleri: selam (el sallar), mutlu, kutlama (kollar yukarıda, yıldızlar), dusunuyor, uzgun.
 * Hareketler globals.css'te; "hareketi azalt" açıksa durur.
 */
export type MaskotHali = 'selam' | 'mutlu' | 'kutlama' | 'dusunuyor' | 'uzgun';
/** Sıralama podyumu ve hikâyeler için: taç (1.), güneş gözlüğü (2.), papyon (3.) */
export type MaskotAksesuar = 'tac' | 'gozluk' | 'papyon' | 'dedektif';

const KOYU = '#0B2545';

export function Maskot({ hal = 'mutlu', boyut = 120, className = '', aksesuar, kirp = false, kol, kasik = false }: { hal?: MaskotHali; boyut?: number; className?: string; aksesuar?: MaskotAksesuar; kirp?: boolean; kol?: 'sol' | 'sag'; kasik?: boolean }) {
  const kollarYukari = hal === 'kutlama';
  const gozluk = aksesuar === 'gozluk';
  return (
    <svg viewBox={aksesuar === 'tac' || aksesuar === 'dedektif' ? (aksesuar === 'dedektif' ? '-6 -14 140 146' : '0 -18 120 150') : '0 0 120 132'} width={boyut} height={boyut * (aksesuar === 'tac' ? 1.25 : aksesuar === 'dedektif' ? 1.04 : 1.1)} className={`maskot maskot-${hal} ${className}`} role="img" aria-label="MaviSudoku maskotu Kare">
      <ellipse cx="60" cy="124" rx="34" ry="5" fill="#0B2545" opacity=".14" className="m-golge" />
      <g className="m-govde">
        {/* Ayaklar */}
        <ellipse cx="44" cy="110" rx="10" ry="6" fill="#1D5FD1" />
        <ellipse cx="76" cy="110" rx="10" ry="6" fill="#1D5FD1" />
        {/* Sol kol */}
        <path className="m-kol-sol" d={kollarYukari || kol === 'sol' ? 'M22 60 Q8 46 12 30' : 'M22 70 Q9 78 13 92'} stroke="#2F7BF5" strokeWidth="9" strokeLinecap="round" fill="none" />
        {/* Sağ kol: selamda el sallar */}
        <path className="m-kol-sag" d={kol === 'sol' ? 'M98 70 Q111 78 107 92' : kollarYukari || hal === 'selam' || kol === 'sag' ? 'M98 60 Q112 46 108 30' : hal === 'dusunuyor' ? 'M98 72 Q106 80 84 84' : 'M98 70 Q111 78 107 92'} stroke="#2F7BF5" strokeWidth="9" strokeLinecap="round" fill="none" />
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
          {!kirp && <ellipse cx="75" cy="55" rx="11" ry="13" fill="#fff" />}
          {hal === 'dusunuyor'
            ? <g><circle cx="49" cy="50" r="6" fill={KOYU} /><circle cx="79" cy="50" r="6" fill={KOYU} /></g>
            : <g><circle cx="46" cy="57" r="6.5" fill={KOYU} />{!kirp && <circle cx="76" cy="57" r="6.5" fill={KOYU} />}</g>}
          <circle cx={hal === 'dusunuyor' ? 51 : 48} cy={hal === 'dusunuyor' ? 48 : 54} r="2.2" fill="#fff" />
          {!kirp && <circle cx={hal === 'dusunuyor' ? 81 : 78} cy={hal === 'dusunuyor' ? 48 : 54} r="2.2" fill="#fff" />}
          {kirp && <path d="M65 57 Q75 49 85 57" stroke={KOYU} strokeWidth="3.5" strokeLinecap="round" fill="none" />}
        </g>
        {hal === 'uzgun' && <path d="M35 40 L52 44 M85 40 L68 44" stroke={KOYU} strokeWidth="3" strokeLinecap="round" />}
        {/* Ağız */}
        {gozluk && hal !== 'kutlama' ? (
          <path d="M50 77 Q62 86 72 74" stroke={KOYU} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        ) : hal === 'kutlama' ? (
          <g><path d="M48 73 Q60 92 72 73 Z" fill={KOYU} /><path d="M53 82 Q60 88 67 82 Q60 79 53 82 Z" fill="#FF7E95" /></g>
        ) : hal === 'uzgun' ? (
          <path d="M51 82 Q60 75 69 82" stroke={KOYU} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        ) : hal === 'dusunuyor' ? (
          <path d="M54 79 Q60 77 67 80" stroke={KOYU} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M49 74 Q60 85 71 74" stroke={KOYU} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        )}
        {/* Aksesuarlar gövdeyle birlikte hareket eder */}
        {aksesuar && Aksesuar({ tur: aksesuar, kirp })}
        {kasik && Kasiklar({ kol: kol ?? (hal === 'selam' ? 'sag' : undefined) })}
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

function Aksesuar({ tur, kirp }: { tur: MaskotAksesuar; kirp: boolean }) {
  if (tur === 'tac') {
    return (
      <g className="m-tac">
        <path d="M32 24 L36 -4 L48 10 L60 -12 L72 10 L84 -4 L88 24 Z" fill="#FFC93D" stroke="#E0A010" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="31" y="18" width="58" height="8" rx="3" fill="#F2B31F" />
        <circle cx="60" cy="-12" r="4" fill="#FF6B8B" /><circle cx="36" cy="-4" r="3.2" fill="#7FB2FF" /><circle cx="84" cy="-4" r="3.2" fill="#7FB2FF" />
        <circle cx="60" cy="12" r="4.5" fill="#FF6B8B" /><circle cx="45" cy="15" r="2.8" fill="#fff" opacity=".9" /><circle cx="75" cy="15" r="2.8" fill="#fff" opacity=".9" />
      </g>
    );
  }
  if (tur === 'dedektif') {
    // Kulaklıklı dedektif kasketi ve sağ elde büyüteç (kol: 'sag' ile birlikte kullanılır)
    return (
      <g className="m-dedektif">
        <path d="M24 30 Q24 2 60 0 Q96 2 96 30 Z" fill="#B9783F" />
        <path d="M60 0 Q58 14 60 30 M40 6 Q36 18 38 30 M80 6 Q84 18 82 30" stroke="#8A5527" strokeWidth="1.6" fill="none" />
        <path d="M20 28 Q60 20 100 28 L101 35 Q60 27 19 35 Z" fill="#5E3A1A" />
        <path d="M26 34 Q20 44 26 50 Q30 44 32 35 Z" fill="#B9783F" />
        <path d="M58 -1 Q60 -7 64 -4 Q61 -2 62 1 Z" fill="#5E3A1A" />
        <path d="M98 30 Q112 30 116 37 Q106 36 100 34 Z" fill="#8A5527" />
        <g className="m-buyutec">
          <path d="M110 30 L120 14" stroke="#7A4A22" strokeWidth="7" strokeLinecap="round" />
          <circle cx="124" cy="4" r="14" fill="#CFE6FF" fillOpacity=".75" stroke="#7A4A22" strokeWidth="4" />
          <path d="M117 0 Q118 -5 123 -6" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      </g>
    );
  }
  if (tur === 'gozluk') {
    // Burnun ucuna kaydırılmış havalı güneş gözlüğü (göz kırparken bir göz üstünden bakar)
    const y = kirp ? 60 : 48;
    return (
      <g className="m-gozluk" transform={`rotate(-6 60 ${y + 8})`}>
        <path d={`M22 ${y + 4} L30 ${y + 6} M98 ${y + 4} L90 ${y + 6}`} stroke="#0B2545" strokeWidth="3" strokeLinecap="round" />
        <rect x="28" y={y} width="28" height="20" rx="8" fill="#0B2545" />
        <rect x="64" y={y} width="28" height="20" rx="8" fill="#0B2545" />
        <path d={`M56 ${y + 7} Q60 ${y + 3} 64 ${y + 7}`} stroke="#0B2545" strokeWidth="3.5" fill="none" />
        <path d={`M33 ${y + 6} L42 ${y + 3} M69 ${y + 6} L78 ${y + 3}`} stroke="#7FB2FF" strokeWidth="2.5" strokeLinecap="round" opacity=".9" />
      </g>
    );
  }
  return (
    <g className="m-papyon">
      <path d="M60 94 L44 86 Q41 94 44 102 Z" fill="#F0546E" />
      <path d="M60 94 L76 86 Q79 94 76 102 Z" fill="#F0546E" />
      <path d="M46 89 L50 91 M74 89 L70 91" stroke="#C23552" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="55" y="89" width="10" height="10" rx="3" fill="#D63D59" />
    </g>
  );
}

/** Oyun havası kaşıkları: kalkan elde yukarıda, inen elde aşağıda */
function Kasiklar({ kol }: { kol?: 'sol' | 'sag' }) {
  const kasik = (x: number, y: number, aci: number, k: string) => (
    <g key={k} transform={`rotate(${aci} ${x} ${y})`}>
      <rect x={x - 1.6} y={y - 2} width="3.2" height="16" rx="1.6" fill="#A86A32" />
      <ellipse cx={x} cy={y - 6} rx="5" ry="7" fill="#C98A4B" />
      <ellipse cx={x - 1.2} cy={y - 7.5} rx="1.6" ry="3" fill="#E8B57E" />
    </g>
  );
  const sol = kol === 'sol' ? kasik(12, 26, -18, 'sl') : kasik(13, 94, 160, 'sl');
  const sag = kol === 'sag' ? kasik(108, 26, 18, 'sg') : kasik(107, 94, -160, 'sg');
  return <g className="m-kasik">{sol}{sag}</g>;
}
