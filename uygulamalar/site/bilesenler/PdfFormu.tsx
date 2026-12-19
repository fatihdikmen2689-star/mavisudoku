'use client';
import { Ç } from './Dil.tsx';
import { useDil } from './Dil.tsx';
import { useState } from 'react';
import { arayuz } from '../lib/dil/arayuz.ts';
import type { Dil } from '../lib/dil/ayar.ts';

const SEVIYELER = [{ id: 'kolay' }, { id: 'orta' }, { id: 'zor' }, { id: 'uzman' }, { id: 'usta' }] as const;
const BOYUTLAR = [{ id: 4, ad: '4×4' }, { id: 6, ad: '6×6' }, { id: 9, ad: '' }] as const;

type Secim = { tur: 'seviye'; sabit?: (typeof SEVIYELER)[number]['id'] } | { tur: 'cocuk'; sabit?: 4 | 6 | 9 };

/** PDF indirme: bugünün seti (herkese aynı) ya da "Başka bulmacalar" ile rastgele bir set */
export function PdfFormu({ gunluk, secim, dil: dilVerilen }: { gunluk: number; secim: Secim; dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const t = arayuz(dil);
  const m = t.pdf;
  const [seviye, setSeviye] = useState<string>(secim.tur === 'seviye' ? secim.sabit ?? 'kolay' : 'kolay');
  const [boyut, setBoyut] = useState<number>(secim.tur === 'cocuk' ? secim.sabit ?? 4 : 4);
  const [adet, setAdet] = useState(secim.tur === 'seviye' ? 8 : 6);
  const [durum, setDurum] = useState('');
  const adres = (tohum: number) => {
    const q = new URLSearchParams(secim.tur === 'seviye' ? { seviye, adet: String(adet), tohum: String(tohum) } : { boyut: String(boyut), adet: String(adet), tohum: String(tohum) });
    if (dil !== 'tr') q.set('dil', dil);
    return `/api/yazdir?${q}`;
  };
  const indir = (tohum: number) => { setDurum(m.basladi); window.location.href = adres(tohum); };
  const adetler = secim.tur === 'seviye' ? [4, 8, 12] : [6, 12];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {secim.tur === 'seviye' && !secim.sabit && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="kucuk" style={{ marginBottom: 8 }}><Ç>{m.seviye}</Ç></legend>
          <div className="secenek-grup">
            {SEVIYELER.map((s) => <label key={s.id}><input type="radio" name="pdf-seviye" checked={seviye === s.id} onChange={() => setSeviye(s.id)} /><span><Ç>{t.seviye[s.id].ad}</Ç></span></label>)}
          </div>
        </fieldset>
      )}
      {secim.tur === 'cocuk' && !secim.sabit && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="kucuk" style={{ marginBottom: 8 }}><Ç>{m.boyut}</Ç></legend>
          <div className="secenek-grup">
            {BOYUTLAR.map((s) => <label key={s.id}><input type="radio" name="pdf-boyut" checked={boyut === s.id} onChange={() => setBoyut(s.id)} /><span>{s.id === 9 ? m.buyuk : s.ad}</span></label>)}
          </div>
        </fieldset>
      )}
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="kucuk" style={{ marginBottom: 8 }}>{m.adet}</legend>
        <div className="secenek-grup">
          {adetler.map((a) => <label key={a}><input type="radio" name={`pdf-adet-${secim.tur}`} checked={adet === a} onChange={() => setAdet(a)} /><span><Ç>{a}</Ç></span></label>)}
        </div>
      </fieldset>
      <div className="dugmeler" style={{ gap: 12 }}>
        <button type="button" className="dugme" onClick={() => indir(gunluk)}><Ç>{m.indir}</Ç></button>
        <button type="button" className="dugme dugme-gri" onClick={() => indir(Math.floor(Math.random() * 2 ** 31))}><Ç>{m.baska}</Ç></button>
        <span role="status" className="kucuk"><Ç>{durum}</Ç></span>
      </div>
      <p className="kucuk"><Ç>{m.a4}</Ç></p>
    </div>
  );
}
