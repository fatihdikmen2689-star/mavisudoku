'use client';
/**
 * Instagram hikâyesi paylaşımı: sunucunun ürettiği 1080×1920 görseli önizler.
 * Telefonda paylaş menüsünü açar (Instagram seçilince görsel hikâye ekranına gider), bilgisayarda indirir.
 */
import { useEffect, useRef, useState } from 'react';
import { videoDestekleniyor, videoUret } from '../lib/video-hikaye.ts';
import { olayGonder } from './Olcum.tsx';

/** bulmacaId: çözüm hikâyesi; macId: maç hikâyesi; odaKod: oda (2–6 kişi) sonuç hikâyesi */
export function HikayePaylas({ bulmacaId, macId, odaKod, sampiyon = false }: { bulmacaId?: number; macId?: number; odaKod?: string; sampiyon?: boolean }) {
  const api = sampiyon ? '/api/hikaye/sampiyon' : macId ? `/api/hikaye/mac/${macId}` : odaKod ? `/api/hikaye/oda/${odaKod}` : `/api/hikaye/${bulmacaId}`;
  const dosyaAdi = sampiyon ? 'mavisudoku-sampiyon.png' : macId ? `mavisudoku-mac-${macId}.png` : odaKod ? `mavisudoku-oda-${odaKod}.png` : `mavisudoku-${bulmacaId}.png`;
  const davet = sampiyon || macId || odaKod ? `Bana meydan okur musun? ${typeof location !== 'undefined' ? location.origin : ''}/arkadas` : `Sen geçebilir misin? ${typeof location !== 'undefined' ? location.origin : ''}/bulmaca/${bulmacaId}`;
  const [acik, setAcik] = useState(false);
  const [dosya, setDosya] = useState<File | null>(null);
  const [adres, setAdres] = useState<string | null>(null);
  const [durum, setDurum] = useState<string | null>(null);
  const pencere = useRef<HTMLDialogElement>(null);
  const [video, setVideo] = useState<{ dosya: File; adres: string } | null>(null);
  const [videoOran, setVideoOran] = useState<number | null>(null);
  const videoYap = async () => {
    setDurum(null); setVideoOran(0);
    try { setVideo(await videoUret(api, setVideoOran)); olayGonder('video'); }
    catch (e) { setDurum((e as Error).message || 'Video hazırlanamadı.'); }
    finally { setVideoOran(null); }
  };
  const videoPaylas = async () => {
    if (!video) return;
    try {
      if (navigator.canShare?.({ files: [video.dosya] })) await navigator.share({ files: [video.dosya], title: 'MaviSudoku', text: davet });
      else { const a = document.createElement('a'); a.href = video.adres; a.download = video.dosya.name; a.click(); }
    } catch (e) { if ((e as Error).name !== 'AbortError') setDurum('Paylaşılamadı; videoyu indirip Instagram\'dan seçebilirsin.'); }
  };
  const paylasilabilir = typeof navigator !== 'undefined' && !!dosya && !!navigator.canShare?.({ files: [dosya] });

  useEffect(() => {
    if (!acik) return;
    pencere.current?.showModal();
    let iptal = false, url: string | null = null;
    (async () => {
      try {
        const r = await fetch(api, { cache: 'no-store' });
        if (!r.ok) { setDurum((await r.json()).hata ?? 'Görsel hazırlanamadı.'); return; }
        const b = await r.blob();
        if (iptal) return;
        url = URL.createObjectURL(b);
        setAdres(url);
        setDosya(new File([b], dosyaAdi, { type: 'image/png' }));
      } catch { setDurum('Bağlantı sorunu, tekrar dene.'); }
    })();
    return () => { iptal = true; if (url) URL.revokeObjectURL(url); };
  }, [acik, api, dosyaAdi]);

  const kapat = () => { pencere.current?.close(); setAcik(false); setDosya(null); setAdres(null); setDurum(null); if (video) URL.revokeObjectURL(video.adres); setVideo(null); };
  const paylas = async () => {
    if (!dosya) return;
    try {
      await navigator.share({ files: [dosya], title: 'MaviSudoku', text: davet });
      setDurum('Paylaşıldı. Bağlantı çıkartmasıyla siteyi de ekleyebilirsin.');
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setDurum('Paylaşılamadı; görseli indirip Instagram\'dan seçebilirsin.');
    }
  };

  return (
    <>
      <button type="button" className="koyu-btn instagram-btn" onClick={() => { setAcik(true); olayGonder('hikaye'); }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
        Instagram'da paylaş
      </button>
      {acik && (
        <dialog ref={pencere} className="hikaye-pencere" onClose={kapat} onClick={(e) => { if (e.target === pencere.current) kapat(); }} aria-labelledby="hikaye-baslik">
          <div className="hikaye-ic">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <h2 id="hikaye-baslik" style={{ margin: 0, fontSize: 20 }}>Hikâyende paylaş</h2>
              <button type="button" className="kapat" aria-label="Kapat" onClick={kapat}>×</button>
            </div>
            <div className="hikaye-onizleme">
              {video ? <video src={video.adres} autoPlay loop muted playsInline controls aria-label="Hareketli hikâye önizlemesi (sesi açabilirsin)" /> : adres ? <img src={adres} alt={macId ? "Paylaşılacak hikâye görseli: kazandığın maç" : "Paylaşılacak hikâye görseli: süren, sıran ve puanın"} /> : !durum && <span>Görsel hazırlanıyor…</span>}
            </div>
            {durum && <p className="bilgi" role="status" style={{ margin: 0 }}>{durum}</p>}
            {adres && videoDestekleniyor() && (
              <div className="video-satir">
                {video ? <button type="button" className="ana-btn" style={{ flex: '1 1 160px', minHeight: 50 }} onClick={() => void videoPaylas()}>Videoyu paylaş</button>
                  : videoOran !== null ? <span className="video-ilerleme" role="status"><i style={{ width: `${Math.round(videoOran * 100)}%` }} />Video hazırlanıyor… %{Math.round(videoOran * 100)}</span>
                  : <button type="button" className="ikincil-btn" style={{ flex: '1 1 160px', minHeight: 50 }} onClick={() => void videoYap()}>🎬 Hareketli video yap</button>}
              </div>
            )}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {paylasilabilir && <button type="button" className="ana-btn" style={{ flex: '1 1 160px', minHeight: 50 }} onClick={() => void paylas()}>Paylaş</button>}
              {adres && <a className="ikincil-btn" style={{ flex: '1 1 160px', minHeight: 50 }} href={adres} download={dosyaAdi}>Görseli indir</a>}
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--soluk)' }}>
              {paylasilabilir ? 'Paylaş menüsünden Instagram\'ı, ardından Hikâye\'yi seç.' : 'Görseli indir, Instagram\'da yeni hikâye açıp galeriden seç.'} Bağlantı çıkartmasıyla mavisudoku.com'u ekleyebilirsin.
            </p>
          </div>
        </dialog>
      )}
    </>
  );
}
