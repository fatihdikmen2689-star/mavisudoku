import Link from 'next/link';
import type { SeviyeId } from '../lib/seviye.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol } from '../lib/dil/yollar.ts';
import type { Dil } from '../lib/dil/ayar.ts';

const BUYUK: SeviyeId[] = ['kolay', 'orta', 'zor', 'uzman', 'usta', 'ekstrem'];
const MINI: SeviyeId[] = ['mini4', 'mini6', 'kolay'];

/** Seviye sekmeleri: 6 seviye (mini oyunlarda 4×4, 6×6, Kolay). Telefonda kaydırma yok: 3 + 3. */
export function SeviyeSekmesi({ aktif, dil = 'tr' }: { aktif?: SeviyeId; dil?: Dil }) {
  const SEVIYE = arayuz(dil).seviye;
  const liste = aktif === 'mini4' || aktif === 'mini6' ? MINI : BUYUK;
  return (
    <nav aria-label={arayuz(dil).oyun.seviye} className={`seviye-sekme seviyeler n${liste.length}`}>
      {liste.map((s) => (
        <Link key={s} href={yol(dil, { tur: 'seviye', seviye: s })} aria-current={s === aktif ? 'page' : undefined}>
          {s === 'mini4' ? '4×4' : s === 'mini6' ? '6×6' : SEVIYE[s].ad}
        </Link>
      ))}
    </nav>
  );
}
