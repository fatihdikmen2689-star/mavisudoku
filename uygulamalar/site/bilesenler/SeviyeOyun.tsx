'use client';
import { useDil } from './Dil.tsx';
import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Oyun } from './Oyun.tsx';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol } from '../lib/dil/yollar.ts';
import type { Dil } from '../lib/dil/ayar.ts';
import { kayitOku } from '../lib/kayit.ts';
import { rastgeleNo } from '../lib/seviye.ts';
import { numaraliBulmaca, type OyunBulmacasi } from '../sunucu/bulmaca.ts';

/** Bu cihazda çözülmemiş, aynı seviyede rastgele bir numaralı bulmaca (üretim tohumlu: sunucudakiyle aynı bulmaca) */
function cozulmemisBulmaca(b: OyunBulmacasi): OyunBulmacasi {
  let son: OyunBulmacasi | null = null;
  for (let k = 0; k < 20; k++) {
    const yeni = numaraliBulmaca(rastgeleNo(b.seviye));
    if (!yeni) continue;
    son = yeni;
    if (!kayitOku(yeni.kimlik)?.bitti) return yeni;
  }
  return son ?? b;
}

/**
 * Seviye sayfası, ana sayfa ve numaralı bulmaca oyunu. Çözülmüş bulmaca ekranda kalmaz:
 * sonuç penceresi kapanınca ya da çözülmüş bulmacanın sayfasına geri gelinince yerine
 * aynı seviyede yeni bir bulmaca açılır. Numaralı bulmaca sayfasında (adresle) adres de yeni numaraya geçer.
 */
export function SeviyeOyun({ ilk, dil: dilVerilen, adresle = false, panelUst, yanKart }: { ilk: OyunBulmacasi; dil?: Dil; adresle?: boolean; panelUst?: ReactNode; yanKart?: ReactNode }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const router = useRouter();
  const [b, setB] = useState(ilk);
  const yenisiniAc = () => {
    const yeni = cozulmemisBulmaca(b);
    if (yeni.kimlik === b.kimlik) return;
    setB(yeni);
    if (adresle) router.replace(yol(dil, { tur: 'bulmaca', no: yeni.no }), { scroll: false });
  };
  // Sayfaya geri gelindi ve bu bulmaca daha önce çözülmüş: yenisini aç.
  // useEffect (useLayoutEffect değil): önce Oyun kendi kaydını yükler, sunucuya ulaşmamış sonucu varsa yeniden gönderir.
  useEffect(() => {
    if (kayitOku(ilk.kimlik)?.bitti) yenisiniAc();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ilk.kimlik]);

  const baslik = dil === 'tr' ? b.baslik : arayuz(dil).oyun.bulmacaBasligi(b.no);
  return <Oyun key={b.kimlik} kimlik={b.kimlik} baslik={baslik} seviye={b.seviye} bulmaca={b.bulmaca} cozum={b.cozum} dil={dil} sonucKapandi={yenisiniAc} panelUst={panelUst} yanKart={yanKart} />;
}
