/** İçerik paketlerindeki metinler: [yazı](hedef) bağlantıya, **yazı** kalına dönüşür */
import Link from 'next/link';
import type { Dil } from '../lib/dil/ayar.ts';
import { yol, type Sayfa } from '../lib/dil/yollar.ts';
import { seviyeMi } from '../lib/seviye.ts';
import { TaktikSekil } from './TaktikSekil.tsx';
import { SEKILLER } from '../lib/icerik/sekiller.ts';
import type { Bolum } from '../lib/dil/icerik/tip.ts';

/** "seviye:kolay", "yazi:tek-aday", "gunluk" … → sayfa */
export function hedefSayfa(h: string): Sayfa {
  const [tur, ek] = h.split(':');
  if (tur === 'seviye' && seviyeMi(ek)) return { tur: 'seviye', seviye: ek };
  if (tur === 'yazi' && ek) return { tur: 'yazi', id: ek };
  if (['ana', 'gunluk', 'kurallar', 'ogren', 'yazdir', 'cocuk', 'gizlilik', 'cerezler'].includes(tur)) return { tur } as Sayfa;
  return { tur: 'ana' };
}
export const hedefYolu = (dil: Dil, h: string) => yol(dil, hedefSayfa(h));

const DESEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

export function Metin({ m, dil }: { m: string; dil: Dil }) {
  const parcalar: React.ReactNode[] = [];
  let son = 0, k = 0;
  for (const e of m.matchAll(DESEN)) {
    if (e.index! > son) parcalar.push(m.slice(son, e.index));
    if (e[1]) parcalar.push(<Link key={k++} href={hedefYolu(dil, e[2])}>{e[1]}</Link>);
    else parcalar.push(<strong key={k++}>{e[3]}</strong>);
    son = e.index! + e[0].length;
  }
  if (son < m.length) parcalar.push(m.slice(son));
  return <>{parcalar}</>;
}

/** Makale bölümü (başlık, paragraflar, liste, tablo, şekil, not) */
export function BolumGoster({ b, dil, ek }: { b: Bolum; dil: Dil; ek?: React.ReactNode }) {
  return (
    <section>
      {b.baslik && <h2 id={b.id}>{b.baslik}</h2>}
      {b.paragraflar?.map((p, j) => <p key={j}><Metin m={p} dil={dil} /></p>)}
      {b.tablo && (
        <table>
          <thead><tr>{b.tablo.basliklar.map((x) => <th key={x}>{x}</th>)}</tr></thead>
          <tbody>{b.tablo.satirlar.map((s, i) => <tr key={i}>{s.map((x, j) => <td key={j}><Metin m={x} dil={dil} /></td>)}</tr>)}</tbody>
        </table>
      )}
      {b.liste && (b.numarali
        ? <ol>{b.liste.map((l, j) => <li key={j}><Metin m={l} dil={dil} /></li>)}</ol>
        : <ul>{b.liste.map((l, j) => <li key={j}><Metin m={l} dil={dil} /></li>)}</ul>)}
      {b.sekil && <TaktikSekil sekil={{ ...SEKILLER[b.sekil], aciklama: b.sekilAciklama ?? '' }} />}
      {b.not && <p className="not"><Metin m={b.not} dil={dil} /></p>}
      {ek}
    </section>
  );
}
