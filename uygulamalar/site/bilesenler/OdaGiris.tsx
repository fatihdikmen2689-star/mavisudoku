'use client';
import { Ç, useÇ, useYerel } from './Dil.tsx';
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
        <i className="nabiz" /><Ç>Şu an</Ç> <b><Ç>{acik.oda}</Ç></b> <Ç>açık oda ·</Ç> <b><Ç>{acik.oyuncu}</Ç></b> oyuncu
      </span>
    </div>
  );
}

/** Oda kur (seviye + kişi sayısı) ve kodla katıl */
export function OdaGiris() {
  const ç = useÇ();
  const yerel = useYerel();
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
    if (r?.kod) router.push(yerel(`/arkadasinla-sudoku-oyna/${r.kod}`)); else setHata(ç('Oda kurulamadı, tekrar dene.'));
  };
  const katil = (e: React.FormEvent) => {
    e.preventDefault();
    const k = kod.trim().toUpperCase();
    if (!/^[A-Z0-9]{5}$/.test(k)) { setHata(ç('Oda kodu 5 karakterdir.')); return; }
    router.push(yerel(`/arkadasinla-sudoku-oyna/${k}`));
  };
  return (
    <div className="oda-giris">
      <section className="kart oda-kur" aria-labelledby="kur-b">
        <div>
          <h2 id="kur-b" className="h3"><Ç>Oda kur</Ç></h2>
          <p className="oda-alt"><Ç>Seviyeyi ve kişi sayısını seç, kodu paylaş.</Ç></p>
        </div>
        <div className="oda-panel">
          <div className="oda-satir oda-satir-dikey">
            <span className="oda-etiket"><Ç>Seviye</Ç></span>
            <div className="seviye-izgara" role="radiogroup" aria-label="Seviye">
              {SEVIYE_SIRASI.map((s) => <label key={s}><input type="radio" name="oda-seviye" checked={seviye === s} onChange={() => setSeviye(s)} /><span><Ç>{SEVIYE[s].ad}</Ç></span></label>)}
            </div>
          </div>
          <div className="oda-satir">
            <span className="oda-etiket"><Ç>Kişi sayısı</Ç></span>
            <div className="sayac-secici" role="group" aria-label={ç('Kişi sayısı')}>
              <button type="button" onClick={() => setKapasite((k) => Math.max(2, k - 1))} disabled={kapasite <= 2} aria-label={ç('Bir kişi azalt')}>−</button>
              <output aria-live="polite"><Ç>{kapasite}</Ç></output>
              <button type="button" onClick={() => setKapasite((k) => Math.min(8, k + 1))} disabled={kapasite >= 8} aria-label={ç('Bir kişi artır')}>+</button>
            </div>
          </div>
        </div>
        <button type="button" className="dugme oda-dugme" onClick={kur} disabled={bekle}>{bekle ? 'Kuruluyor…' : ç('{0} kişilik {1} oda kur', kapasite, SEVIYE[seviye].ad.toLocaleLowerCase('tr'))}</button>
      </section>

      <form id="katil" className="oda-katil" onSubmit={katil} aria-labelledby="katil-b">
        <h2 id="katil-b" className="h3"><Ç>Davet mi aldın?</Ç></h2>
        <p><Ç>Arkadaşının gönderdiği 5 karakterlik kodu yaz.</Ç></p>
        <input value={kod} onChange={(e) => setKod(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} maxLength={5} placeholder="•••••" autoComplete="off" aria-label={ç('Oda kodu')} inputMode="text" />
        <button type="submit" className="dugme dugme-beyaz oda-dugme" disabled={kod.length !== 5}><Ç>Odaya katıl</Ç></button>
      </form>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)', gridColumn: '1 / -1' }}><Ç>{hata}</Ç></p>}
    </div>
  );
}

/** Rastgele rakip bul: aynı seviyede o an bekleyen biriyle eşleşir; yoksa rakip beklenir */
export function RakipBul() {
  const ç = useÇ();
  const yerel = useYerel();
  const router = useRouter();
  const [seviye, setSeviye] = useState<SeviyeId>('kolay');
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState('');
  const bul = async () => {
    setBekle(true); setHata('');
    const r = await fetch('/api/oda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seviye, eslesme: true }) }).then((x) => x.json()).catch(() => null);
    if (r?.kod) router.push(yerel(`/arkadasinla-sudoku-oyna/${r.kod}`)); else { setHata(ç('Şu an rakip aranamadı, tekrar dene.')); setBekle(false); }
  };
  return (
    <section className="kart rakip-bul" aria-labelledby="rakip-b">
      <div>
        <h2 id="rakip-b" className="h3"><Ç>Arkadaşın yok mu? Rakip bul.</Ç></h2>
        <p className="oda-alt"><Ç>O an aynı seviyede bekleyen biriyle eşleş, bire bir yarışın.</Ç></p>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <select value={seviye} onChange={(e) => setSeviye(e.target.value as SeviyeId)} aria-label="Seviye">
          {SEVIYE_SIRASI.map((s) => <option key={s} value={s}>{ç(SEVIYE[s].ad)}</option>)}
        </select>
        <button type="button" className="dugme" onClick={bul} disabled={bekle}>{bekle ? ç('Aranıyor…') : ç('Rakip bul')}</button>
      </div>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)', flexBasis: '100%', margin: 0 }}><Ç>{hata}</Ç></p>}
    </section>
  );
}
