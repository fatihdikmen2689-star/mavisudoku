'use client';
/**
 * "Davet gelince bildirim al": tarayıcı bildirim iznini ister ve bu cihazı abone eder.
 * iPhone/iPad'de bildirimler yalnızca site Ana Ekran'a eklendiğinde çalışır.
 */
import { useEffect, useState } from 'react';
import { olayGonder } from './Olcum.tsx';

type Durum = 'yukleniyor' | 'desteklenmiyor' | 'ios-ekle' | 'kapali' | 'acik' | 'engelli';

const anahtarCoz = (b64: string) => {
  const s = atob(b64.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64.length % 4)) % 4));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
};

export function BildirimAyari() {
  const [durum, setDurum] = useState<Durum>('yukleniyor');
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      const pwa = window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) { setDurum(ios && !pwa ? 'ios-ekle' : 'desteklenmiyor'); return; }
      if (Notification.permission === 'denied') { setDurum('engelli'); return; }
      const kayit = await navigator.serviceWorker.getRegistration('/');
      const abonelik = await kayit?.pushManager.getSubscription();
      setDurum(abonelik && Notification.permission === 'granted' ? 'acik' : 'kapali');
    })().catch(() => setDurum('desteklenmiyor'));
  }, []);

  const ac = async () => {
    setBekle(true); setHata(null);
    try {
      const izin = await Notification.requestPermission();
      if (izin !== 'granted') { setDurum(izin === 'denied' ? 'engelli' : 'kapali'); return; }
      const kayit = (await navigator.serviceWorker.getRegistration('/')) ?? (await navigator.serviceWorker.register('/sw.js', { scope: '/' }));
      await navigator.serviceWorker.ready;
      const { anahtar } = await (await fetch('/api/bildirim?anahtar=1')).json();
      const abonelik = (await kayit.pushManager.getSubscription()) ?? (await kayit.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: anahtarCoz(anahtar) }));
      const r = await fetch('/api/bildirim', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ucNokta: abonelik.endpoint }) });
      if (!r.ok) throw new Error((await r.json()).hata);
      setDurum('acik'); olayGonder('bildirim-ac');
    } catch (e) {
      setHata((e as Error).message || 'Bildirimler açılamadı.');
    } finally { setBekle(false); }
  };
  const kapat = async () => {
    setBekle(true);
    try {
      const abonelik = await (await navigator.serviceWorker.getRegistration('/'))?.pushManager.getSubscription();
      if (abonelik) {
        await fetch('/api/bildirim', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ucNokta: abonelik.endpoint }) });
        await abonelik.unsubscribe();
      }
      setDurum('kapali');
    } finally { setBekle(false); }
  };

  if (durum === 'yukleniyor' || durum === 'desteklenmiyor') return null;
  return (
    <div className={`bildirim-serit${durum === 'acik' ? ' acik' : ''}`} role="region" aria-label="Davet bildirimleri">
      <span className="bs-simge" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
      </span>
      <span className="bs-metin">
        <strong>{durum === 'acik' ? 'Davet bildirimleri açık' : 'Davet gelince haberin olsun'}</strong>
        <span>{durum === 'acik' ? 'Site kapalıyken de bu cihaza bildirim gelir.'
          : durum === 'ios-ekle' ? 'iPhone\'da önce Paylaş › Ana Ekrana Ekle ile siteyi ekle, sonra buradan aç.'
          : durum === 'engelli' ? 'Bildirimler tarayıcı ayarlarından engellenmiş; oradan izin verebilirsin.'
          : 'Site kapalıyken de arkadaşının davetini kaçırmazsın.'}</span>
        {hata && <span className="bs-hata" role="status">{hata}</span>}
      </span>
      {durum === 'kapali' && <button type="button" className="btn-mavi" disabled={bekle} onClick={() => void ac()}>Bildirimleri aç</button>}
      {durum === 'acik' && <button type="button" className="metin-dugme" disabled={bekle} onClick={() => void kapat()}>Kapat</button>}
    </div>
  );
}
