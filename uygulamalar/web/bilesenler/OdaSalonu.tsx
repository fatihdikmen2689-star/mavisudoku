'use client';
/** Oda bekleme salonu ve sonuç ekranı: oyuncular, paylaş, katıl, başlat; oyun bitince puana göre podyum */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HikayePaylas } from './HikayePaylas.tsx';
import { useRouter } from 'next/navigation';
import type { OdaDurumu } from '../sunucu/oda.ts';
import { Maskot } from './Maskot.tsx';
import { SEVIYE_UI, sureMetni } from '../lib/bicim.ts';

export function OdaSalonu({ ilk }: { ilk: OdaDurumu }) {
  const [d, setD] = useState(ilk);
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState<string | null>(null);
  const [kopyalandi, setKopyalandi] = useState(false);
  const router = useRouter();
  const ben = d.oyuncular.find((o) => o.ben);
  const bitti = d.durum === 'basladi' && d.bitti;

  // Durumu 2 sn'de bir yenile; oyun başlayınca (odadaysam) oyun ekranına geç
  useEffect(() => {
    if (d.durum === 'iptal' || bitti) return;
    const t = setInterval(async () => {
      try {
        const r = await fetch(`/api/oda/${d.kod}`, { cache: 'no-store' });
        if (!r.ok) return;
        const v: OdaDurumu = await r.json();
        setD(v);
        const b = v.oyuncular.find((o) => o.ben);
        if (v.durum === 'basladi' && b && !b.bitti && !v.bitti) router.refresh();
      } catch { /* yeniden denenir */ }
    }, 2000);
    return () => clearInterval(t);
  }, [d.durum, d.kod, bitti, router]);

  const islem = async (islem: 'katil' | 'baslat' | 'kapat') => {
    setBekle(true); setMesaj(null);
    try {
      const r = await fetch(`/api/oda/${d.kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem }) });
      const v = await r.json();
      if (!r.ok) { setMesaj(v.hata ?? 'İşlem yapılamadı.'); return; }
      setD(v);
      if (islem === 'kapat' && !v.kurucuyum) { router.push('/arkadas'); return; }
      const b = (v as OdaDurumu).oyuncular.find((o) => o.ben);
      if (v.durum === 'basladi' && b && !b.bitti) router.refresh();
    } catch { setMesaj('Bağlantı sorunu, tekrar dene.'); } finally { setBekle(false); }
  };

  const adres = typeof window !== 'undefined' ? `${window.location.origin}/oda/${d.kod}` : `/oda/${d.kod}`;
  const davetMetni = `MaviSudoku'da ${SEVIYE_UI[d.seviye].ad} sudoku odası kurdum, gel birlikte çözelim! Oda kodu: ${d.kod} ${adres}`;
  const kopyala = async () => { try { await navigator.clipboard.writeText(adres); setKopyalandi(true); setTimeout(() => setKopyalandi(false), 2000); } catch { /* izin yok */ } };

  if (d.durum === 'iptal') {
    return (
      <section className="kart oda-salon" style={{ textAlign: 'center' }}>
        <Maskot hal="dusunuyor" boyut={72} />
        <h1>Bu oda kapandı</h1>
        <p className="oda-alt">Kurucu odayı kapattı ya da uzun süre başlatılmadı.</p>
        <Link className="ana-btn" href="/arkadas">Yeni oda kur</Link>
      </section>
    );
  }

  if (d.durum === 'basladi') {
    // Sonuç (ya da başlamış bir odaya dışarıdan bakan)
    const ilkUc = d.oyuncular.slice(0, 3);
    return (
      <section className="kart oda-salon">
        <Maskot hal={bitti && ben?.sira === 1 ? 'kutlama' : bitti ? 'mutlu' : 'dusunuyor'} boyut={76} />
        <h1>{!ben ? 'Bu odada oyun başladı' : bitti ? (ben.sira === 1 ? 'Odada birincisin! 🏆' : `Odada ${ben.sira}. oldun`) : 'Bitirdin! Diğerleri hâlâ çözüyor…'}</h1>
        <p className="oda-alt">{SEVIYE_UI[d.seviye].ad} · {d.oyuncular.length} kişi · kazananı puan belirler{!bitti ? ' · sıralama herkes bitince kesinleşir' : ''}</p>
        {bitti && ilkUc.length >= 2 && (
          <div className="oda-podyum" aria-hidden="true">
            {[ilkUc[1], ilkUc[0], ilkUc[2]].filter(Boolean).map((o) => (
              <div key={o.ad} className={`oda-basamak s${o.sira}`}><span className="ad">{o.ben ? 'Sen' : o.ad}</span><span className="puan">{(o.puan ?? 0).toLocaleString('tr-TR')}</span><span className="kup">{o.sira}</span></div>
            ))}
          </div>
        )}
        <ol className="oda-liste genis">
          {d.oyuncular.map((o) => (
            <li key={o.ad} className={o.ben ? 'ben' : undefined}>
              <span className="oda-sira">{o.sira}</span>
              <div className="oda-orta"><div className="oda-ust"><strong>{o.ben ? `${o.ad} (sen)` : o.ad}</strong><span>{o.bitti ? `${sureMetni(o.sure)} · ${o.hata} hata` : bitti ? 'Bitirmedi' : `Çözüyor · ${o.dogru}/${d.bosHucre}`}</span></div></div>
              <b className="oda-puan">{o.bitti ? (o.puan ?? 0).toLocaleString('tr-TR') : '—'}</b>
            </li>
          ))}
        </ol>
        <div className="oda-dugmeler">
          {bitti && ben && <HikayePaylas odaKod={d.kod} />}
          <Link className="ana-btn" href="/arkadas">Yeni oda kur</Link>
          <Link className="ikincil-btn" href="/">Ana sayfa</Link>
        </div>
      </section>
    );
  }

  // Bekleme salonu
  const bos = d.kapasite - d.oyuncular.length;
  return (
    <section className="kart oda-salon">
      <Maskot hal="selam" boyut={72} />
      <h1>{SEVIYE_UI[d.seviye].ad} sudoku odası</h1>
      <p className="oda-alt">{d.oyuncular.length}/{d.kapasite} kişi · oda dolunca ya da kurucu başlatınca oyun başlar · kazananı puan belirler</p>
      <div className="oda-kod" aria-label={`Oda kodu ${d.kod}`}>{d.kod.split('').map((h, i) => <span key={i}>{h}</span>)}</div>
      <ul className="oda-koltuklar">
        {d.oyuncular.map((o) => (
          <li key={o.ad} className={o.ben ? 'ben' : undefined}><span className="avatar" aria-hidden="true">{o.ad.charAt(0).toUpperCase()}</span><span className="ad">{o.ben ? `${o.ad} (sen)` : o.ad}</span>{o.kurucu && <span className="etiket">Kurucu</span>}{o.misafir && <span className="etiket">Misafir</span>}</li>
        ))}
        {Array.from({ length: bos }, (_, i) => <li key={`b${i}`} className="bos"><span className="avatar" aria-hidden="true">?</span><span className="ad">Bekleniyor…</span></li>)}
      </ul>
      {mesaj && <p className="uyari" role="alert" style={{ margin: 0 }}>{mesaj}</p>}
      {ben ? (
        <>
          <div className="oda-paylas">
            <a className="ana-btn" href={`https://wa.me/?text=${encodeURIComponent(davetMetni)}`} target="_blank" rel="noopener noreferrer">WhatsApp'ta davet et</a>
            <button type="button" className="ikincil-btn" onClick={kopyala}>{kopyalandi ? 'Bağlantı kopyalandı ✓' : 'Bağlantıyı kopyala'}</button>
          </div>
          <div className="oda-dugmeler">
            {d.kurucuyum && <button type="button" className="btn-mavi oda-baslat" disabled={bekle || d.oyuncular.length < 2} onClick={() => void islem('baslat')}>{d.oyuncular.length < 2 ? 'En az 2 kişi gerekli' : `${d.oyuncular.length} kişiyle şimdi başlat`}</button>}
            <button type="button" className="ikincil-btn" disabled={bekle} onClick={() => void islem('kapat')}>{d.kurucuyum ? 'Odayı kapat' : 'Odadan ayrıl'}</button>
          </div>
        </>
      ) : (
        <div className="oda-dugmeler">
          <button type="button" className="ana-btn" disabled={bekle || bos <= 0} onClick={() => void islem('katil')}>{bos <= 0 ? 'Oda dolu' : 'Odaya katıl'}</button>
          <Link className="ikincil-btn" href="/arkadas">Vazgeç</Link>
        </div>
      )}
      <p className="oda-not">Odada ipucu ve duraklatma yoktur. Herkes aynı bulmacayı 5 saniyelik geri sayımdan sonra aynı anda çözer.</p>
    </section>
  );
}
