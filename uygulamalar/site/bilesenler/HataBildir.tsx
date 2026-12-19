'use client';
import { Ç, useÇ } from './Dil.tsx';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { HATA_EN_UZUN, HATA_TURLERI, type HataTuru } from '../lib/hata.ts';

const OLAY = 'ms-hata-bildir';
const ac = () => window.dispatchEvent(new Event(OLAY));

/** Küçük bayrak simgesi */
function Bayrak() {
  return <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 14V2.5h7l-1.5 3 1.5 3h-7" /></svg>;
}

/**
 * Hata bildir düğmesi.
 * panel: bilgisayarda oyun panelinin "Kalan" satırının sağ ucu.
 * satir: telefonda "Yeni oyun"un altındaki küçük satır.
 * alt: sayfa altındaki "Yasal" satırı.
 */
export function HataBildirDugme({ cesit }: { cesit: 'panel' | 'satir' | 'alt' }) {
  if (cesit === 'satir') return <p className="hata-satir"><Ç>Bir sorun mu var?</Ç> <button type="button" onClick={ac}><Bayrak /><Ç>Hata bildir</Ç></button></p>;
  if (cesit === 'panel') return <button type="button" className="hata-panel" onClick={ac}><Bayrak /><Ç>Hata bildir</Ç></button>;
  return <button type="button" onClick={ac}><Ç>Hata bildir</Ç></button>;
}

/** Tarayıcı bilgisinden kısa cihaz özeti: "iPhone · Safari · ekran 390×844" (kişisel bilgi içermez) */
function cihazOzeti(): string {
  const ua = navigator.userAgent;
  const sistem = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iPad'
    : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'Diğer';
  const tarayici = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung' : /Firefox|FxiOS/.test(ua) ? 'Firefox'
    : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Diğer';
  return `${sistem} · ${tarayici} · ekran ${window.innerWidth}×${window.innerHeight}`;
}

/** Bütün sayfalarda tek form: düğmeler olay gönderir, bu pencere açılır */
export function HataBildirPenceresi() {
  const ç = useÇ();
  const dlg = useRef<HTMLDialogElement>(null);
  const yol = usePathname() ?? '/';
  const [tur, setTur] = useState<HataTuru>('oyun');
  const [metin, setMetin] = useState('');
  const [cihaz, setCihaz] = useState('');
  const [durum, setDurum] = useState<'form' | 'gonderiliyor' | 'tamam'>('form');
  const [hata, setHata] = useState('');

  useEffect(() => {
    const goster = () => {
      setDurum('form'); setHata(''); setCihaz(cihazOzeti());
      if (!dlg.current?.open) dlg.current?.showModal();
    };
    window.addEventListener(OLAY, goster);
    return () => window.removeEventListener(OLAY, goster);
  }, []);

  const kapat = () => dlg.current?.close();
  const gonder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (metin.trim().length < 3) { setHata(ç('Ne olduğunu birkaç kelimeyle yazar mısın?')); return; }
    setDurum('gonderiliyor'); setHata('');
    try {
      const c = await fetch('/api/hata', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ tur, metin, sayfa: yol, cihaz }) });
      const { sonuc } = await c.json().catch(() => ({ sonuc: 'gecersiz' })) as { sonuc: string };
      if (sonuc === 'tamam') { setDurum('tamam'); setMetin(''); setTur('oyun'); return; }
      setHata(sonuc === 'cok' ? ç('Kısa sürede çok bildirim gönderdin. Biraz sonra tekrar dene.') : sonuc === 'kufur' ? ç('Lütfen kaba söz kullanmadan yaz.') : ç('Gönderilemedi. Lütfen tekrar dene.'));
    } catch { setHata(ç('Bağlantı kurulamadı. Lütfen tekrar dene.')); }
    setDurum('form');
  };

  return (
    <dialog ref={dlg} className="diyalog hata-pencere" aria-labelledby="hata-baslik" onClick={(e) => { if (e.target === dlg.current) kapat(); }}>
      {durum === 'tamam' ? (
        <div className="hata-tamam">
          <span className="hata-tik" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
          <h2 id="hata-baslik"><Ç>Teşekkürler!</Ç></h2>
          <p><Ç>Bildirimin bize ulaştı. İnceleyip düzelteceğiz.</Ç></p>
          <button type="button" className="dugme" onClick={kapat}><Ç>Tamam</Ç></button>
        </div>
      ) : (
        <form onSubmit={gonder}>
          <h2 id="hata-baslik"><Ç>Hata bildir</Ç></h2>
          <p className="hata-alt"><Ç>Ne oldu? Kısaca yaz, inceleyip düzeltelim.</Ç></p>
          <fieldset className="hata-turler">
            <legend><Ç>Ne ile ilgili?</Ç></legend>
            {(Object.keys(HATA_TURLERI) as HataTuru[]).map((k) => (
              <button key={k} type="button" aria-pressed={tur === k} onClick={() => setTur(k)}><Ç>{HATA_TURLERI[k]}</Ç></button>
            ))}
          </fieldset>
          <label className="hata-etiket" htmlFor="hata-metin"><Ç>Ne oldu?</Ç></label>
          <div className="hata-kutu">
            <textarea id="hata-metin" value={metin} maxLength={HATA_EN_UZUN} rows={4} placeholder={ç('Ne yaptın, ne bekliyordun, ne oldu?')} onChange={(e) => setMetin(e.target.value)} />
            <span className="hata-sayac"><Ç>{metin.length}</Ç> / <Ç>{HATA_EN_UZUN}</Ç></span>
          </div>
          <div className="hata-oto">
            <b><Ç>Bunlar da otomatik eklenir:</Ç></b>
            <span>Sayfa: <Ç>{yol}</Ç></span>
            <span>Cihaz: <Ç>{cihaz}</Ç></span>
          </div>
          <p className="hata-not"><Ç>Adını ya da e-postanı istemiyoruz.</Ç></p>
          {hata && <p className="hata-uyari" role="alert"><Ç>{hata}</Ç></p>}
          <div className="hata-dugmeler">
            <button type="button" className="dugme dugme-gri" onClick={kapat}><Ç>Vazgeç</Ç></button>
            <button type="submit" className="dugme" disabled={durum === 'gonderiliyor'}>{durum === 'gonderiliyor' ? ç('Gönderiliyor…') : ç('Gönder')}</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
