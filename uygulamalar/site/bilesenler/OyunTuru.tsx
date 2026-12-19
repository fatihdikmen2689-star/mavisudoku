import { Ç } from './Dil.tsx';
import { cevirmen } from '../sunucu/dil.ts';
import { dilAl } from '../sunucu/dil.ts';
import { Bag as Link } from './Dil.tsx';
import { KayanSecici } from './KayanSecici.tsx';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol } from '../lib/dil/yollar.ts';
import type { Dil } from '../lib/dil/ayar.ts';

export type Tur = 'cocuk' | 'normal' | 'kazik';

/** Oyun türü seçici: Çocuk (4×4, 6×6) | Normal | Kazık. Yalnızca sayfalar arası bağlantı. Kazık şimdilik yalnız Türkçe. */
export async function OyunTuru({ aktif, dil: dilVerilen }: { aktif: Tur; dil?: Dil }) {
  const ç = await cevirmen();
  const dil = dilVerilen ?? await dilAl();
  const t = arayuz(dil).tur;
  const turler: [Tur, string, string][] = [
    ['cocuk', t.cocuk, yol(dil, { tur: 'seviye', seviye: 'mini4' })],
    ['normal', t.normal, yol(dil, { tur: 'seviye', seviye: 'kolay' })],
    ...(dil === 'tr' ? [['kazik', t.kazik, '/kazik-sudoku-oyna'] as [Tur, string, string]] : []),
  ];
  return (
    <KayanSecici ad={dil === 'tr' ? 'tur' : 'tur-2'} etiket={t.etiket} sinif={ç('segment segment-tur{0}', turler.length === 2 ? ' n2' : '')}>
      {turler.map(([k, ad, href]) => (
        <Link key={k} href={href} aria-current={k === aktif ? 'page' : undefined}><Ç>{ad}</Ç></Link>
      ))}
    </KayanSecici>
  );
}
