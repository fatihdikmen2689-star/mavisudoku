'use client';
import { useState } from 'react';
import { SeviyeOyun } from './SeviyeOyun.tsx';
import { PdfFormu } from './PdfFormu.tsx';
import { kubiMetni } from '../lib/dil/kubi.ts';
import type { Dil } from '../lib/dil/ayar.ts';
import type { OyunBulmacasi } from '../sunucu/bulmaca.ts';

type Secenek = { ad: string; boyut: 4 | 6 | 9; ilk: OyunBulmacasi };

/**
 * Yaş sayfalarının oyun ve PDF bölümü. Boyut seçimi hem tahtayı hem PDF'i değiştirir.
 * Oyunun kendisi mevcut SeviyeOyun/Oyun; Kübi çocuk seviyelerinde (4×4, 6×6) oyunun içinde çıkar.
 */
export function YasOyun({ baslik, baslikMetni, secenekler, dil, tohum, pdfBaslik, pdfMetin }: { baslik: string; baslikMetni: string; secenekler: Secenek[]; dil: Dil; tohum: number; pdfBaslik: string; pdfMetin: string }) {
  const [k, setK] = useState(0);
  const s = secenekler[k];
  return (
    <>
      <div className="kap-genis oyun-sayfa" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <h2 className="h3">{baslik}</h2>
        <p className="kucuk" style={{ margin: '6px 0 14px', fontSize: 15 }}>{baslikMetni}</p>
        {secenekler.length > 1 && (
          <div className="secenek-grup" role="radiogroup" style={{ marginBottom: 16 }}>
            {secenekler.map((x, i) => (
              <label key={x.boyut}><input type="radio" name="yas-boyut" checked={k === i} onChange={() => setK(i)} /><span>{x.ad}</span></label>
            ))}
          </div>
        )}
      </div>
      <div className="kap-genis oyun-sayfa">
        <SeviyeOyun key={s.ilk.kimlik} ilk={s.ilk} dil={dil} />
      </div>
      <section className="kap-dar" style={{ marginTop: 64 }}>
        <div className="kart yaz-kart yaz-form yaz-kubi-kart yas-pdf">
          <div className="yaz-kubi" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/maskot/kubi-wave.webp" alt="" width={84} height={112} />
            <span>{kubiMetni(dil).benimleOyna}</span>
          </div>
          <h2 className="h3">{pdfBaslik} · {s.ad}</h2>
          <p className="kucuk yaz-acik">{pdfMetin}</p>
          <PdfFormu key={s.boyut} gunluk={tohum} secim={{ tur: 'cocuk', sabit: s.boyut }} dil={dil} />
        </div>
      </section>
    </>
  );
}
