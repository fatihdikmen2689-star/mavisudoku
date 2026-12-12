/** Kazık sudoku bulmacaları: üretimi birkaç yüz milisaniye sürebildiği için bellekte saklanır */
import { kazikUret, type KazikBulmaca, type KazikSeviye } from '@mavisudoku/motor';
import { gunAnahtari, gununTohumu } from '../lib/tarih.ts';

const onbellek = new Map<string, KazikBulmaca>();

export function kazikBulmacasi(tohum: number, seviye: KazikSeviye): KazikBulmaca {
  const anahtar = `${seviye}:${tohum}`;
  const var_ = onbellek.get(anahtar);
  if (var_) return var_;
  const b = kazikUret(tohum, seviye);
  if (onbellek.size >= 300) onbellek.delete(onbellek.keys().next().value!);
  onbellek.set(anahtar, b);
  return b;
}

/** Günün kazık sudokusu: herkes için aynı, her gece yarısı (TSİ) değişir */
export const gununKazikTohumu = (anahtar = gunAnahtari()) => (gununTohumu('kazik:' + anahtar) % 2 ** 31) + 1;
