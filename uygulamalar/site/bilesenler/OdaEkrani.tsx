'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Oyun } from './Oyun.tsx';
import { SEVIYE, type SeviyeId } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';

interface Uye { rumuz: string; dolu: number; hata: number; sure: number | null; puan: number | null; ben: boolean; sahip: boolean; cevrimici: boolean }
interface Durum {
  kod: string; seviye: SeviyeId; no: number; sahipBen: boolean; uyeyim: boolean; baslangic: string | null; simdi: string; bosHucre: number;
  uyeler: Uye[]; rumuz: string | null; bulmaca: { bulmaca: string; cozum: string } | null; hata?: string;
}

const gonder = (kod: string, govde: object) => fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) }).then((x) => x.json()).catch(() => ({ hata: 'Bağlantı hatası.' }));

/** Oda: bekleme salonu → geri sayım → oyun + canlı tablo → sonuç */
export function OdaEkrani({ kod }: { kod: string }) {
  const [d, setD] = useState<Durum | null>(null);
  const [hata, setHata] = useState('');
  const [fark, setFark] = useState(0); // sunucu saati − cihaz saati
  const [simdi, setSimdi] = useState(Date.now());
  const [kopyalandi, setKopyalandi] = useState(false);
  const sonIlerleme = useRef(0);

  const yenile = useCallback(async () => {
    const r = await fetch(`/api/oda/${kod}`, { cache: 'no-store' }).then((x) => x.json()).catch(() => null) as Durum | null;
    if (!r) return;
    if (r.hata) { setHata(r.hata); return; }
    setFark(new Date(r.simdi).getTime() - Date.now());
    setD(r);
  }, [kod]);

  useEffect(() => {
    void yenile();
    const t = setInterval(() => { if (document.visibilityState === 'visible') void yenile(); }, 2000);
    const s = setInterval(() => setSimdi(Date.now()), 250);
    return () => { clearInterval(t); clearInterval(s); };
  }, [yenile]);

  const katil = async () => { const r = await gonder(kod, { islem: 'katil' }); if (r.hata) setHata(r.hata); void yenile(); };
  const basla = async () => { const r = await gonder(kod, { islem: 'basla' }); if (r.hata) setHata(r.hata); void yenile(); };
  const paylas = async () => {
    const adres = `${location.origin}/arkadas/${kod}`;
    try {
      if (navigator.share) await navigator.share({ title: 'MaviSudoku odası', text: `Benimle sudoku oyna! Oda kodu: ${kod}`, url: adres });
      else { await navigator.clipboard.writeText(adres); setKopyalandi(true); setTimeout(() => setKopyalandi(false), 2000); }
    } catch { /* iptal */ }
  };

  const oda = useMemo(() => ({
    ilerleme: ({ dolu, hata: h }: { dolu: number; hata: number }) => {
      if (Date.now() - sonIlerleme.current < 800) return;
      sonIlerleme.current = Date.now();
      void gonder(kod, { islem: 'ilerleme', dolu, hata: h });
    },
    bitti: ({ cevap, hata: h, ipucu }: { cevap: string; hata: number; ipucu: number }) => { void gonder(kod, { islem: 'bitti', cevap, hata: h, ipucu }).then(() => yenile()); },
  }), [kod, yenile]);

  if (hata && !d) return <div className="kart" style={{ padding: 32 }}><p style={{ fontSize: 19 }}>{hata}</p><p style={{ marginTop: 16 }}><Link href="/arkadas" className="bag">Yeni oda kur</Link></p></div>;
  if (!d) return <p className="kucuk">Oda yükleniyor…</p>;

  const baslangic = d.baslangic ? new Date(d.baslangic).getTime() - fark : null;
  const kalanSn = baslangic ? Math.ceil((baslangic - simdi) / 1000) : null;
  const basladi = baslangic !== null && kalanSn !== null && kalanSn <= 0;
  const bitenler = d.uyeler.filter((u) => u.sure != null);
  const benBittim = d.uyeler.some((u) => u.ben && u.sure != null);

  const tablo = (
    <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {d.uyeler.map((u, k) => (
        <li key={u.rumuz} style={{ padding: '12px 0', borderBottom: '1px solid var(--cizgi)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 15 }}>
            <span style={{ fontWeight: u.ben ? 600 : 400 }}>
              {u.sure != null && k === 0 ? '🏆 ' : ''}{u.rumuz}{u.ben ? ' (sen)' : ''}{u.sahip ? ' · kurucu' : ''}
              {!u.cevrimici && u.sure == null && <span className="kucuk"> · ayrıldı</span>}
            </span>
            <span className="sayi" style={{ color: 'var(--ikincil)' }}>{u.sure != null ? `${sureMetni(u.sure)} · ${u.puan} p` : basladi ? `%${Math.round((u.dolu / d.bosHucre) * 100)}` : 'hazır'}</span>
          </div>
          {basladi && <div style={{ marginTop: 6, height: 4, borderRadius: 2, background: 'var(--cizgi)' }}><div style={{ width: `${Math.min(100, (u.dolu / d.bosHucre) * 100)}%`, height: '100%', borderRadius: 2, background: u.ben ? 'var(--mavi)' : 'var(--metin)', transition: 'width .5s' }} /></div>}
        </li>
      ))}
    </ol>
  );

  // Oyun sürerken: tahta + canlı tablo
  if (basladi && d.uyeyim && d.bulmaca) {
    return (
      <div>
        <Oyun key={`oda:${kod}`} kimlik={`oda:${kod}`} baslik={`Oda ${kod}`} seviye={d.seviye} bulmaca={d.bulmaca.bulmaca} cozum={d.bulmaca.cozum} oda={oda} />
        <section className="kart" style={{ marginTop: 32, maxWidth: 520 }} aria-label="Canlı sıralama">
          <h2 style={{ fontSize: 19, fontWeight: 600 }}>{bitenler.length ? `${bitenler[0].rumuz} ilk bitirdi` : 'Canlı durum'}</h2>
          {tablo}
          {benBittim && <p style={{ marginTop: 16 }}><Link href="/arkadas" className="bag">Yeni oda kur</Link></p>}
        </section>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 620 }}>
      <div className="kart" style={{ padding: 32 }}>
        <p className="ust-baslik" style={{ fontSize: 15 }}>{SEVIYE[d.seviye].ad} · {d.uyeler.length} kişi</p>
        <p style={{ fontSize: 56, fontWeight: 700, letterSpacing: '.12em' }} className="sayi">{kod}</p>
        {kalanSn !== null && kalanSn > 0
          ? <p className="h2" style={{ marginTop: 12 }}>{kalanSn}…</p>
          : <div className="dugmeler" style={{ marginTop: 18, gap: 12 }}>
              {!d.uyeyim && <button type="button" className="dugme" onClick={katil}>Odaya katıl</button>}
              {d.sahipBen && <button type="button" className="dugme" onClick={basla} disabled={d.uyeler.length < 1}>Başlat</button>}
              <button type="button" className="dugme dugme-gri" onClick={paylas}>{kopyalandi ? 'Bağlantı kopyalandı' : 'Bağlantıyı paylaş'}</button>
            </div>}
        {d.uyeyim && !d.sahipBen && !d.baslangic && <p className="kucuk" style={{ marginTop: 14 }}>Odayı kuran kişinin başlatmasını bekliyorsun.</p>}
        {d.sahipBen && !d.baslangic && <p className="kucuk" style={{ marginTop: 14 }}>Herkes gelince Başlat’a bas. Tek başına da başlatabilirsin.</p>}
        {hata && <p role="alert" style={{ marginTop: 12, color: 'var(--kirmizi)' }}>{hata}</p>}
      </div>
      <div className="kart"><h2 style={{ fontSize: 19, fontWeight: 600 }}>Oyuncular</h2>{tablo}</div>
      {d.rumuz && <p className="kucuk">Rumuzun: <b>{d.rumuz}</b> · <Link href="/profil">değiştir</Link></p>}
    </div>
  );
}
