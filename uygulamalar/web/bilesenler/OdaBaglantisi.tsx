'use client';
/** Oda ekranının sunucuyla bağlantısı: durum sorgulama (2 sn), geri sayım, ilerleme ve canlı puan bildirimi */
import { useEffect, useRef, useState } from 'react';
import type { OdaDurumu } from '../sunucu/oda.ts';

export function useOda(kod: string | undefined, dogru: number, hata: number, puan: number) {
  const [durum, setDurum] = useState<OdaDurumu | null>(null);
  const [baslangicYerel, setBaslangicYerel] = useState<number | null>(null);
  const [simdi, setSimdi] = useState(() => Date.now());
  const [hataMesaji, setHataMesaji] = useState<string | null>(null);

  useEffect(() => {
    if (!kod) return;
    let iptal = false;
    let z: ReturnType<typeof setTimeout>;
    const sor = async () => {
      try {
        const r = await fetch(`/api/oda/${kod}`, { cache: 'no-store' });
        const v = await r.json();
        if (iptal) return;
        if (!r.ok) setHataMesaji(v.hata ?? 'Oda bilgisi alınamadı.');
        else {
          setHataMesaji(null); setDurum(v);
          if (v.baslamayaKalanMs !== null) setBaslangicYerel(Date.now() + v.baslamayaKalanMs);
          if (v.bitti) return;
        }
      } catch { if (!iptal) setHataMesaji('Bağlantı koptu, yeniden deneniyor…'); }
      if (!iptal) z = setTimeout(sor, document.hidden ? 5000 : 2000);
    };
    void sor();
    return () => { iptal = true; clearTimeout(z); };
  }, [kod]);

  useEffect(() => {
    if (!kod) return;
    const t = setInterval(() => setSimdi(Date.now()), 250);
    return () => clearInterval(t);
  }, [kod]);

  const son = useRef('');
  useEffect(() => {
    if (!kod || !durum || durum.durum !== 'basladi' || durum.bitti) return;
    const anahtar = `${dogru}/${hata}/${puan}`;
    if (anahtar === son.current) return;
    const t = setTimeout(() => {
      son.current = anahtar;
      void fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: 'ilerleme', dogru, hata, puan }) }).catch(() => { son.current = ''; });
    }, 700);
    return () => clearTimeout(t);
  }, [kod, durum, dogru, hata, puan]);

  const kalanMs = baslangicYerel === null ? Infinity : baslangicYerel - simdi;
  return { durum, baslangicYerel, kalanSaniye: Math.max(0, Math.ceil(kalanMs / 1000)), basladi: kalanMs <= 0, hata: hataMesaji };
}
