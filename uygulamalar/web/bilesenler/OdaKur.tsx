'use client';
/** Arkadaşla oyna: kaç kişiyle oynamak istediğini seç, oda kur; ya da oda koduyla katıl */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SEVIYE_SIRASI, type SeviyeId } from '@mavisudoku/motor';
import { SEVIYE_UI } from '../lib/bicim.ts';

export function OdaKur() {
  const [kisi, setKisi] = useState(4);
  const [seviye, setSeviye] = useState<SeviyeId>('kolay');
  const [kod, setKod] = useState('');
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState<string | null>(null);
  const router = useRouter();
  const kur = async () => {
    setBekle(true); setMesaj(null);
    try {
      const r = await fetch('/api/oda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seviye, kapasite: kisi }) });
      const v = await r.json();
      if (!r.ok) { setMesaj(v.hata ?? 'Oda kurulamadı.'); setBekle(false); return; }
      router.push(`/oda/${v.kod}`);
    } catch { setMesaj('Bağlantı sorunu, tekrar dene.'); setBekle(false); }
  };
  const temizKod = kod.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  return (
    <section className="kart oda-kur" aria-labelledby="oda-kur-b">
      <h2 id="oda-kur-b">Arkadaşlarınla oda kur</h2>
      <p className="oda-alt">Aynı bulmacayı aynı anda çözün, en yüksek puanı alan kazansın. Bağlantıyı paylaş; üye olmayanlar da katılabilir.</p>
      <div className="oda-secim">
        <span className="oda-etiket" id="kisi-e">Kaç kişiyle oynamak istersin?</span>
        <div className="oda-kisiler" role="radiogroup" aria-labelledby="kisi-e">
          {[2, 3, 4, 5, 6].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={kisi === n} className={kisi === n ? 'secili' : undefined} onClick={() => setKisi(n)}>
              <b>{n}</b><small>kişi</small>
            </button>
          ))}
        </div>
      </div>
      <div className="oda-secim">
        <label className="oda-etiket" htmlFor="oda-seviye">Seviye</label>
        <select id="oda-seviye" value={seviye} onChange={(e) => setSeviye(e.target.value as SeviyeId)}>
          {SEVIYE_SIRASI.map((s) => <option key={s} value={s}>{SEVIYE_UI[s].ad}</option>)}
        </select>
      </div>
      {mesaj && <p className="uyari" role="alert" style={{ margin: 0 }}>{mesaj}</p>}
      <button type="button" className="ana-btn" disabled={bekle} onClick={() => void kur()}>{bekle ? 'Oda kuruluyor…' : `${kisi} kişilik oda kur`}</button>
      <form className="oda-katil" onSubmit={(e) => { e.preventDefault(); if (temizKod.length === 6) router.push(`/oda/${temizKod}`); }}>
        <label htmlFor="oda-kod" className="oda-etiket">Oda kodun mu var?</label>
        <div><input id="oda-kod" value={kod} onChange={(e) => setKod(e.target.value)} placeholder="ÖRN. K7M2QX" autoCapitalize="characters" autoComplete="off" maxLength={8} />
        <button type="submit" className="ikincil-btn" disabled={temizKod.length !== 6}>Katıl</button></div>
      </form>
    </section>
  );
}
