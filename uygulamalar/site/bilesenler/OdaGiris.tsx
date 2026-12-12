'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SEVIYE, SEVIYE_SIRASI, type SeviyeId } from '../lib/seviye.ts';

/** Oda kur ya da kodla katıl */
export function OdaGiris() {
  const router = useRouter();
  const [seviye, setSeviye] = useState<SeviyeId>('kolay');
  const [kod, setKod] = useState('');
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState('');
  const kur = async () => {
    setBekle(true); setHata('');
    const r = await fetch('/api/oda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seviye }) }).then((x) => x.json()).catch(() => null);
    setBekle(false);
    if (r?.kod) router.push(`/arkadas/${r.kod}`); else setHata('Oda kurulamadı, tekrar dene.');
  };
  const katil = (e: React.FormEvent) => {
    e.preventDefault();
    const k = kod.trim().toUpperCase();
    if (!/^[A-Z0-9]{5}$/.test(k)) { setHata('Oda kodu 5 karakterdir.'); return; }
    router.push(`/arkadas/${k}`);
  };
  return (
    <div className="izgara-2" style={{ gap: 16 }}>
      <div className="kart" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <h2 className="h3">Oda kur</h2>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="kucuk" style={{ marginBottom: 8 }}>Seviye</legend>
          <div className="secenek-grup">
            {SEVIYE_SIRASI.map((s) => <label key={s}><input type="radio" name="oda-seviye" checked={seviye === s} onChange={() => setSeviye(s)} /><span>{SEVIYE[s].ad}</span></label>)}
          </div>
        </fieldset>
        <button type="button" className="dugme" onClick={kur} disabled={bekle} style={{ alignSelf: 'flex-start' }}>{bekle ? 'Kuruluyor…' : 'Oda kur ve bağlantıyı paylaş'}</button>
      </div>
      <form id="katil" className="kart" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 18 }} onSubmit={katil}>
        <h2 className="h3">Odaya katıl</h2>
        <label className="alan">Oda kodu
          <input value={kod} onChange={(e) => setKod(e.target.value.toUpperCase())} maxLength={5} placeholder="ör. K7M2P" autoComplete="off" style={{ fontSize: 24, letterSpacing: '.2em', textTransform: 'uppercase' }} />
        </label>
        <button type="submit" className="dugme dugme-koyu" style={{ alignSelf: 'flex-start' }}>Katıl</button>
      </form>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)' }}>{hata}</p>}
    </div>
  );
}
