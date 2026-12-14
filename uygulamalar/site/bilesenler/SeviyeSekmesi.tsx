import Link from 'next/link';
import { SEVIYE, type SeviyeId, oynaYolu } from '../lib/seviye.ts';

const BUYUK: SeviyeId[] = ['kolay', 'orta', 'zor', 'uzman', 'usta', 'ekstrem'];
const MINI: SeviyeId[] = ['mini4', 'mini6', 'kolay'];

/** Seviye sekmeleri: 6 seviye (mini oyunlarda 4×4, 6×6, Kolay). Telefonda kaydırma yok: 3 + 3. */
export function SeviyeSekmesi({ aktif }: { aktif?: SeviyeId }) {
  const liste = aktif === 'mini4' || aktif === 'mini6' ? MINI : BUYUK;
  return (
    <nav aria-label="Seviye" className={`seviye-sekme seviyeler n${liste.length}`}>
      {liste.map((s) => (
        <Link key={s} href={oynaYolu(s)} aria-current={s === aktif ? 'page' : undefined}>
          {s === 'mini4' ? '4×4' : s === 'mini6' ? '6×6' : SEVIYE[s].ad}
        </Link>
      ))}
    </nav>
  );
}
