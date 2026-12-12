'use client';
import { useRef, useState } from 'react';

const SEVIYE = [
  { id: 'kolay', ad: 'Kolay', not: 'Yeni başlayanlar için' },
  { id: 'orta', ad: 'Orta', not: 'Biraz not gerekir' },
  { id: 'zor', ad: 'Zor', not: 'İşaretleme ve çiftler' },
  { id: 'uzman', ad: 'Uzman', not: 'Deneyimli oyuncular' },
  { id: 'usta', ad: 'Usta', not: 'X-Wing ve kanatlar' },
] as const;
const ADET = 8;

/** Her yaş için 9×9 sudoku PDF'i; gunluk: günün tohumu, "Başka bulmacalar" rastgele tohum */
export function SeviyeYazdirFormu({ gunluk, sabit }: { gunluk: number; sabit?: (typeof SEVIYE)[number]['id'] }) {
  const [seviye, setSeviye] = useState<(typeof SEVIYE)[number]['id']>(sabit ?? 'kolay');
  const [indirildi, setIndirildi] = useState(false);
  const tohum = useRef<HTMLInputElement>(null);
  return (
    <form className="form" action="/api/yazdir" method="get" onSubmit={() => setIndirildi(true)}>
      <input ref={tohum} type="hidden" name="tohum" defaultValue={gunluk} />
      <input type="hidden" name="adet" value={ADET} />
      {sabit ? <input type="hidden" name="seviye" value={sabit} /> : <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: 8, color: 'var(--lacivert)' }}>Zorluk seviyesi</legend>
        <div className="secim-izgara">
          {SEVIYE.map((s) => (
            <label key={s.id} className="secim">
              <input type="radio" name="seviye" value={s.id} checked={seviye === s.id} onChange={() => setSeviye(s.id)} />
              <b>{s.ad}</b>
              <span>{s.not}</span>
            </label>
          ))}
        </div>
      </fieldset>}
      <p className="ipucu" style={{ margin: 0 }}>Her PDF&apos;te {ADET} bulmaca (sayfa başına 4, toplam 2 sayfa) ve sonda cevap anahtarı var. A4 kâğıda göre hazırlandı.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <button type="submit" className="ana-btn" onClick={() => { if (tohum.current) tohum.current.value = String(gunluk); }}>PDF&apos;i indir</button>
        <button type="submit" className="ikincil-btn" style={{ minHeight: 56 }} onClick={() => { if (tohum.current) tohum.current.value = String(Math.floor(Math.random() * 2 ** 31)); }}>Başka bulmacalar</button>
      </div>
      <div>{indirildi && <span role="status" style={{ fontSize: 14, color: 'var(--yesil)', fontWeight: 500 }}>İndirme başladı.</span>}</div>
    </form>
  );
}
