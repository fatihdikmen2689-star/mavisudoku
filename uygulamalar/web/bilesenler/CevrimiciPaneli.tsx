'use client';
import { arkadasEkleIstek } from './ArkadasListesi.tsx';
/**
 * "Rastgele rakip bul" ve "Şu an çevrimiçi" bölümleri (Arkadaşla Oyna sayfası).
 * Liste 15 sn'de bir, eşleşme beklerken 2 sn'de bir yenilenir.
 */
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SEVIYE_SIRASI, type SeviyeId } from '@mavisudoku/motor';
import { SEVIYE_UI } from '../lib/bicim.ts';
import { Maskot } from './Maskot.tsx';
import type { CevrimiciDurum, EslesmeDurumu } from '../sunucu/cevrimici.ts';

const sn = (x: number) => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;
const json = { 'Content-Type': 'application/json' };

export function CevrimiciPaneli({ seviye, setSeviye, davetEt }: { seviye: SeviyeId; setSeviye: (s: SeviyeId) => void; davetEt: (rumuz: string) => Promise<void> }) {
  const router = useRouter();
  const [durum, setDurum] = useState<CevrimiciDurum | null>(null);
  const [eslesme, setEslesme] = useState<EslesmeDurumu>({ durum: 'yok' });
  const [sayac, setSayac] = useState(0);
  const [menu, setMenu] = useState<string | null>(null);
  const [mesaj, setMesaj] = useState<string | null>(null);

  const listeYenile = useCallback(async () => {
    try { const r = await fetch('/api/cevrimici', { cache: 'no-store' }); if (r.ok) setDurum(await r.json()); } catch { /* sonraki turda */ }
  }, []);
  useEffect(() => {
    void listeYenile();
    const t = setInterval(() => { if (!document.hidden) void listeYenile(); }, 15000);
    return () => clearInterval(t);
  }, [listeYenile]);

  // Eşleşme bekleniyor: 2 sn'de bir sor, eşleşince maça geç
  useEffect(() => {
    if (eslesme.durum !== 'bekliyor') return;
    const t = setInterval(async () => {
      setSayac((x) => x + 2);
      try {
        const r = await fetch('/api/eslesme', { cache: 'no-store' });
        const v: EslesmeDurumu = await r.json();
        if (v.durum === 'eslesti') router.push(`/mac/${v.macId}`);
        else if (v.durum === 'yok') setEslesme(v);
      } catch { /* sonraki turda */ }
    }, 2000);
    // Sayfadan çıkarsa kuyruktan düş
    const cik = () => navigator.sendBeacon?.('/api/eslesme?iptal=1');
    window.addEventListener('pagehide', cik);
    return () => { clearInterval(t); window.removeEventListener('pagehide', cik); };
  }, [eslesme.durum, router]);

  const ara = async () => {
    setMesaj(null); setSayac(0);
    const r = await fetch('/api/eslesme', { method: 'POST', headers: json, body: JSON.stringify({ seviye }) });
    const v = await r.json();
    if (!r.ok) { setMesaj(v.hata ?? 'Şu an aranamıyor.'); return; }
    if (v.durum === 'eslesti') router.push(`/mac/${v.macId}`); else setEslesme(v);
  };
  const vazgec = async () => { await fetch('/api/eslesme', { method: 'DELETE' }); setEslesme({ durum: 'yok' }); };
  const gorunurluk = async (gorun: boolean) => {
    const r = await fetch('/api/cevrimici', { method: 'POST', headers: json, body: JSON.stringify({ gorun }) });
    if (r.ok) setDurum(await r.json());
  };
  const engelle = async (rumuz: string) => {
    setMenu(null);
    const r = await fetch('/api/engelle', { method: 'POST', headers: json, body: JSON.stringify({ rumuz }) });
    setMesaj(r.ok ? `${rumuz} engellendi. Artık sana davet gönderemez ve listende görünmez.` : 'Engellenemedi, tekrar dene.');
    void listeYenile();
  };

  return (
    <>
      <section className="kart rastgele-kart" aria-labelledby="rastgele-b">
        {eslesme.durum === 'bekliyor' ? (
          <div className="rastgele-bekle" role="status">
            <Maskot hal="dusunuyor" boyut={70} />
            <div style={{ flex: 1 }}>
              <h2 id="rastgele-b" style={{ margin: 0 }}>Rakip aranıyor…</h2>
              <p className="kart-alt" style={{ margin: '4px 0 0' }}>{SEVIYE_UI[seviye].ad} seviyesinde bekleyen biri çıkınca maç kendiliğinden başlar. <span className="sure-yazi">{sn(sayac)}</span></p>
              {sayac >= 60 && <p className="kart-alt" style={{ margin: '4px 0 0' }}>Şu an bu seviyede kimse yok gibi; başka bir seviye deneyebilir ya da aşağıdan birini davet edebilirsin.</p>}
            </div>
            <button type="button" className="ikincil-btn" onClick={() => void vazgec()}>Vazgeç</button>
          </div>
        ) : (
          <>
            <h2 id="rastgele-b">Rastgele rakip bul</h2>
            <p className="kart-alt">Seviyeni seç; aynı seviyede maç arayan biriyle hemen eşleşirsin.</p>
            <div className="rastgele-satir">
              <select aria-label="Seviye" value={seviye} onChange={(e) => setSeviye(e.target.value as SeviyeId)}>
                {SEVIYE_SIRASI.map((s) => <option key={s} value={s}>{SEVIYE_UI[s].ad}</option>)}
              </select>
              <button type="button" className="ana-btn" onClick={() => void ara()}>Rakip bul</button>
            </div>
          </>
        )}
      </section>

      <section className="kart" aria-labelledby="cevrimici-b">
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
          <h2 id="cevrimici-b" style={{ margin: 0 }}><span className="cv-nokta" aria-hidden="true" />Şu an çevrimiçi{durum ? ` (${durum.toplam})` : ''}</h2>
          <span className="kart-alt" style={{ margin: 0 }}>Davetler {SEVIYE_UI[seviye].ad} seviyesinde gider</span>
        </div>
        {mesaj && <p className="bilgi" role="status" style={{ margin: '10px 0 0' }}>{mesaj}</p>}
        {!durum ? <p className="kart-alt">Yükleniyor…</p> : durum.liste.length === 0 ? (
          <p className="bos-durum" style={{ marginTop: 10 }}><Maskot hal="dusunuyor" boyut={48} />Şu an maç yapmayan çevrimiçi kimse yok. Rastgele rakip arayabilir ya da arkadaşını rumuzuyla davet edebilirsin.</p>
        ) : (
          <ul className="cv-liste">
            {durum.liste.map((o) => (
              <li key={o.rumuz}>
                <span className="cv-avatar" aria-hidden="true">{o.rumuz.charAt(0).toUpperCase()}</span>
                <span className="cv-ad">{o.rumuz}</span>
                <button type="button" className="btn-mavi" onClick={() => void davetEt(o.rumuz)}>Davet et</button>
                <div className="cv-menu">
                  <button type="button" className="cv-daha" aria-label={`${o.rumuz} için seçenekler`} aria-expanded={menu === o.rumuz} onClick={() => setMenu(menu === o.rumuz ? null : o.rumuz)}>⋯</button>
                  {menu === o.rumuz && <div className="cv-acilir">
                    <button type="button" className="olumlu" onClick={async () => { setMenu(null); const h = await arkadasEkleIstek(o.rumuz); setMesaj(h ?? `${o.rumuz} arkadaşlarına eklendi.`); }}>Arkadaş ekle</button>
                    <button type="button" onClick={() => void engelle(o.rumuz)}>Engelle</button>
                  </div>}
                </div>
              </li>
            ))}
          </ul>
        )}
        {durum && (
          <label className="cv-gorun">
            <input type="checkbox" checked={durum.gorunur} onChange={(e) => void gorunurluk(e.target.checked)} />
            <span>Listede görün ve davet al <small>(yalnızca rumuzun görünür)</small></span>
          </label>
        )}
      </section>
    </>
  );
}
