'use client';
import { useState } from 'react';

const SEVIYELER = [
  { id: 'kolay', ad: 'Kolay' }, { id: 'orta', ad: 'Orta' }, { id: 'zor', ad: 'Zor' }, { id: 'uzman', ad: 'Uzman' }, { id: 'usta', ad: 'Usta' },
] as const;
const BOYUTLAR = [{ id: 4, ad: '4×4' }, { id: 6, ad: '6×6' }, { id: 9, ad: 'Büyük 9×9' }] as const;

type Secim = { tur: 'seviye'; sabit?: (typeof SEVIYELER)[number]['id'] } | { tur: 'cocuk'; sabit?: 4 | 6 | 9 };

/** PDF indirme: bugünün seti (herkese aynı) ya da "Başka bulmacalar" ile rastgele bir set */
export function PdfFormu({ gunluk, secim }: { gunluk: number; secim: Secim }) {
  const [seviye, setSeviye] = useState<string>(secim.tur === 'seviye' ? secim.sabit ?? 'kolay' : 'kolay');
  const [boyut, setBoyut] = useState<number>(secim.tur === 'cocuk' ? secim.sabit ?? 4 : 4);
  const [adet, setAdet] = useState(secim.tur === 'seviye' ? 8 : 6);
  const [durum, setDurum] = useState('');
  const adres = (tohum: number) => {
    const q = new URLSearchParams(secim.tur === 'seviye' ? { seviye, adet: String(adet), tohum: String(tohum) } : { boyut: String(boyut), adet: String(adet), tohum: String(tohum) });
    return `/api/yazdir?${q}`;
  };
  const indir = (tohum: number) => { setDurum('İndirme başladı.'); window.location.href = adres(tohum); };
  const adetler = secim.tur === 'seviye' ? [4, 8, 12] : [6, 12];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {secim.tur === 'seviye' && !secim.sabit && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="kucuk" style={{ marginBottom: 8 }}>Seviye</legend>
          <div className="secenek-grup">
            {SEVIYELER.map((s) => <label key={s.id}><input type="radio" name="pdf-seviye" checked={seviye === s.id} onChange={() => setSeviye(s.id)} /><span>{s.ad}</span></label>)}
          </div>
        </fieldset>
      )}
      {secim.tur === 'cocuk' && !secim.sabit && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="kucuk" style={{ marginBottom: 8 }}>Boyut</legend>
          <div className="secenek-grup">
            {BOYUTLAR.map((s) => <label key={s.id}><input type="radio" name="pdf-boyut" checked={boyut === s.id} onChange={() => setBoyut(s.id)} /><span>{s.ad}</span></label>)}
          </div>
        </fieldset>
      )}
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="kucuk" style={{ marginBottom: 8 }}>Bulmaca sayısı</legend>
        <div className="secenek-grup">
          {adetler.map((a) => <label key={a}><input type="radio" name={`pdf-adet-${secim.tur}`} checked={adet === a} onChange={() => setAdet(a)} /><span>{a}</span></label>)}
        </div>
      </fieldset>
      <div className="dugmeler" style={{ gap: 12 }}>
        <button type="button" className="dugme" onClick={() => indir(gunluk)}>PDF’i indir</button>
        <button type="button" className="dugme dugme-gri" onClick={() => indir(Math.floor(Math.random() * 2 ** 31))}>Başka bulmacalar</button>
        <span role="status" className="kucuk">{durum}</span>
      </div>
      <p className="kucuk">A4 kâğıda göre hazırlandı. Cevap anahtarı son sayfada.</p>
    </div>
  );
}
