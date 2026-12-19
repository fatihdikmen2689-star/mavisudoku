'use client';
import { Ç, useÇ } from './Dil.tsx';
import { useEffect, useState } from 'react';
import { SEVIYE } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import type { Mucadele } from '../sunucu/oda.ts';
import { KisiAdi } from './Kisi.tsx';
import { Bag as Link } from './Dil.tsx';

const once = (dk: number) => (dk < 1 ? 'az önce' : dk < 60 ? `${dk} dk önce` : dk < 1440 ? `${Math.floor(dk / 60)} sa önce` : `${Math.floor(dk / 1440)} gün önce`);
const MADALYA = ['🥇', '🥈', '🥉'];

/** Son mücadeleler: biten odalar ve kazananları (30 sn'de bir yenilenir) */
export function SonMucadeleler() {
  const ç = useÇ();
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
        <h2 id="mucadele-b" className="h2" style={{ marginBottom: 8 }}><Ç>Son mücadeleler</Ç></h2>
        <p className="alt-metin" style={{ marginBottom: 28 }}><Ç>Odalarda biten yarışlar ve kazananları.</Ç></p>
        {sampiyonlar.length > 0 && (
          <section className="kart sampiyonlar" aria-labelledby="sampiyon-b">
            <div>
              <h3 id="sampiyon-b" className="h3"><Ç>Haftanın oda şampiyonları</Ç></h3>
              <p className="kucuk"><Ç>Pazartesiden beri en çok oda kazananlar. Her pazartesi sıfırlanır.</Ç></p>
            </div>
            <ol>
              {sampiyonlar.map((x, i) => (
                <li key={x.rumuz}><span className="sira">{i < 3 ? MADALYA[i] : `${i + 1}.`}</span><span className="ad"><KisiAdi rumuz={x.rumuz} /></span><span className="sayi"><b><Ç>{x.galibiyet}</Ç></b> <Ç>galibiyet ·</Ç> <Ç>{x.oda}</Ç> oda</span></li>
              ))}
            </ol>
          </section>
        )}
        <ul className="mucadeleler">
          {liste.map((m) => {
            return (
              <li key={m.kod} className="kart mucadele">
                <div className="mucadele-ust">
                  <span className="kucuk"><Ç>{SEVIYE[m.seviye].ad}</Ç> · {m.kisi} <Ç>kişi ·</Ç> {once(m.dakikaOnce)}</span>
                  {!m.bitti && <span className="mucadele-surer"><i className="nabiz" /><Ç>Sürüyor</Ç></span>}
                </div>
                <p className="mucadele-kazanan"><span aria-hidden="true">🏆</span> <b><KisiAdi rumuz={m.kazanan} /></b> <Ç>kazandı</Ç>{m.cekilme && <span className="kucuk"> · {m.kisi > 2 ? 'rakipleri' : 'rakibi'} <Ç>çıktı</Ç></span>}</p>
                <ol className="mucadele-sira">
                  {m.ilkler.map((x, i) => (
                    <li key={x.rumuz}><span aria-hidden="true"><Ç>{MADALYA[i]}</Ç></span><span className="ad"><KisiAdi rumuz={x.rumuz} /></span><span className="sayi">{x.sure != null ? sureMetni(x.sure) : ç('kazandı')}{x.puan != null ? ` · ${x.puan} p` : ''}</span></li>
                  ))}
                </ol>
              </li>
            );
          })}
        </ul>
        <p style={{ marginTop: 20 }}><Link href="/sudoku-siralamasi#mucadele" className="bag"><Ç>Mücadele sıralamasına git →</Ç></Link></p>
      </div>
    </section>
  );
}
