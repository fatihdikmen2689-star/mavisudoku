/** Çok oyunculu oda: sunucu durumunu 2 sn'de bir sorar, geri sayımı tutar, ilerleme ve canlı puanı bildirir */
import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { api, ApiHatasi } from './api.ts';
import type { OdaDurumu } from './tipler.ts';

export const odaAdresi = (kod: string) => `https://mavisudoku.com/oda/${kod}`;

export function useOda(kod: string | undefined, dogru = 0, hata = 0, puan = 0) {
  const [durum, setDurum] = useState<OdaDurumu | null>(null);
  const [baslangic, setBaslangic] = useState<number | null>(null);
  const [simdi, setSimdi] = useState(() => Date.now());
  const [hataMesaji, setHataMesaji] = useState<string | null>(null);

  useEffect(() => {
    if (!kod) return;
    let iptal = false;
    let z: ReturnType<typeof setTimeout>;
    const sor = async () => {
      try {
        const v = await api<OdaDurumu>(`/api/oda/${kod}`);
        if (iptal) return;
        setHataMesaji(null); setDurum(v);
        if (v.baslamayaKalanMs !== null) setBaslangic(Date.now() + v.baslamayaKalanMs);
        if (v.bitti || v.durum === 'iptal') return;
      } catch (e) { if (!iptal) setHataMesaji(e instanceof ApiHatasi ? e.message : 'Bağlantı koptu, yeniden deneniyor…'); }
      if (!iptal) z = setTimeout(sor, AppState.currentState === 'active' ? 2000 : 6000);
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
      api(`/api/oda/${kod}`, { govde: { islem: 'ilerleme', dogru, hata, puan } }).catch(() => { son.current = ''; });
    }, 700);
    return () => clearTimeout(t);
  }, [kod, durum, dogru, hata, puan]);

  const kalanMs = baslangic === null ? Infinity : baslangic - simdi;
  return { durum, setDurum, baslangic, kalanSaniye: Math.max(0, Math.ceil(kalanMs / 1000)), basladi: kalanMs <= 0, hata: hataMesaji };
}
