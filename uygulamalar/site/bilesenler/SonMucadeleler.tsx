'use client';
import { useEffect, useState } from 'react';
import { SEVIYE } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import type { Mucadele } from '../sunucu/oda.ts';
import { KisiAdi } from './Kisi.tsx';
import Link from 'next/link';

const once = (dk: number) => (dk < 1 ? 'az önce' : dk < 60 ? `${dk} dk önce` : dk < 1440 ? `${Math.floor(dk / 60)} sa önce` : `${Math.floor(dk / 1440)} gün önce`);
const MADALYA = ['🥇', '🥈', '🥉'];

/** Son mücadeleler: biten odalar ve kazananları (30 sn'de bir yenilenir) */
export function SonMucadeleler() {
  const [veri, setVeri] = useState<{ mucadeleler: Mucadele[]; sampiyonlar: { rumuz: string; galibiyet: number; oda: number }[] } | null>(null);
  useEffect(() => {
    const al = () => fetch('/api/oda/son', { cache: 'no-store' }).then((x) => x.json()).then(setVeri).catch(() => {});
    void al();
    const t = setInterval(() => { if (document.visibilityState === 'visible') void al(); }, 30000);
    return () => clearInterval(t);
  }, []);
  const liste = veri?.mucadeleler ?? [];
  const sampiyonlar = veri?.sampiyonlar ?? [];
  if (!liste.length && !sampiyonlar.length) return null;
  return (
    <section className="bolum" aria-labelledby="mucadele-b" style={{ paddingTop: 24 }}>
      <div className="kap">
        <h2 id="mucadele-b" className="h2" style={{ marginBottom: 8 }}>Son mücadeleler</h2>
        <p className="alt-metin" style={{ marginBottom: 28 }}>Odalarda biten yarışlar ve kazananları.</p>
        {sampiyonlar.length > 0 && (
          <section className="kart sampiyonlar" aria-labelledby="sampiyon-b">
            <div>
              <h3 id="sampiyon-b" className="h3">Haftanın oda şampiyonları</h3>
              <p className="kucuk">Pazartesiden beri en çok oda kazananlar. Her pazartesi sıfırlanır.</p>
            </div>
            <ol>
              {sampiyonlar.map((x, i) => (
                <li key={x.rumuz}><span className="sira">{i < 3 ? MADALYA[i] : `${i + 1}.`}</span><span className="ad"><KisiAdi rumuz={x.rumuz} /></span><span className="sayi"><b>{x.galibiyet}</b> galibiyet · {x.oda} oda</span></li>
              ))}
            </ol>
          </section>
        )}
        <ul className="mucadeleler">
          {liste.map((m) => {
            return (
              <li key={m.kod} className="kart mucadele">
                <div className="mucadele-ust">
                  <span className="kucuk">{SEVIYE[m.seviye].ad} · {m.kisi} kişi · {once(m.dakikaOnce)}</span>
                  {!m.bitti && <span className="mucadele-surer"><i className="nabiz" />Sürüyor</span>}
                </div>
                <p className="mucadele-kazanan"><span aria-hidden="true">🏆</span> <b><KisiAdi rumuz={m.kazanan} /></b> kazandı{m.cekilme && <span className="kucuk"> · {m.kisi > 2 ? 'rakipleri' : 'rakibi'} çıktı</span>}</p>
                <ol className="mucadele-sira">
                  {m.ilkler.map((x, i) => (
                    <li key={x.rumuz}><span aria-hidden="true">{MADALYA[i]}</span><span className="ad"><KisiAdi rumuz={x.rumuz} /></span><span className="sayi">{x.sure != null ? sureMetni(x.sure) : 'kazandı'}{x.puan != null ? ` · ${x.puan} p` : ''}</span></li>
                  ))}
                </ol>
              </li>
            );
          })}
        </ul>
        <p style={{ marginTop: 20 }}><Link href="/sudoku-siralamasi#mucadele" className="bag">Mücadele sıralamasına git →</Link></p>
      </div>
    </section>
  );
}
