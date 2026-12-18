import type { YabanciDil } from '../../../lib/dil/ayar.ts';
import type { Icerik } from '../../../lib/dil/icerik.ts';
import { yol, type Sayfa } from '../../../lib/dil/yollar.ts';
import { DIL } from '../../../lib/dil/ayar.ts';
import { gunAnahtari } from '../../../lib/tarih.ts';

export interface SayfaProps { dil: YabanciDil; c: Icerik }
/** Dilin kendi günü (günün sudokusu ve seviye bulmacaları o ülkenin gece yarısında değişir) */
export const dilGunu = (dil: YabanciDil) => gunAnahtari(new Date(), DIL[dil].tz);
export const y = (dil: YabanciDil, s: Sayfa) => yol(dil, s);
