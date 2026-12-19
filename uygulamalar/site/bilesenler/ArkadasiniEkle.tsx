'use client';
import { Ç, useÇ } from './Dil.tsx';
import { useEffect, useState } from 'react';
import { Avatar } from './Kisi.tsx';

interface Arkadas { rumuz: string; cevrimici: boolean; renk: string }

/** Oda bekleme ekranında "Arkadaşını ekle": üyenin site içindeki arkadaşları listelenir, Ekle'ye basınca
 *  arkadaşına odaya davet bildirimi gider (zil). Arkadaşı yoksa ya da üye değilse bu bölüm hiç görünmez. */
export function ArkadasiniEkle({ kod, koltuk = false, haric = [] }: { kod: string; /** Oda masasındaki boş koltukta: avatarlı kısa liste, "Davet et" */ koltuk?: boolean; haric?: string[] }) {
  const ç = useÇ();
  const [liste, setListe] = useState<Arkadas[] | null>(null);
  const [durum, setDurum] = useState<Record<string, 'gidiyor' | 'gitti' | string>>({});

  useEffect(() => {
    let iptal = false;
    fetch('/api/arkadas', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null)).catch(() => null)
      .then((r: { arkadaslar?: { rumuz: string; renk?: string; durum?: string }[] } | null) => {
        if (!iptal && r?.arkadaslar?.length) setListe(r.arkadaslar.map((a) => ({ rumuz: a.rumuz, renk: a.renk ?? '#8E8E93', cevrimici: !!a.durum && a.durum !== 'cevrimdisi' })));
      });
    return () => { iptal = true; };
  }, []);
  if (!liste) return null;

  const davet = async (a: Arkadas) => {
    setDurum((d) => ({ ...d, [a.rumuz]: 'gidiyor' }));
    const r = await fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: 'davet', rumuz: a.rumuz }) })
      .then((x) => x.json()).catch(() => ({ hata: ç('Bağlantı hatası.') })) as { hata?: string };
    setDurum((d) => ({ ...d, [a.rumuz]: r.hata ? r.hata : 'gitti' }));
  };
  const sirali = [...liste].sort((x, y) => Number(y.cevrimici) - Number(x.cevrimici));

  if (koltuk) {
    const ilk = sirali.filter((a) => !haric.includes(a.rumuz)).slice(0, 3);
    if (!ilk.length) return null;
    return (
      <ul className="oda-koltuk-arkadas">
        {ilk.map((a) => {
          const d = durum[a.rumuz];
          return (
            <li key={a.rumuz}>
              <Avatar rumuz={a.rumuz} renk={a.renk} boyut={36} durum={a.cevrimici ? 'cevrimici' : undefined} />
              <span className="oda-koltuk-ad">{a.rumuz}</span>
              {d === 'gitti' ? <span className="oda-dav gitti"><Ç>Davet gitti</Ç></span>
                : <button type="button" className="oda-dav" disabled={d === 'gidiyor'} onClick={() => void davet(a)}>{d === 'gidiyor' ? '…' : ç('Davet et')}</button>}
              {d && d !== 'gitti' && d !== 'gidiyor' && <small className="masalar-hata" style={{ flexBasis: '100%' }}>{d}</small>}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className="arkadas-ekle">
      <h3><Ç>Arkadaşını ekle</Ç></h3>
      <ul>
        {sirali.map((a) => {
          const d = durum[a.rumuz];
          return (
            <li key={a.rumuz}>
              <span className="masalar-avatar" aria-hidden="true">{a.rumuz.slice(0, 1)}{a.cevrimici && <i className="cevrimici" />}</span>
              <span className="masalar-kim"><b>{a.rumuz}</b><small>{a.cevrimici ? ç('Çevrimiçi') : ç('Çevrimdışı')}</small></span>
              {d === 'gitti' ? <span className="kucuk"><Ç>Davet gitti</Ç></span>
                : <button type="button" className="masalar-dugme" disabled={d === 'gidiyor'} onClick={() => void davet(a)}>{d === 'gidiyor' ? '…' : 'Ekle'}</button>}
              {d && d !== 'gitti' && d !== 'gidiyor' && <small className="masalar-hata" style={{ flexBasis: '100%' }}>{d}</small>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
