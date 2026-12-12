/** Kazık sudoku bulmacaları: üretimi birkaç yüz milisaniye sürdüğü için sunucu belleğinde saklanır */
import { kazikUret, type KazikBulmaca, type KazikSeviye } from '@mavisudoku/motor';
import { gununTohumu } from './yazdir.ts';

const onbellek = new Map<string, KazikBulmaca>();
const EN_FAZLA = 300;

export function kazikBulmacasi(tohum: number, seviye: KazikSeviye): KazikBulmaca {
  const anahtar = `${seviye}:${tohum}`;
  const var_ = onbellek.get(anahtar);
  if (var_) return var_;
  const b = kazikUret(tohum, seviye);
  if (onbellek.size >= EN_FAZLA) onbellek.delete(onbellek.keys().next().value!);
  onbellek.set(anahtar, b);
  return b;
}

/** Günün kazık sudokusu: herkes için aynı (İstanbul saatiyle her gün değişir) */
export const gununKazikTohumu = (tarih = new Date()) => (gununTohumu(tarih) * 31 + 5) % 2 ** 31;
