'use client';
import { useDil } from './Dil.tsx';
import { useLayoutEffect, useState } from 'react';
import { Oyun } from './Oyun.tsx';
import { SeviyeOyun } from './SeviyeOyun.tsx';
import { arayuz } from '../lib/dil/arayuz.ts';
import type { Dil } from '../lib/dil/ayar.ts';
import { kayitOku } from '../lib/kayit.ts';
import type { OyunBulmacasi } from '../sunucu/bulmaca.ts';

/**
 * Günün sudokusu. Çözülünce bitmiş tahta ekranda kalmaz: sonuç penceresi kapanınca
 * (ya da sayfa yeniden açılınca) yerine aynı seviyede yeni bir bulmaca gelir.
 * Sıralama kaydı oyun bittiği an gönderilir; pencereyi kapatmak gerekmez.
 */
export function GunlukOyun({ gunun, sonraki, dil: dilVerilen }: { gunun: OyunBulmacasi; sonraki: OyunBulmacasi; dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const a = arayuz(dil);
  const [cozuldu, setCozuldu] = useState(false);
  useLayoutEffect(() => { if (kayitOku(gunun.kimlik)?.bitti) setCozuldu(true); }, [gunun.kimlik]);

  if (!cozuldu) {
    return <Oyun key={gunun.kimlik} kimlik={gunun.kimlik} baslik={`#${gunun.no}`} seviye={gunun.seviye} bulmaca={gunun.bulmaca} cozum={gunun.cozum} gunluk dil={dil} sonucKapandi={() => setCozuldu(true)} />;
  }
  return (
    <>
      <p className="kucuk gunluk-tamam" role="status">{a.oyun.gunlukTamam(a.seviye[sonraki.seviye].ad)}</p>
      <SeviyeOyun key={sonraki.kimlik} ilk={sonraki} dil={dil} />
    </>
  );
}
