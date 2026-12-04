'use client';
import { useRef, useState } from 'react';

const SECENEK = {
  4: { ad: '4×4 Mini', yas: 'Yaklaşık 5–7 yaş', aciklama: '1–4 rakamları, tek sayfa', basina: 6 },
  6: { ad: '6×6 Mini', yas: 'Yaklaşık 7–10 yaş', aciklama: '1–6 rakamları, 2 sayfa', basina: 4 },
  9: { ad: '9×9 Kolay', yas: 'Yaklaşık 10 yaş ve üstü', aciklama: 'Büyük kutular, 3 sayfa', basina: 2 },
} as const;
const ADET = 6;

/** gunluk: günün tohumu (sunucu verir); "Başka bulmacalar" rastgele tohum kullanır */
export function YazdirFormu({ gunluk, tarih }: { gunluk: number; tarih: string }) {
  const [boyut, setBoyut] = useState<4 | 6 | 9>(4);
  const [indirildi, setIndirildi] = useState(false);
  const tohum = useRef<HTMLInputElement>(null);
  return (
    <form className="form" action="/api/yazdir" method="get" onSubmit={() => {
      setIndirildi(true);
    }}>
      <input ref={tohum} type="hidden" name="tohum" defaultValue={gunluk} />
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: 8, color: 'var(--lacivert)' }}>Bulmaca boyutu</legend>
        <div className="secim-izgara">
          {([4, 6, 9] as const).map((b) => (
            <label key={b} className="secim">
              <input type="radio" name="boyut" value={b} checked={boyut === b} onChange={() => setBoyut(b)} />
              <b>{SECENEK[b].ad}</b>
              <span>{SECENEK[b].yas}</span>
              <span>{SECENEK[b].aciklama}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <input type="hidden" name="adet" value={ADET} />
      <p className="ipucu" style={{ margin: 0 }}>Her PDF&apos;te {ADET} bulmaca ({Math.ceil(ADET / SECENEK[boyut].basina)} sayfa) ve son sayfada cevap anahtarı var. Bulmacalar kolaydan zora sıralı.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <button type="submit" className="ana-btn" onClick={() => { if (tohum.current) tohum.current.value = String(gunluk); }}>Bugünün PDF&apos;ini indir</button>
        <button type="submit" className="ikincil-btn" style={{ minHeight: 56 }} onClick={() => { if (tohum.current) tohum.current.value = String(Math.floor(Math.random() * 2 ** 31)); }}>Başka bulmacalar</button>
      </div>
      <p className="ipucu" style={{ margin: 0 }}>Bulmacalar her gün yenilenir ({tarih}). Bugünün setini bitirdiyseniz &quot;Başka bulmacalar&quot; farklı bir set verir.</p>
      <div>
        {indirildi && <span role="status" style={{ fontSize: 14, color: 'var(--yesil)', fontWeight: 500 }}>İndirme başladı.</span>}
      </div>
    </form>
  );
}
