'use client';
import { Ç } from './Dil.tsx';
import { useDil } from './Dil.tsx';
/**
 * Robot Kübi: çocuk modunun (Mini 4×4 / 6×6) maskotu. Yalnızca görünüş; oyunun
 * işleyişine dokunmaz. Oyun durumuna göre poz ve kısa bir konuşma balonu seçer.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Dil } from '../lib/dil/ayar.ts';
import { kubiMetni } from '../lib/dil/kubi.ts';
import type { KostumId } from '../lib/album.ts';

/** Kübi resminin yolu (albümden kazanılan kostümle ya da kostümsüz) */
const resimYolu = (poz: string, kostum?: KostumId | null) => (kostum ? `/maskot/kubi-${kostum}-${poz === 'elma' ? 'wave' : poz}.webp` : `/maskot/kubi-${poz}.webp`);

export type KubiPoz = 'elma' | 'wave' | 'joy' | 'hint' | 'idle' | 'think' | 'oops' | 'sleep' | 'point';

export interface KubiDurum {
  n: number;
  bitti: boolean;
  hakBitti: boolean;
  duraklat: boolean;
  ipucuAcik: boolean;
  hata: number;
  kalan: number;
  bosSayisi: number;
  hamle: number; // her yazışta değişen sayaç (düşünme süresini sıfırlar)
  /** Resim modu: rakamlar yerine meyveler */
  resim?: boolean;
  /** Resim modu bu cihazda hiç denenmedi: karşılamada Kübi elinde elmayla meyveli oyunu tanıtır */
  tanit?: boolean;
}

const POZLAR: KubiPoz[] = ['wave', 'joy', 'hint', 'idle', 'think', 'oops', 'sleep', 'point'];
const OLMADI_MS = 2600;
const DUSUN_MS = 25000;

/** Durumdan poz ve balon metnini seçer */
export function kubiSec(d: KubiDurum, olmadi: boolean, dusunuyor: boolean, dil: Dil = 'tr'): { poz: KubiPoz; bas: string; metin: string } {
  const m = kubiMetni(dil);
  if (d.bitti) return { poz: 'joy', bas: m.bitti[0], metin: m.bitti[1] };
  if (d.hakBitti) return { poz: 'oops', bas: m.hakBitti[0], metin: m.hakBitti[1] };
  if (d.duraklat) return { poz: 'sleep', bas: m.mola[0], metin: m.mola[1] };
  if (d.ipucuAcik) return { poz: 'hint', bas: m.ipucu[0], metin: m.ipucu[1] };
  if (olmadi) return { poz: 'oops', bas: m.olmadi[0], metin: m.olmadi[1] };
  if (d.kalan >= d.bosSayisi && d.tanit && !d.resim) return { poz: 'elma', bas: m.merhaba, metin: m.tanitim };
  if (d.kalan >= d.bosSayisi) return { poz: 'wave', bas: m.merhaba, metin: d.resim ? m.kuralResim : m.kuralRakam(d.n) };
  if (dusunuyor) return { poz: 'think', bas: m.dusun, metin: d.resim ? m.dusunResim : m.dusunRakam };
  if (d.kalan <= 3) return { poz: 'point', bas: m.azKaldi, metin: m.kaldi(d.kalan) };
  return { poz: 'idle', bas: m.gidiyorsun, metin: m.bosKaldi(d.kalan) };
}

export function KubiKose({ durum, cesit, ek, dil: dilVerilen, kostum }: { durum: KubiDurum; cesit: 'kose' | 'serit'; ek?: ReactNode; dil?: Dil; kostum?: KostumId | null }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const [olmadi, setOlmadi] = useState(false);
  // Pozlar değişince beklemesin diye resimleri önceden yükle
  useEffect(() => {
    for (const p of POZLAR) { const r = new Image(); r.src = resimYolu(p, kostum); }
    if (durum.tanit && !kostum) { const r = new Image(); r.src = resimYolu('elma'); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kostum]);
  const [dusunuyor, setDusunuyor] = useState(false);
  const oncekiHata = useRef(durum.hata);

  // Yanlış rakam: kısa bir "olmadı" pozu
  useEffect(() => {
    if (durum.hata > oncekiHata.current) {
      setOlmadi(true);
      const z = setTimeout(() => setOlmadi(false), OLMADI_MS);
      oncekiHata.current = durum.hata;
      return () => clearTimeout(z);
    }
    oncekiHata.current = durum.hata;
  }, [durum.hata]);

  // Uzun süre hamle yoksa düşünme pozu
  const bekle = durum.bitti || durum.duraklat || durum.hakBitti;
  useEffect(() => {
    setDusunuyor(false);
    if (bekle) return;
    const z = setTimeout(() => setDusunuyor(true), DUSUN_MS);
    return () => clearTimeout(z);
  }, [durum.hamle, bekle]);

  const { poz, bas, metin } = kubiSec(durum, olmadi, dusunuyor, dil);
  return (
    <div className={`kubi kubi-${cesit}`} data-poz={poz}>
      <div className="kubi-balon"><b aria-hidden="true"><Ç>{bas}</Ç></b><span aria-hidden="true"><Ç>{metin}</Ç></span>{cesit === 'kose' && ek}</div>
      {cesit === 'serit' && ek}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={`${kostum ?? ''}${poz}`} className={`kubi-resim${kostum ? ' kubi-kostumlu' : ''}`} src={resimYolu(poz, kostum)} alt="" width={120} height={160} decoding="async" />
    </div>
  );
}

/** Çözdün penceresinde zıplayan sevinçli Kübi */
export function KubiSevinc({ kostum }: { kostum?: KostumId | null }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`kubi-sevinc${kostum ? ' kubi-kostumlu' : ''}`} src={resimYolu('joy', kostum)} alt="" aria-hidden="true" width={154} height={144} decoding="async" />
  );
}
