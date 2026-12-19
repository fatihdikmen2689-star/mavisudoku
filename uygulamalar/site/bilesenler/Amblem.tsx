import { Ç } from './Dil.tsx';
/**
 * Unvan ve genel sıralama (İlk 100) amblemleri: profil fotoğrafının çevresindeki çerçeve ve sağ alttaki tek amblem.
 * Unvan ve rozet sunucuda hesaplanır; burada yalnızca gelen kimliğe göre çizilir.
 * İlk 100 rozeti varsa çerçeve ve amblem rozete göredir, yoksa unvana göre (iki görsel üst üste binmez).
 */
import { useId, type ReactNode } from 'react';
import type { Durum } from '../sunucu/arkadas.ts';

export type AmblemTuru = 'caylak' | 'cozucu' | 'usta' | 'uzman' | 'efsane' | 'altin' | 'gumus' | 'bronz' | 'elit' | 'yildiz' | 'ilk100';

interface TurBilgi { ad: string; r: [string, string]; w: number; cift: boolean; centik: number }
export const AMBLEMLER: Record<AmblemTuru, TurBilgi> = {
  caylak: { ad: 'Çaylak', r: ['#C7C7CC', '#AEAEB2'], w: 1.5, cift: false, centik: 0 },
  cozucu: { ad: 'Çözücü', r: ['#14B8A0', '#0E9F8A'], w: 2, cift: false, centik: 0 },
  usta: { ad: 'Usta', r: ['#2B84F0', '#0066D6'], w: 2.5, cift: false, centik: 0 },
  uzman: { ad: 'Uzman', r: ['#7B7FF0', '#5B5FE0'], w: 3, cift: false, centik: 4 },
  efsane: { ad: 'Efsane', r: ['#F7B23B', '#E0782B'], w: 3, cift: false, centik: 8 },
  altin: { ad: 'Altın Şampiyon', r: ['#F6D36B', '#C99700'], w: 3, cift: true, centik: 0 },
  gumus: { ad: 'Gümüş Şampiyon', r: ['#E3E6EA', '#8A8F98'], w: 3, cift: true, centik: 0 },
  bronz: { ad: 'Bronz Şampiyon', r: ['#EBAE85', '#B0683A'], w: 3, cift: true, centik: 0 },
  elit: { ad: 'Elit', r: ['#B79CFB', '#6A4FE0'], w: 3, cift: true, centik: 0 },
  yildiz: { ad: 'Yıldız Lig', r: ['#5AC8FA', '#0066D6'], w: 3, cift: true, centik: 0 },
  ilk100: { ad: 'İlk 100', r: ['#4AD6A5', '#0E9F8A'], w: 3, cift: true, centik: 0 },
};

const turMu = (x: unknown): x is AmblemTuru => typeof x === 'string' && x in AMBLEMLER;
/** Gösterilecek tek görsel: önce İlk 100 rozeti, yoksa unvan */
export function amblemTuru(unvan?: string | null, rozet?: string | null): AmblemTuru {
  if (turMu(rozet)) return rozet;
  return turMu(unvan) ? unvan : 'caylak';
}

