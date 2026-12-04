'use client';
import { useRef, useState } from 'react';

const SECENEK = {
  4: { ad: '4×4 Mini', yas: 'Yaklaşık 5–7 yaş', aciklama: '1–4 rakamları, sayfada 6 bulmaca', basina: 6 },
  6: { ad: '6×6 Mini', yas: 'Yaklaşık 7–10 yaş', aciklama: '1–6 rakamları, sayfada 4 bulmaca', basina: 4 },
  9: { ad: '9×9 Kolay', yas: 'Yaklaşık 10 yaş ve üstü', aciklama: 'Büyük kutular, sayfada 2 bulmaca', basina: 2 },
} as const;
const EN_FAZLA = 12;

/** gunluk: günün tohumu (sunucu verir); "Başka bulmacalar" rastgele tohum kullanır */
export function YazdirFormu({ gunluk, tarih }: { gunluk: number; tarih: string }) {
  const [boyut, setBoyut] = useState<4 | 6 | 9>(4);
  const [adet, setAdet] = useState(6);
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
      <div className="alan" style={{ maxWidth: 320 }}>
        <label htmlFor="y-adet">Kaç bulmaca?</label>
        <select id="y-adet" name="adet" value={adet} onChange={(e) => setAdet(Number(e.target.value))}>
          {Array.from({ length: EN_FAZLA }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} bulmaca · {Math.ceil(n / SECENEK[boyut].basina)} sayfa</option>)}
        </select>
        <p className="ipucu">En fazla {EN_FAZLA} bulmaca. Cevap anahtarı son sayfada; bulmacalar kolaydan zora sıralı.</p>
      </div>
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
