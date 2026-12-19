'use client';
/** Sayfanın dili ve sözlüğü (istemci bileşenleri için); bağlantıları dile çeviren Bag */
import Link from 'next/link';
import { createContext, useContext, useMemo, type ComponentProps, type ReactNode } from 'react';
import type { Dil } from '../lib/dil/ayar.ts';
import { cevirici, type Cevirici, type Sozluk } from '../lib/dil/cevir.ts';
import { yerelAdres } from '../lib/dil/yollar.ts';

const tr = cevirici(null);
const Baglam = createContext<{ dil: Dil; ç: Cevirici }>({ dil: 'tr', ç: tr });

export function DilSaglayici({ dil, sozluk, children }: { dil: Dil; sozluk: Sozluk | null; children: ReactNode }) {
  const v = useMemo(() => ({ dil, ç: cevirici(sozluk) }), [dil, sozluk]);
  return <Baglam.Provider value={v}>{children}</Baglam.Provider>;
}

export const useDil = () => useContext(Baglam).dil;
export const useÇ = () => useContext(Baglam).ç;
/** Türkçe adresi sayfanın diline çevirir: const yerel = useYerel(); router.push(yerel('/profil')) */
export function useYerel() {
  const dil = useDil();
  return (href: string) => yerelAdres(dil, href);
}

/** Metni çevirir; metin olmayan içerik (sayı, öğe) olduğu gibi geçer */
export function Ç({ children }: { children?: ReactNode }) {
  const ç = useÇ();
  return <>{typeof children === 'string' ? ç(children) : children}</>;
}

/** next/link; Türkçe adresi sayfanın dilindeki karşılığına çevirir */
export function Bag(p: ComponentProps<typeof Link>) {
  const dil = useDil();
  const href = typeof p.href === 'string' ? yerelAdres(dil, p.href) : p.href;
  return <Link {...p} href={href} />;
}
