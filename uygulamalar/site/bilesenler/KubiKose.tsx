'use client';
/**
 * Robot Kübi: çocuk modunun (Mini 4×4 / 6×6) maskotu. Yalnızca görünüş; oyunun
 * işleyişine dokunmaz. Oyun durumuna göre poz ve kısa bir konuşma balonu seçer.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';

export type KubiPoz = 'wave' | 'joy' | 'hint' | 'idle' | 'think' | 'oops' | 'sleep' | 'point';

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
}

const POZLAR: KubiPoz[] = ['wave', 'joy', 'hint', 'idle', 'think', 'oops', 'sleep', 'point'];
const OLMADI_MS = 2600;
const DUSUN_MS = 25000;

/** Durumdan poz ve balon metnini seçer */
export function kubiSec(d: KubiDurum, olmadi: boolean, dusunuyor: boolean): { poz: KubiPoz; bas: string; metin: string } {
  if (d.bitti) return { poz: 'joy', bas: 'Harikasın!', metin: 'Bulmacayı çözdün.' };
  if (d.hakBitti) return { poz: 'oops', bas: 'Olmadı!', metin: 'Bir daha deneyelim mi?' };
  if (d.duraklat) return { poz: 'sleep', bas: 'Mola verdik.', metin: 'Devam edince uyanırım.' };
  if (d.ipucuAcik) return { poz: 'hint', bas: 'İpucu zamanı!', metin: 'Mavi kutulara bak.' };
  if (olmadi) return { poz: 'oops', bas: 'Hımm, o olmadı.', metin: 'Bir daha dene!' };
  if (d.kalan >= d.bosSayisi) return { poz: 'wave', bas: 'Merhaba, ben Kübi!', metin: d.resim ? 'Her satıra, sütuna ve kutuya her meyveden bir tane koy.' : `Her satıra, sütuna ve kutuya 1–${d.n} birer kez yaz.` };
  if (dusunuyor) return { poz: 'think', bas: 'Biraz düşünelim…', metin: d.resim ? 'Hangi kutuya tek meyve sığıyor?' : 'Hangi kutuya tek rakam sığıyor?' };
  if (d.kalan <= 3) return { poz: 'point', bas: 'Az kaldı!', metin: `${d.kalan} kutu kaldı.` };
  return { poz: 'idle', bas: 'Süper gidiyorsun!', metin: `${d.kalan} boş kutu kaldı.` };
}

export function KubiKose({ durum, cesit, ek }: { durum: KubiDurum; cesit: 'kose' | 'serit'; ek?: ReactNode }) {
  const [olmadi, setOlmadi] = useState(false);
  // Pozlar değişince beklemesin diye resimleri önceden yükle
  useEffect(() => {
    for (const p of POZLAR) { const r = new Image(); r.src = `/maskot/kubi-${p}.webp`; }
  }, []);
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

  const { poz, bas, metin } = kubiSec(durum, olmadi, dusunuyor);
  return (
    <div className={`kubi kubi-${cesit}`} data-poz={poz}>
      <div className="kubi-balon"><b aria-hidden="true">{bas}</b><span aria-hidden="true">{metin}</span>{cesit === 'kose' && ek}</div>
      {cesit === 'serit' && ek}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={poz} className="kubi-resim" src={`/maskot/kubi-${poz}.webp`} alt="" width={120} height={160} decoding="async" />
    </div>
  );
}

/** Çözdün penceresinde zıplayan sevinçli Kübi */
export function KubiSevinc() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="kubi-sevinc" src="/maskot/kubi-joy.webp" alt="" aria-hidden="true" width={154} height={144} decoding="async" />
  );
}