const yildizYolu = (cx: number, cy: number, ro: number, ri: number, n = 5) => {
  const p: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? ri : ro;
    const a = ((-90 + (i * 180) / n) * Math.PI) / 180;
    p.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${p.join(' L')} Z`;
};
const KALKAN = 'M12 2.2 L20.2 5.4 V11.6 C20.2 16.6 16.7 20.2 12 21.9 C7.3 20.2 3.8 16.6 3.8 11.6 V5.4 Z';
const ROZET = yildizYolu(12, 12, 11.2, 9.6, 12);
const YILDIZ = yildizYolu(12, 12.8, 11, 5);
const YILDIZ_IC = yildizYolu(12, 12.8, 4.6, 2.1);
const ALTIGEN = `M${[-90, -30, 30, 90, 150, 210].map((a) => `${(12 + 10.6 * Math.cos((a * Math.PI) / 180)).toFixed(2)},${(12 + 10.6 * Math.sin((a * Math.PI) / 180)).toFixed(2)}`).join(' L')} Z`;
const ELMAS = 'M12 2.6 L21 10 L12 21.6 L3 10 Z';

const temizId = (id: string) => `a${id.replace(/[^a-zA-Z0-9_-]/g, '')}`;

function Gradyan({ id, tur }: { id: string; tur: AmblemTuru }) {
  const [a, b] = AMBLEMLER[tur].r;
  return <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>;
}

/** 24 birimlik amblem çizimi (beyaz kenarlı) */
function AmblemIc({ tur, F }: { tur: AmblemTuru; F: string }) {
  const B = '#fff';
  const sekil = (el: 'daire' | 'kare' | string) => {
    if (el === 'daire') return <><circle cx="12" cy="12" r={tur === 'caylak' ? 10 : 10.2} fill={B} stroke={B} strokeWidth="3.2" /><circle cx="12" cy="12" r={tur === 'caylak' ? 10 : 10.2} fill={F} /></>;
    if (el === 'kare') return <><rect x="2.4" y="2.4" width="19.2" height="19.2" rx="5.2" fill={B} stroke={B} strokeWidth="3.2" /><rect x="2.4" y="2.4" width="19.2" height="19.2" rx="5.2" fill={F} /></>;
    return <><path d={el} fill={B} stroke={B} strokeWidth="3.2" strokeLinejoin="round" /><path d={el} fill={F} stroke={F} strokeWidth=".6" strokeLinejoin="round" /></>;
  };
  switch (tur) {
    case 'caylak': return <>{sekil('daire')}<path d="M12 17.2 V11.2" stroke={B} strokeWidth="1.8" strokeLinecap="round" /><path d="M12 12.4 C8.9 12.4 7.3 10.6 7.3 8.2 C10.3 8.2 12 9.8 12 12.4 Z" fill={B} /><path d="M12 11.2 C12 8.6 13.9 6.8 16.8 6.8 C16.8 9.6 14.8 11.2 12 11.2 Z" fill={B} /></>;
    case 'cozucu': return <>{sekil('kare')}{[[7, 7], [12.6, 7], [7, 12.6], [12.6, 12.6]].map(([x, y], i) => <rect key={i} x={x} y={y} width="4.4" height="4.4" rx="1.1" fill={B} opacity={i === 3 ? 0.55 : 1} />)}</>;
    case 'usta': return <>{sekil(KALKAN)}<path d="M7.6 11.2 L12 14.6 L16.4 11.2" fill="none" stroke={B} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></>;
    case 'uzman': return <>{sekil(KALKAN)}<path d="M7.6 8.6 L12 12 L16.4 8.6 M7.6 12.9 L12 16.3 L16.4 12.9" fill="none" stroke={B} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></>;
    case 'efsane': return <>{sekil(ROZET)}<path d="M6.9 15.4 L7.6 8.9 L10.1 11.4 L12 7.4 L13.9 11.4 L16.4 8.9 L17.1 15.4 Z" fill={B} stroke={B} strokeWidth=".8" strokeLinejoin="round" /></>;
    case 'altin': case 'gumus': case 'bronz':
      return <>{sekil('daire')}<circle cx="12" cy="12" r="7.4" fill="none" stroke={B} strokeOpacity=".55" strokeWidth=".9" /><text x="12" y="16.1" textAnchor="middle" fontWeight="800" fontSize="11.5" fill={B} fontFamily="inherit">{tur === 'altin' ? 1 : tur === 'gumus' ? 2 : 3}</text></>;
    case 'elit': return <>{sekil(ELMAS)}<path d="M3.8 10 H20.2 M8.4 10 L12 20 L15.6 10 M8.4 10 L10.2 5.6 M15.6 10 L13.8 5.6" fill="none" stroke={B} strokeWidth="1.2" strokeLinejoin="round" strokeOpacity=".9" /></>;
    case 'yildiz': return <>{sekil(YILDIZ)}<path d={YILDIZ_IC} fill={B} opacity=".9" /></>;
    case 'ilk100': return <>{sekil(ALTIGEN)}<text x="12" y="15" textAnchor="middle" fontWeight="800" fontSize="8.2" letterSpacing="-.4" fill={B} fontFamily="inherit">100</text></>;
  }
}

/** Tek başına amblem (satır içi, hap, unvan yolu) */
export function Amblem({ tur, boyut = 16, className = '' }: { tur: AmblemTuru; boyut?: number; className?: string }) {
  const id = temizId(useId());
  return (
    <svg className={`amblem ${className}`} width={boyut} height={boyut} viewBox="-2 -2 28 28" aria-hidden="true" focusable="false">
      <defs><Gradyan id={id} tur={tur} /></defs>
      <AmblemIc tur={tur} F={`url(#${id})`} />
    </svg>
  );
}

