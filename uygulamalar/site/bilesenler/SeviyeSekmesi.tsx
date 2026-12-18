import Link from 'next/link';
import { SEVIYE, type SeviyeId, oynaYolu } from '../lib/seviye.ts';
import { KayanSecici } from './KayanSecici.tsx';
import { OyunTuru } from './OyunTuru.tsx';

const BUYUK: SeviyeId[] = ['kolay', 'orta', 'zor', 'uzman', 'usta', 'ekstrem'];
const MINI: SeviyeId[] = ['mini4', 'mini6'];

/** Üstte oyun türü (Çocuk | Normal | Kazık), altında seviyeler: Normal'de 6 seviye, Çocuk'ta 4×4 ve 6×6. */
export function SeviyeSekmesi({ aktif }: { aktif?: SeviyeId }) {
  const cocuk = aktif === 'mini4' || aktif === 'mini6';
  const liste = cocuk ? MINI : BUYUK;
  return (
    <div className="secici-grup">
      <OyunTuru aktif={cocuk ? 'cocuk' : 'normal'} />
      <KayanSecici ad={cocuk ? 'seviye-cocuk' : 'seviye'} etiket="Seviye" sinif={`segment segment-seviye seviyeler n${liste.length}`}>
        {liste.map((s) => (
          <Link key={s} href={oynaYolu(s)} aria-current={s === aktif ? 'page' : undefined}>
            {s === 'mini4' ? '4×4' : s === 'mini6' ? '6×6' : SEVIYE[s].ad}
          </Link>
        ))}
      </KayanSecici>
    </div>
  );
}
