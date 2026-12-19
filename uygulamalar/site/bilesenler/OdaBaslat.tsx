'use client';
import { Ç, useÇ, useYerel } from './Dil.tsx';
import { useState } from 'react';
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

type Sekme = 'kur' | 'rakip';

/** Arkadaşınla oyna girişi: oda kur ya da rakip bul (tek kart, sekmeli). Odaya davet bağlantısıyla gelinir;
 *  Rakip bul bir masa açar, masa yanındaki listede görünür ve başkası gelip oturabilir. */
export function OdaBaslat() {
  const ç = useÇ();
  const yerel = useYerel();
  const router = useRouter();
  const [sekme, setSekme] = useState<Sekme>('kur');
  const [seviye, setSeviye] = useState<SeviyeId>('kolay');
  const [kapasite, setKapasite] = useState(2);
  const [izlenebilir, setIzlenebilir] = useState(false);
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState('');

  const istek = async (govde: object) => {
    setBekle(true); setHata('');
    const r = await fetch('/api/oda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) }).then((x) => x.json()).catch(() => null);
    if (r?.kod) router.push(yerel(`/arkadasinla-sudoku-oyna/${r.kod}`)); else { setHata(ç('Şu an olmadı, tekrar dene.')); setBekle(false); }
  };
  const seviyeSecici = (
    <div className="ob-seviyeler" role="radiogroup" aria-label="Seviye">
      {SEVIYE_SIRASI.map((s, k) => (
        <button key={s} type="button" role="radio" aria-checked={seviye === s} className={seviye === s ? 'secili' : ''} onClick={() => setSeviye(s)}>
          <Basamak k={k} />
          <b><Ç>{SEVIYE[s].ad}</Ç></b>
          <small><Ç>{SEVIYE[s].sure}</Ç></small>
        </button>
      ))}
    </div>
  );

  return (
    <section className="ob" aria-label={ç('Oyuna başla')}>
      <div className="ob-sekmeler" role="tablist">
        {([['kur', ç('Oda kur')], ['rakip', ç('Rakip bul')]] as const).map(([id, ad]) => (
          <button key={id} type="button" role="tab" aria-selected={sekme === id} onClick={() => { setSekme(id); setHata(''); }}><Ç>{ad}</Ç></button>
        ))}
        <i className="ob-sekme-golge" style={{ transform: `translateX(${sekme === 'rakip' ? 100 : 0}%)` }} aria-hidden="true" />
      </div>

      {sekme === 'kur' && (
        <div className="ob-govde" role="tabpanel">
          <div className="ob-adim"><span>1</span><Ç>Seviyeyi seç</Ç></div>
          <Ç>{seviyeSecici}</Ç>
          <div className="ob-adim"><span>2</span><Ç>Kaç kişi oynayacak?</Ç></div>
          <div className="ob-kisiler" role="radiogroup" aria-label={ç('Kişi sayısı')}>
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" role="radio" aria-checked={kapasite === n} aria-label={ç('{0} kişi', n)} disabled={n === 1}
                className={n <= kapasite ? 'dolu' : ''} onClick={() => setKapasite(n)}><Kisi dolu={n <= kapasite} /></button>
            ))}
            <span className="ob-kisi-sayi"><b><Ç>{kapasite}</Ç></b> <Ç>kişi</Ç></span>
          </div>
          {!SEVIYE[seviye].cocuk && (
            // Dışarıdan izleme: başta kapalı; açılırsa maç "Şu an oynananlar" listesinde görünür, oyuncular bekleme salonunda kapatabilir
            <div className="ob-izleme">
              <span className="ob-izleme-yazi"><b><Ç>Maç dışarıdan izlenebilsin</Ç></b><small><Ç>Başta kapalı. Oyunculardan biri istemezse kimse izleyemez.</Ç></small></span>
              <button type="button" role="switch" aria-checked={izlenebilir} aria-label={ç('Maç dışarıdan izlenebilsin')} className="anahtar" onClick={() => setIzlenebilir((x) => !x)}><i /></button>
            </div>
          )}
          <button type="button" className="ob-cta" onClick={() => void istek({ seviye, kapasite, izlenebilir: izlenebilir && !SEVIYE[seviye].cocuk })} disabled={bekle}>
            <span>{bekle ? ç('Oda kuruluyor…') : ç('Odayı kur')}</span>
            <small><Ç>{SEVIYE[seviye].ad}</Ç> · <Ç>{kapasite}</Ç> <Ç>kişi · bağlantıyı paylaşırsın</Ç></small>
            <i aria-hidden="true">→</i>
          </button>
        </div>
      )}

      {sekme === 'rakip' && (
        <div className="ob-govde" role="tabpanel">
          <p className="ob-aciklama"><Ç>Masanı aç, rakip arayanlar listesinde görünsün. Biri oturunca bire bir yarış başlar. Aynı seviyede bekleyen varsa hemen eşleşirsin.</Ç></p>
          <div className="ob-adim"><span>1</span><Ç>Seviyeyi seç</Ç></div>
          <Ç>{seviyeSecici}</Ç>
          <button type="button" className="ob-cta" onClick={() => void istek({ seviye, eslesme: true })} disabled={bekle}>
            <span>{bekle ? ç('Masa açılıyor…') : ç('Rakip bul')}</span><small><Ç>{SEVIYE[seviye].ad}</Ç> <Ç>· bire bir · masa 10 dk açık kalır</Ç></small><i aria-hidden="true">→</i>
          </button>
        </div>
      )}
      {hata && <p role="alert" className="ob-hata"><Ç>{hata}</Ç></p>}
    </section>
  );
}
