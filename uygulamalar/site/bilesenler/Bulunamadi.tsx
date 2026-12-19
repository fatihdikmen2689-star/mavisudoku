'use client';
import { Ç } from './Dil.tsx';
import { useEffect } from 'react';
import { Bag as Link } from './Dil.tsx';
import { usePathname } from 'next/navigation';
import { DIL, acikDilMi } from '../lib/dil/ayar.ts';
import { icerik } from '../lib/dil/icerik.ts';
import { yol } from '../lib/dil/yollar.ts';
import { Logo } from './Logo.tsx';

const TR = { h1: 'Bu kare boş.', metin: 'Aradığın sayfayı bulamadık. Belki taşındı, belki hiç yoktu.', ana: 'Ana sayfa', gunluk: 'Günün sudokusu' };

/** 404: dil adresin ilk parçasından anlaşılır (/es/… İspanyolca), tanınmayanlarda Türkçe */
export function Bulunamadi({ ust = false }: { ust?: boolean }) {
  const ilk = usePathname()?.split('/')[1];
  const dil = acikDilMi(ilk) ? ilk : 'tr';
  const c = dil === 'tr' ? TR : icerik(dil)!.bulunamadi;
  useEffect(() => { if (ust) document.documentElement.lang = DIL[dil].hreflang; }, [dil, ust]);
  return (
    <>
      {ust && <header className="kap" style={{ paddingTop: 22 }}>
        <Link href={yol(dil, { tur: 'ana' })} className="logo" aria-label="MaviSudoku"><Logo boyut={22} />MaviSudoku</Link>
      </header>}
      <main className="kap ortali" style={{ padding: '120px 22px 140px' }}>
        <p className="ust-baslik">404</p>
        <h1 className="dev" style={{ fontSize: 'clamp(40px, 6vw, 64px)' }}><Ç>{c.h1}</Ç></h1>
        <p className="alt-metin" style={{ margin: '16px auto 0', maxWidth: 520 }}><Ç>{c.metin}</Ç></p>
        <div className="dugmeler" style={{ marginTop: 32 }}>
          <Link href={yol(dil, { tur: 'ana' })} className="dugme"><Ç>{c.ana}</Ç></Link>
          <Link href={yol(dil, { tur: 'gunluk' })} className="bag"><Ç>{c.gunluk}</Ç></Link>
        </div>
      </main>
    </>
  );
}
