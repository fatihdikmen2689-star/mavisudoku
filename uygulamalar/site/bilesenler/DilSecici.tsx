// Dil bağlantıları düz <a>: dil değişince sayfa baştan yüklenir (düzen, html lang ve sözlük dile bağlı; istemci geçişinde yenilenmez)
'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol } from '../lib/dil/yollar.ts';
import { ACIK_DILLER, DIL, SECICI_SIRASI, type Dil } from '../lib/dil/ayar.ts';

const DILLER: Dil[] = SECICI_SIRASI.filter((d) => d === 'tr' || (ACIK_DILLER as Dil[]).includes(d));
const kisaltma = (d: Dil) => d.toUpperCase();

/** Her dilin hedefi: sayfanın o dildeki karşılığı (head'deki hreflang bağlantılarından), yoksa o dilin ana sayfası */
function useDilAdresleri(dil: Dil): Record<Dil, string> {
  const yolAdi = usePathname() ?? '/';
  const ana = () => Object.fromEntries(DILLER.map((d) => [d, d === dil ? yolAdi : yol(d, { tur: 'ana' })])) as Record<Dil, string>;
  const [adresler, setAdresler] = useState<Record<Dil, string>>(ana);
  useEffect(() => {
    const oku = () => {
      const sonuc = ana();
      for (const l of document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')) {
        const d = DILLER.find((x) => DIL[x].hreflang.toLowerCase() === (l.getAttribute('hreflang') ?? '').toLowerCase());
        if (!d || d === dil) continue;
        try { const u = new URL(l.href, location.href); sonuc[d] = u.pathname + u.search; } catch { /* geçersiz adres: ana sayfa kalır */ }
      }
      setAdresler(sonuc);
    };
    oku();
    // Sayfa geçişinde Next.js head'i biraz sonra günceller
    const z = setTimeout(oku, 300);
    return () => clearTimeout(z);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [yolAdi, dil]);
  return adresler;
}

const Dunya = () => (
  <svg className="dunya" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10" cy="10" r="7.6" /><ellipse cx="10" cy="10" rx="3.4" ry="7.6" /><path d="M2.6 7.6h14.8M2.6 12.4h14.8" /></svg>
);
const Tik = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.4l2.6 2.6L11 4.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** Bilgisayarda üst menüde dünya simgesi; basınca diller kendi adlarıyla açılır */
export function DilSecici({ dil }: { dil: Dil }) {
  const adresler = useDilAdresleri(dil);
  const yolAdi = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  const baslik = arayuz(dil).alt.diller;
  useEffect(() => { if (ref.current) ref.current.open = false; }, [yolAdi]);
  useEffect(() => {
    const kapat = (e: Event) => {
      const d = ref.current;
      if (!d?.open) return;
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !d.contains(e.target as Node)) d.open = false;
    };
    document.addEventListener('pointerdown', kapat);
    document.addEventListener('keydown', kapat);
    return () => { document.removeEventListener('pointerdown', kapat); document.removeEventListener('keydown', kapat); };
  }, []);
  return (
    <details className="dil-ac" ref={ref}>
      <summary aria-label={`${baslik}: ${DIL[dil].ad}`}><Dunya /><span>{kisaltma(dil)}</span></summary>
      <nav className="dil-panel" aria-label={baslik}>
        <p className="dil-baslik" aria-hidden="true">{baslik}</p>
        {DILLER.map((d) => (
          <a key={d} href={adresler[d]} hrefLang={DIL[d].hreflang} lang={DIL[d].hreflang} aria-current={d === dil ? 'true' : undefined}>
            <span>{DIL[d].ad}</span>{d === dil && <Tik />}
          </a>
        ))}
      </nav>
    </details>
  );
}

/** Telefon menüsünün altında dil düğmeleri */
export function DilDugmeleri({ dil }: { dil: Dil }) {
  const adresler = useDilAdresleri(dil);
  const baslik = arayuz(dil).alt.diller;
  return (
    <div className="menu-diller">
      <p className="dil-baslik"><Dunya />{baslik}</p>
      <div className="menu-dil-liste">
        {DILLER.map((d) => (
          <a key={d} href={adresler[d]} className="dil-cip" hrefLang={DIL[d].hreflang} lang={DIL[d].hreflang} aria-current={d === dil ? 'true' : undefined}>{DIL[d].ad}</a>
        ))}
      </div>
    </div>
  );
}
