'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SEVIYE, SEVIYE_SIRASI, type SeviyeId } from '../lib/seviye.ts';

/** Oda kur ya da kodla katıl */
export function OdaGiris() {
  const router = useRouter();
  const [seviye, setSeviye] = useState<SeviyeId>('kolay');
  const [kod, setKod] = useState('');
  const [kapasite, setKapasite] = useState(2);
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState('');
  const [acik, setAcik] = useState<{ oda: number; oyuncu: number } | null>(null);
  useEffect(() => {
    const al = () => fetch('/api/oda', { cache: 'no-store' }).then((x) => x.json()).then(setAcik).catch(() => {});
    void al();
    const t = setInterval(al, 15000);
    return () => clearInterval(t);
  }, []);
  const kur = async () => {
    setBekle(true); setHata('');
    const r = await fetch('/api/oda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seviye, kapasite }) }).then((x) => x.json()).catch(() => null);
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
    <>
    <p style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '-12px 0 22px', fontSize: 15, color: 'var(--ikincil)' }}>
      <i className="nabiz" style={{ width: 8, height: 8, borderRadius: '50%', background: '#25D366', display: 'inline-block' }} />
      Şu an <b style={{ color: 'var(--metin)' }}>{acik ? acik.oda : '…'}</b> açık oda · <b style={{ color: 'var(--metin)' }}>{acik ? acik.oyuncu : '…'}</b> oyuncu
    </p>
    <div className="izgara-2" style={{ gap: 16 }}>
      <div className="kart" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <h2 className="h3">Oda kur</h2>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="kucuk" style={{ marginBottom: 8 }}>Seviye</legend>
          <div className="secenek-grup">
            {SEVIYE_SIRASI.map((s) => <label key={s}><input type="radio" name="oda-seviye" checked={seviye === s} onChange={() => setSeviye(s)} /><span>{SEVIYE[s].ad}</span></label>)}
          </div>
        </fieldset>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="kucuk" style={{ marginBottom: 8 }}>Kaç kişilik?</legend>
          <div className="secenek-grup">
            {[2, 3, 4, 5, 6, 7, 8].map((k) => <label key={k}><input type="radio" name="oda-kapasite" checked={kapasite === k} onChange={() => setKapasite(k)} /><span>{k} kişi</span></label>)}
          </div>
        </fieldset>
        <button type="button" className="dugme" onClick={kur} disabled={bekle} style={{ alignSelf: 'flex-start' }}>{bekle ? 'Kuruluyor…' : 'Oda kur'}</button>
      </div>
      <form id="katil" className="kart" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 18 }} onSubmit={katil}>
        <h2 className="h3">Odaya katıl</h2>
        <label className="alan">Oda kodu
          <input value={kod} onChange={(e) => setKod(e.target.value.toUpperCase())} maxLength={5} placeholder="K7M2P" autoComplete="off" style={{ fontSize: 24, letterSpacing: '.2em', textTransform: 'uppercase' }} />
        </label>
        <button type="submit" className="dugme dugme-koyu" style={{ alignSelf: 'flex-start' }}>Katıl</button>
      </form>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)' }}>{hata}</p>}
    </div>
    </>
  );
}
