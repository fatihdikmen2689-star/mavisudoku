'use client';
import { createContext, useContext } from 'react';
import { sozluk } from '../lib/ceviri.ts';
import { VARSAYILAN_DIL, dilliYol, type Dil } from '../lib/dil.ts';

const DilBaglami = createContext<Dil>(VARSAYILAN_DIL);

/** Kök düzende sarar; istemci bileşenleri useCeviri() ile dili ve sözlüğü alır */
export function DilSaglayici({ dil, children }: { dil: Dil; children: React.ReactNode }) {
  return <DilBaglami.Provider value={dil}>{children}</DilBaglami.Provider>;
}

export function useCeviri() {
  const dil = useContext(DilBaglami);
  return { dil, t: sozluk(dil), yol: (y: string) => dilliYol(dil, y) };
}