/** Ad altındaki satır: amblem + yazı. Renk tek başına anlam taşımaz, adı her zaman yazılı. */
export function UnvanSatiri({ tur, yazi, boyut = 14, className = '' }: { tur: AmblemTuru; yazi?: ReactNode; boyut?: number; className?: string }) {
  return <span className={`unvan-satir ${className}`}><Amblem tur={tur} boyut={boyut} /><span>{yazi ?? AMBLEMLER[tur].ad}</span></span>;
}

const DURUM_RENK: Record<Durum, string> = { cevrimici: '#34C759', oyunda: '#FF9500', cevrimdisi: '#C7C7CC' };

/** Profil fotoğrafı çerçevesi: halka + (Uzman/Efsane'de) çentikler + sağ altta amblem + sağ üstte durum noktası.
 *  Harf dairesi çerçevenin içinde kalır, toplam boyut değişmez. */
export function CerceveliAvatar({ harf, renk, tur, boyut, durum, amblem = true }: { harf: string; renk: string; tur: AmblemTuru; boyut: number; durum?: Durum; amblem?: boolean }) {
  const id = temizId(useId());
  const t = AMBLEMLER[tur];
  const S = boyut, R = S / 2, c = R;
  const olc = Math.max(0.62, S / 44);
  const w = t.w * olc;
  const ri = t.cift ? R - 1.6 * olc - w / 2 : R - w / 2;
  const ic = ri - w / 2 - Math.max(1.4, 1.8 * olc);
  const F = `url(#${id})`;
  const centikler: ReactNode[] = [];
  if (t.centik) {
    const k = w * 1.9;
    for (let i = 0; i < t.centik; i++) {
      const a = -90 + (i * 360) / t.centik;
      const m = ((a % 360) + 360) % 360;
      if (amblem && m > 20 && m < 70) continue;
      const x = c + ri * Math.cos((a * Math.PI) / 180), y = c + ri * Math.sin((a * Math.PI) / 180);
      centikler.push(<rect key={i} x={x - k / 2} y={y - k / 2} width={k} height={k} rx={k * 0.22} fill={F} stroke="#fff" strokeWidth={Math.max(0.8, olc)} transform={`rotate(${a + 45} ${x} ${y})`} />);
    }
  }
  const d = Math.max(14, S * 0.42);
  const ea = R - d * 0.18;
  const ex = c + ea * Math.SQRT1_2, ey = c + ea * Math.SQRT1_2;
  const dr = Math.max(4.5, S * 0.13);
  const da = R - dr * 0.55;
  return (
    <span className="cerceve-avatar" style={{ width: S, height: S }} aria-hidden="true">
      <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} focusable="false">
        <defs><Gradyan id={id} tur={tur} /></defs>
        {tur === 'efsane' && <circle cx={c} cy={c} r={R + 1.5 * olc} fill="#F7B23B" opacity=".16" />}
        {t.cift && <circle cx={c} cy={c} r={R - 0.5 * olc} fill="none" stroke={F} strokeWidth={olc} opacity=".55" />}
        <circle cx={c} cy={c} r={ri} fill="none" stroke={F} strokeWidth={w} />
        <circle cx={c} cy={c} r={ic} fill={renk} />
        <text x={c} y={c + ic * 0.36} textAnchor="middle" fontWeight="600" fontSize={ic * 0.95} fill="#fff" fontFamily="inherit"><Ç>{harf}</Ç></text>
        <Ç>{centikler}</Ç>
        {amblem && <g transform={`translate(${ex - d / 2} ${ey - d / 2}) scale(${d / 24})`}><AmblemIc tur={tur} F={F} /></g>}
        {durum && <circle cx={c + da * Math.SQRT1_2} cy={c - da * Math.SQRT1_2} r={dr} fill={DURUM_RENK[durum]} stroke="#fff" strokeWidth={Math.max(1.6, S * 0.045)} />}
      </svg>
    </span>
  );
}
