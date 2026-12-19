'use client';
import { Ç, useÇ } from './Dil.tsx';
import { useCallback, useEffect, useState } from 'react';
import { Bag as Link } from './Dil.tsx';
import { SEVIYE, type SeviyeId } from '../lib/seviye.ts';
import { GozSimge } from './IzleTahta.tsx';

interface Mac { kod: string; seviye: SeviyeId; dakika: number; izleyen: number; oyuncular: { rumuz: string; yuzde: number; bitti: boolean }[] }

/** "Şu an oynananlar": oyuncuların izin verdiği, süren maçlar. Liste boşsa bölüm hiç görünmez.
 *  Engellediğin ya da seni engelleyen birinin maçı burada çıkmaz (sunucu süzer). */
export function CanliMaclar() {
  const ç = useÇ();
  const [maclar, setMaclar] = useState<Mac[]>([]);
  const [hepsi, setHepsi] = useState(false);

  const yenile = useCallback(async () => {
    const r = await fetch('/api/oda/canli', { cache: 'no-store' }).then((x) => x.json()).catch(() => null) as { maclar?: Mac[] } | null;
    if (r?.maclar) setMaclar(r.maclar);
  }, []);
  useEffect(() => {
    void yenile();
    const t = setInterval(() => { if (document.visibilityState === 'visible') void yenile(); }, 8000);
    return () => clearInterval(t);
  }, [yenile]);

  if (!maclar.length) return null;
  const gorunen = hepsi ? maclar : maclar.slice(0, 3);
  return (
    <section className="canli-maclar" aria-label={ç('Şu an oynananlar')}>
      <h2><Ç>Şu an oynananlar</Ç></h2>
      <p className="canli-alt"><Ç>Oyuncuların izin verdiği maçlar. İzleyen yazamaz, karışamaz.</Ç></p>
      <ul>
        {gorunen.map((m) => (
          <li key={m.kod} className="canli-mac">
            <div className="canli-ust">
              <span className="canli-etiket"><Ç>Canlı</Ç></span>
              <span className="canli-bilgi"><Ç>{SEVIYE[m.seviye].ad}</Ç> · <Ç>{m.oyuncular.length}</Ç> <Ç>kişi ·</Ç> <Ç>{m.dakika}</Ç> dk</span>
              {m.izleyen > 0 && <span className="canli-izleyen"><GozSimge boyut={15} /><Ç>{m.izleyen}</Ç></span>}
            </div>
            <div className="canli-govde">
              <ul className="canli-oyuncular">
                {m.oyuncular.slice(0, 4).map((o) => (
                  <li key={o.rumuz}>
                    <span className="canli-ad">{o.rumuz}</span>
                    <span className="canli-cubuk" aria-hidden="true"><i style={{ width: `${o.yuzde}%` }} /></span>
                    <span className="canli-yuzde sayi">{o.bitti ? 'Bitti' : `%${o.yuzde}`}</span>
                  </li>
                ))}
                {m.oyuncular.length > 4 && <li className="canli-fazla">+{m.oyuncular.length - 4} <Ç>kişi</Ç></li>}
              </ul>
              <Link href={`/arkadasinla-sudoku-oyna/${m.kod}/izle`} className="masalar-dugme"><Ç>İzle</Ç></Link>
            </div>
          </li>
        ))}
      </ul>
      {maclar.length > 3 && !hepsi && <button type="button" className="canli-daha" onClick={() => setHepsi(true)}><Ç>Daha fazla göster</Ç></button>}
    </section>
  );
}
