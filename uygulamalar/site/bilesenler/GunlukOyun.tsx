'use client';
import { useLayoutEffect, useState } from 'react';
import { Oyun } from './Oyun.tsx';
import { SEVIYE } from '../lib/seviye.ts';
import { kayitOku } from '../lib/kayit.ts';
import type { OyunBulmacasi } from '../sunucu/bulmaca.ts';

/**
 * Günün sudokusu. Çözülünce bitmiş tahta ekranda kalmaz: sonuç penceresi kapanınca
 * (ya da sayfa yeniden açılınca) yerine aynı seviyede yeni bir bulmaca gelir.
 * Sıralama kaydı oyun bittiği an gönderilir; pencereyi kapatmak gerekmez.
 */
export function GunlukOyun({ gunun, sonraki }: { gunun: OyunBulmacasi; sonraki: OyunBulmacasi }) {
  const [cozuldu, setCozuldu] = useState(false);
  useLayoutEffect(() => { if (kayitOku(gunun.kimlik)?.bitti) setCozuldu(true); }, [gunun.kimlik]);

  if (!cozuldu) {
    return <Oyun key={gunun.kimlik} kimlik={gunun.kimlik} baslik={`#${gunun.no}`} seviye={gunun.seviye} bulmaca={gunun.bulmaca} cozum={gunun.cozum} gunluk sonucKapandi={() => setCozuldu(true)} />;
  }
  return (
    <>
      <p className="kucuk gunluk-tamam" role="status">Günün sudokusunu çözdün. Yeni bir {SEVIYE[sonraki.seviye].ad} bulmaca açıldı.</p>
      <Oyun key={sonraki.kimlik} kimlik={sonraki.kimlik} baslik={sonraki.baslik} seviye={sonraki.seviye} bulmaca={sonraki.bulmaca} cozum={sonraki.cozum} />
    </>
  );
}
