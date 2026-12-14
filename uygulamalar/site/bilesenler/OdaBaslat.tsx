'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SEVIYE, SEVIYE_SIRASI, type SeviyeId } from '../lib/seviye.ts';

const TON = ['#D7E6FA', '#AFCBF2', '#84B1EB', '#5895E2', '#2B7BDC', '#0066D6', '#0050A8', '#003B7D'];

/** Seviyenin basamak simgesi: zorluk arttıkça dolan ve koyulaşan 3×3 kareler */
function Basamak({ k }: { k: number }) {
  const dolu = Math.round(((k + 1) / SEVIYE_SIRASI.length) * 9);
  return (
    <svg width="30" height="30" viewBox="0 0 66 66" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={(i % 3) * 23} y={Math.floor(i / 3) * 23} width="20" height="20" rx="5" fill={i < dolu ? TON[k] : '#EEF1F5'} />)}
    </svg>
  );
}

function Kisi({ dolu }: { dolu: boolean }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill={dolu ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" fill={dolu ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" /></svg>;
}

type Sekme = 'kur' | 'katil' | 'rakip';

/** Arkadaşınla oyna girişi: oda kur, kodla katıl ya da rastgele rakip bul (tek kart, sekmeli) */
export function OdaBaslat() {
  const router = useRouter();
  const [sekme, setSekme] = useState<Sekme>('kur');
  const [seviye, setSeviye] = useState<SeviyeId>('kolay');
  const [kapasite, setKapasite] = useState(2);
  const [kod, setKod] = useState(['', '', '', '', '']);
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState('');
  const kutular = useRef<(HTMLInputElement | null)[]>([]);

  const istek = async (govde: object) => {
    setBekle(true); setHata('');
    const r = await fetch('/api/oda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) }).then((x) => x.json()).catch(() => null);
    if (r?.kod) router.push(`/arkadasinla-sudoku-oyna/${r.kod}`); else { setHata('Şu an olmadı, tekrar dene.'); setBekle(false); }
  };
  const kodYaz = (i: number, v: string) => {
    const temiz = v.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (temiz.length > 1) { // yapıştırma
      const yeni = [...kod]; temiz.slice(0, 5 - i).split('').forEach((h, j) => { yeni[i + j] = h; }); setKod(yeni);
      kutular.current[Math.min(4, i + temiz.length)]?.focus(); return;
    }
    const yeni = [...kod]; yeni[i] = temiz; setKod(yeni);
    if (temiz && i < 4) kutular.current[i + 1]?.focus();
  };
  const tamKod = kod.join('');

  const seviyeSecici = (
    <div className="ob-seviyeler" role="radiogroup" aria-label="Seviye">
      {SEVIYE_SIRASI.map((s, k) => (
        <button key={s} type="button" role="radio" aria-checked={seviye === s} className={seviye === s ? 'secili' : ''} onClick={() => setSeviye(s)}>
          <Basamak k={k} />
          <b>{SEVIYE[s].ad}</b>
          <small>{SEVIYE[s].sure}</small>
        </button>
      ))}
    </div>
  );

  return (
    <section className="ob" aria-label="Oyuna başla">
      <div className="ob-sekmeler" role="tablist">
        {([['kur', 'Oda kur'], ['katil', 'Koda katıl'], ['rakip', 'Rakip bul']] as const).map(([id, ad]) => (
          <button key={id} type="button" role="tab" aria-selected={sekme === id} onClick={() => { setSekme(id); setHata(''); }}>{ad}</button>
        ))}
        <i className="ob-sekme-golge" style={{ transform: `translateX(${['kur', 'katil', 'rakip'].indexOf(sekme) * 100}%)` }} aria-hidden="true" />
      </div>

      {sekme === 'kur' && (
        <div className="ob-govde" role="tabpanel">
          <div className="ob-adim"><span>1</span>Seviyeyi seç</div>
          {seviyeSecici}
          <div className="ob-adim"><span>2</span>Kaç kişi oynayacak?</div>
          <div className="ob-kisiler" role="radiogroup" aria-label="Kişi sayısı">
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" role="radio" aria-checked={kapasite === n} aria-label={`${n} kişi`} disabled={n === 1}
                className={n <= kapasite ? 'dolu' : ''} onClick={() => setKapasite(n)}><Kisi dolu={n <= kapasite} /></button>
            ))}
            <span className="ob-kisi-sayi"><b>{kapasite}</b> kişi</span>
          </div>
          <button type="button" className="ob-cta" onClick={() => void istek({ seviye, kapasite })} disabled={bekle}>
            <span>{bekle ? 'Oda kuruluyor…' : 'Odayı kur'}</span>
            <small>{SEVIYE[seviye].ad} · {kapasite} kişi · kodu WhatsApp'tan paylaşırsın</small>
            <i aria-hidden="true">→</i>
          </button>
        </div>
      )}

      {sekme === 'katil' && (
        <form className="ob-govde ob-katil" role="tabpanel" onSubmit={(e) => { e.preventDefault(); if (tamKod.length === 5) router.push(`/arkadasinla-sudoku-oyna/${tamKod}`); }}>
          <p className="ob-aciklama">Arkadaşının gönderdiği 5 karakterlik kodu yaz.</p>
          <div className="ob-kod">
            {kod.map((h, i) => (
              <input key={i} ref={(el) => { kutular.current[i] = el; }} value={h} inputMode="text" autoComplete="off" aria-label={`Kodun ${i + 1}. karakteri`}
                onChange={(e) => kodYaz(i, e.target.value)} onKeyDown={(e) => { if (e.key === 'Backspace' && !h && i > 0) kutular.current[i - 1]?.focus(); }} />
            ))}
          </div>
          <button type="submit" className="ob-cta" disabled={tamKod.length !== 5}><span>Odaya katıl</span><small>Üyelik gerekmez</small><i aria-hidden="true">→</i></button>
        </form>
      )}

      {sekme === 'rakip' && (
        <div className="ob-govde" role="tabpanel">
          <p className="ob-aciklama">Arkadaşın yok mu? O an aynı seviyede bekleyen biriyle eşleş, bire bir yarışın.</p>
          <div className="ob-adim"><span>1</span>Seviyeyi seç</div>
          {seviyeSecici}
          <button type="button" className="ob-cta" onClick={() => void istek({ seviye, eslesme: true })} disabled={bekle}>
            <span>{bekle ? 'Aranıyor…' : 'Rakip bul'}</span><small>{SEVIYE[seviye].ad} · bire bir · hazır mesajlarla sohbet</small><i aria-hidden="true">→</i>
          </button>
        </div>
      )}
      {hata && <p role="alert" className="ob-hata">{hata}</p>}
    </section>
  );
}
