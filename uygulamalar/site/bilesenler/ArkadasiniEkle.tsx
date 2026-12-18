'use client';
import { useEffect, useState } from 'react';

interface Arkadas { rumuz: string; cevrimici: boolean }

/** Oda bekleme ekranında "Arkadaşını ekle": üyenin site içindeki arkadaşları listelenir, Ekle'ye basınca
 *  arkadaşına odaya davet bildirimi gider (zil). Arkadaşı yoksa ya da üye değilse bu bölüm hiç görünmez. */
export function ArkadasiniEkle({ kod }: { kod: string }) {
  const [liste, setListe] = useState<Arkadas[] | null>(null);
  const [durum, setDurum] = useState<Record<string, 'gidiyor' | 'gitti' | string>>({});

  useEffect(() => {
    let iptal = false;
    fetch('/api/arkadas', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null)).catch(() => null)
      .then((r: { arkadaslar?: { rumuz: string; durum?: string }[] } | null) => {
        if (!iptal && r?.arkadaslar?.length) setListe(r.arkadaslar.map((a) => ({ rumuz: a.rumuz, cevrimici: !!a.durum && a.durum !== 'cevrimdisi' })));
      });
    return () => { iptal = true; };
  }, []);
  if (!liste) return null;

  const davet = async (a: Arkadas) => {
    setDurum((d) => ({ ...d, [a.rumuz]: 'gidiyor' }));
    const r = await fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: 'davet', rumuz: a.rumuz }) })
      .then((x) => x.json()).catch(() => ({ hata: 'Bağlantı hatası.' })) as { hata?: string };
    setDurum((d) => ({ ...d, [a.rumuz]: r.hata ? r.hata : 'gitti' }));
  };
  const sirali = [...liste].sort((x, y) => Number(y.cevrimici) - Number(x.cevrimici));

  return (
    <div className="arkadas-ekle">
      <h3>Arkadaşını ekle</h3>
      <ul>
        {sirali.map((a) => {
          const d = durum[a.rumuz];
          return (
            <li key={a.rumuz}>
              <span className="masalar-avatar" aria-hidden="true">{a.rumuz.slice(0, 1)}{a.cevrimici && <i className="cevrimici" />}</span>
              <span className="masalar-kim"><b>{a.rumuz}</b><small>{a.cevrimici ? 'Çevrimiçi' : 'Çevrimdışı'}</small></span>
              {d === 'gitti' ? <span className="kucuk">Davet gitti</span>
                : <button type="button" className="masalar-dugme" disabled={d === 'gidiyor'} onClick={() => void davet(a)}>{d === 'gidiyor' ? '…' : 'Ekle'}</button>}
              {d && d !== 'gitti' && d !== 'gidiyor' && <small className="masalar-hata" style={{ flexBasis: '100%' }}>{d}</small>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
