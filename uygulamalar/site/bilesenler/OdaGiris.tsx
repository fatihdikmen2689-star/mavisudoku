'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SEVIYE, SEVIYE_SIRASI, type SeviyeId } from '../lib/seviye.ts';

/** Canlı açık oda sayacı */
export function AcikOdalar() {
  const [acik, setAcik] = useState<{ oda: number; oyuncu: number } | null>(null);
  useEffect(() => {
    const al = () => fetch('/api/oda', { cache: 'no-store' }).then((x) => x.json()).then(setAcik).catch(() => {});
    void al();
    const t = setInterval(al, 15000);
    return () => clearInterval(t);
  }, []);
  // Sıfırken (ya da sayı gelmeden) gösterme; sayfa ıssız görünmesin
  if (!acik || (!acik.oda && !acik.oyuncu)) return null;
  return (
    <div className="yukari" style={{ marginTop: 22 }}>
      <span className="canli-cip">
        <i className="nabiz" />Şu an <b>{acik.oda}</b> açık oda · <b>{acik.oyuncu}</b> oyuncu
      </span>
    </div>
  );
}

/** Oda kur (seviye + kişi sayısı) ve kodla katıl */
export function OdaGiris() {
  const router = useRouter();
  const [seviye, setSeviye] = useState<SeviyeId>('kolay');
  const [kapasite, setKapasite] = useState(2);
  const [kod, setKod] = useState('');
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState('');
  const kur = async () => {
    setBekle(true); setHata('');
    const r = await fetch('/api/oda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seviye, kapasite }) }).then((x) => x.json()).catch(() => null);
    setBekle(false);
    if (r?.kod) router.push(`/arkadasinla-sudoku-oyna/${r.kod}`); else setHata('Oda kurulamadı, tekrar dene.');
  };
  const katil = (e: React.FormEvent) => {
    e.preventDefault();
    const k = kod.trim().toUpperCase();
    if (!/^[A-Z0-9]{5}$/.test(k)) { setHata('Oda kodu 5 karakterdir.'); return; }
    router.push(`/arkadasinla-sudoku-oyna/${k}`);
  };
  return (
    <div className="oda-giris">
      <section className="kart oda-kur" aria-labelledby="kur-b">
        <div>
          <h2 id="kur-b" className="h3">Oda kur</h2>
          <p className="oda-alt">Seviyeyi ve kişi sayısını seç, kodu paylaş.</p>
        </div>
        <div className="oda-panel">
          <div className="oda-satir oda-satir-dikey">
            <span className="oda-etiket">Seviye</span>
            <div className="seviye-izgara" role="radiogroup" aria-label="Seviye">
              {SEVIYE_SIRASI.map((s) => <label key={s}><input type="radio" name="oda-seviye" checked={seviye === s} onChange={() => setSeviye(s)} /><span>{SEVIYE[s].ad}</span></label>)}
            </div>
          </div>
          <div className="oda-satir">
            <span className="oda-etiket">Kişi sayısı</span>
            <div className="sayac-secici" role="group" aria-label="Kişi sayısı">
              <button type="button" onClick={() => setKapasite((k) => Math.max(2, k - 1))} disabled={kapasite <= 2} aria-label="Bir kişi azalt">−</button>
              <output aria-live="polite">{kapasite}</output>
              <button type="button" onClick={() => setKapasite((k) => Math.min(8, k + 1))} disabled={kapasite >= 8} aria-label="Bir kişi artır">+</button>
            </div>
          </div>
        </div>
        <button type="button" className="dugme oda-dugme" onClick={kur} disabled={bekle}>{bekle ? 'Kuruluyor…' : `${kapasite} kişilik ${SEVIYE[seviye].ad.toLocaleLowerCase('tr')} oda kur`}</button>
      </section>

      <form id="katil" className="oda-katil" onSubmit={katil} aria-labelledby="katil-b">
        <h2 id="katil-b" className="h3">Davet mi aldın?</h2>
        <p>Arkadaşının gönderdiği 5 karakterlik kodu yaz.</p>
        <input value={kod} onChange={(e) => setKod(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} maxLength={5} placeholder="•••••" autoComplete="off" aria-label="Oda kodu" inputMode="text" />
        <button type="submit" className="dugme dugme-beyaz oda-dugme" disabled={kod.length !== 5}>Odaya katıl</button>
      </form>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)', gridColumn: '1 / -1' }}>{hata}</p>}
    </div>
  );
}

/** Rastgele rakip bul: aynı seviyede o an bekleyen biriyle eşleşir; yoksa rakip beklenir */
export function RakipBul() {
  const router = useRouter();
  const [seviye, setSeviye] = useState<SeviyeId>('kolay');
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState('');
  const bul = async () => {
    setBekle(true); setHata('');
    const r = await fetch('/api/oda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seviye, eslesme: true }) }).then((x) => x.json()).catch(() => null);
    if (r?.kod) router.push(`/arkadasinla-sudoku-oyna/${r.kod}`); else { setHata('Şu an rakip aranamadı, tekrar dene.'); setBekle(false); }
  };
  return (
    <section className="kart rakip-bul" aria-labelledby="rakip-b">
      <div>
        <h2 id="rakip-b" className="h3">Arkadaşın yok mu? Rakip bul.</h2>
        <p className="oda-alt">O an aynı seviyede bekleyen biriyle eşleş, bire bir yarışın.</p>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <select value={seviye} onChange={(e) => setSeviye(e.target.value as SeviyeId)} aria-label="Seviye">
          {SEVIYE_SIRASI.map((s) => <option key={s} value={s}>{SEVIYE[s].ad}</option>)}
        </select>
        <button type="button" className="dugme" onClick={bul} disabled={bekle}>{bekle ? 'Aranıyor…' : 'Rakip bul'}</button>
      </div>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)', flexBasis: '100%', margin: 0 }}>{hata}</p>}
    </section>
  );
}
