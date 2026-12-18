import Link from 'next/link';
import { KayanSecici } from './KayanSecici.tsx';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol } from '../lib/dil/yollar.ts';
import type { Dil } from '../lib/dil/ayar.ts';

export type Tur = 'cocuk' | 'normal' | 'kazik';

/** Oyun türü seçici: Çocuk (4×4, 6×6) | Normal | Kazık. Yalnızca sayfalar arası bağlantı. Kazık şimdilik yalnız Türkçe. */
export function OyunTuru({ aktif, dil = 'tr' }: { aktif: Tur; dil?: Dil }) {
  const t = arayuz(dil).tur;
  const turler: [Tur, string, string][] = [
    ['cocuk', t.cocuk, yol(dil, { tur: 'seviye', seviye: 'mini4' })],
    ['normal', t.normal, yol(dil, { tur: 'seviye', seviye: 'kolay' })],
    ...(dil === 'tr' ? [['kazik', t.kazik, '/kazik-sudoku-oyna'] as [Tur, string, string]] : []),
  ];
  return (
    <KayanSecici ad={dil === 'tr' ? 'tur' : 'tur-2'} etiket={t.etiket} sinif={`segment segment-tur${turler.length === 2 ? ' n2' : ''}`}>
      {turler.map(([k, ad, href]) => (
        <Link key={k} href={href} aria-current={k === aktif ? 'page' : undefined}>{ad}</Link>
      ))}
    </KayanSecici>
  );
}
