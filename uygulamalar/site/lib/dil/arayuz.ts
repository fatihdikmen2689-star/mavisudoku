/** Dile göre arayüz metinleri (istemci bileşenleri de kullanır) */
import type { Dil } from './ayar.ts';
import { TR, type Arayuz } from './arayuz/tr.ts';
import { ES } from './arayuz/es.ts';

export type { Arayuz };
const TUMU: Partial<Record<Dil, Arayuz>> = { tr: TR, es: ES };
export const arayuz = (dil: Dil = 'tr'): Arayuz => TUMU[dil] ?? TR;
