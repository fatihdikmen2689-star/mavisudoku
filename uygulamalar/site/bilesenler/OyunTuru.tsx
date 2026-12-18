import Link from 'next/link';
import { KayanSecici } from './KayanSecici.tsx';

export type Tur = 'cocuk' | 'normal' | 'kazik';

const TURLER: [Tur, string, string][] = [
  ['cocuk', 'Çocuk', '/4x4-sudoku-oyna'],
  ['normal', 'Normal', '/kolay-sudoku-oyna'],
  ['kazik', 'Kazık', '/kazik-sudoku-oyna'],
];

/** Oyun türü seçici: Çocuk (4×4, 6×6) | Normal | Kazık. Yalnızca sayfalar arası bağlantı. */
export function OyunTuru({ aktif }: { aktif: Tur }) {
  return (
    <KayanSecici ad="tur" etiket="Oyun türü" sinif="segment segment-tur">
      {TURLER.map(([t, ad, href]) => (
        <Link key={t} href={href} aria-current={t === aktif ? 'page' : undefined}>{ad}</Link>
      ))}
    </KayanSecici>
  );
}
