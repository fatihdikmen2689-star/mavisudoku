'use client';
import { Ç } from './Dil.tsx';
import { trKarsiligi } from '../lib/dil/yollar.ts';
import { useEffect, useState } from 'react';
import { Bag as Link } from './Dil.tsx';
import { usePathname } from 'next/navigation';
import { aktifOdaOku, aktifOdaSil } from '../lib/aktifOda.ts';

interface Aktif { kod: string; bitis: number }
const kodMu = (k: unknown): k is string => typeof k === 'string' && /^[A-Z0-9]{5}$/.test(k);

/** Arkadaşla oynarken sayfadan çıkan oyuncuya sitenin her sayfasında "Karşılaşmaya Dön" şeridi.
 *  Yalnızca bu tarayıcıda süren bir maç ipucu varsa sunucuya sorar; göstermeye sunucudaki oda durumu karar verir.
 *  "Oyundan çık"a basan, bitiren ya da 2 dakikadır odaya dönmeyen için görünmez. Oda sayfasının kendisinde görünmez. */
export function KarsilasmayaDon() {
  const yol = usePathname();
  const odaSayfasi = /^\/arkadasinla-sudoku-oyna\/([A-Za-z0-9]{5})\/?$/.exec(trKarsiligi(yol ?? '/'))?.[1]?.toUpperCase() ?? null;
  const [a, setA] = useState<Aktif | null>(null);
  const [simdi, setSimdi] = useState(() => Date.now());

  useEffect(() => {
    let iptal = false;
    const kontrol = async () => {
      const ipucu = aktifOdaOku();
      if (!ipucu || ipucu === odaSayfasi) { setA(null); return; }
      if (document.visibilityState !== 'visible') return;
      const r = await fetch('/api/oda/aktif', { cache: 'no-store' }).then((x) => (x.ok ? x.json() : null)).catch(() => null) as { oda?: { kod?: unknown; kalanSn?: unknown } | null } | null;
      if (iptal || !r) return;
      const oda = r.oda;
      if (!oda || !kodMu(oda.kod) || typeof oda.kalanSn !== 'number' || oda.kalanSn <= 0) { aktifOdaSil(); setA(null); return; }
      setA({ kod: oda.kod, bitis: Date.now() + oda.kalanSn * 1000 });
      setSimdi(Date.now());
    };
    void kontrol();
    const t = setInterval(() => void kontrol(), 15000);
    const g = () => { if (document.visibilityState === 'visible') void kontrol(); };
    document.addEventListener('visibilitychange', g);
    return () => { iptal = true; clearInterval(t); document.removeEventListener('visibilitychange', g); };
  }, [odaSayfasi]);

  useEffect(() => {
    if (!a) return;
    const t = setInterval(() => setSimdi(Date.now()), 1000);
    return () => clearInterval(t);
  }, [a]);

  if (!a || a.kod === odaSayfasi) return null;
  const kalan = Math.ceil((a.bitis - simdi) / 1000);
  if (kalan <= 0) return null;
  const sure = `${Math.floor(kalan / 60)}:${String(kalan % 60).padStart(2, '0')}`;
  return (
    <div className="karsilasma-don" role="status">
      <div className="karsilasma-don-ic">
        <i className="nabiz" aria-hidden="true" />
        <p>
          <b><Ç>Karşılaşman sürüyor · Oda</Ç> {a.kod}</b>{' '}
          <span className="karsilasma-don-sure"><span className="sayi">{sure}</span> <Ç>içinde dönmezsen oyundan çıkmış sayılırsın.</Ç></span>
        </p>
        <Link href={`/arkadasinla-sudoku-oyna/${a.kod}`} className="dugme dugme-kucuk"><Ç>Karşılaşmaya Dön</Ç></Link>
      </div>
    </div>
  );
}
