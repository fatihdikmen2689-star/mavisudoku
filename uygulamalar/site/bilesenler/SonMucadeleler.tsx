'use client';
import { useEffect, useState } from 'react';
import { SEVIYE } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import type { Mucadele } from '../sunucu/oda.ts';

const once = (dk: number) => (dk < 1 ? 'az önce' : dk < 60 ? `${dk} dk önce` : dk < 1440 ? `${Math.floor(dk / 60)} sa önce` : `${Math.floor(dk / 1440)} gün önce`);
const MADALYA = ['🥇', '🥈', '🥉'];

/** Son mücadeleler: biten odalar ve kazananları (30 sn'de bir yenilenir) */
export function SonMucadeleler() {
  const [liste, setListe] = useState<Mucadele[] | null>(null);
  useEffect(() => {
    const al = () => fetch('/api/oda/son', { cache: 'no-store' }).then((x) => x.json()).then(setListe).catch(() => {});
    void al();
    const t = setInterval(() => { if (document.visibilityState === 'visible') void al(); }, 30000);
    return () => clearInterval(t);
  }, []);
  if (!liste?.length) return null;
  return (
    <section className="bolum" aria-labelledby="mucadele-b" style={{ paddingTop: 24 }}>
      <div className="kap">
        <h2 id="mucadele-b" className="h2" style={{ marginBottom: 8 }}>Son mücadeleler</h2>
        <p className="alt-metin" style={{ marginBottom: 28 }}>Odalarda biten yarışlar ve kazananları.</p>
        <ul className="mucadeleler">
          {liste.map((m) => {
            const k = m.ilkler[0];
            return (
              <li key={m.kod} className="kart mucadele">
                <div className="mucadele-ust">
                  <span className="kucuk">{SEVIYE[m.seviye].ad} · {m.kisi} kişi · {once(m.dakikaOnce)}</span>
                  {!m.bitti && <span className="mucadele-surer"><i className="nabiz" />Sürüyor</span>}
                </div>
                <p className="mucadele-kazanan"><span aria-hidden="true">🏆</span> <b>{k.rumuz}</b> kazandı</p>
                <ol className="mucadele-sira">
                  {m.ilkler.map((x, i) => (
                    <li key={x.rumuz}><span aria-hidden="true">{MADALYA[i]}</span><span className="ad">{x.rumuz}</span><span className="sayi">{sureMetni(x.sure)}{x.puan != null ? ` · ${x.puan} p` : ''}</span></li>
                  ))}
                </ol>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
