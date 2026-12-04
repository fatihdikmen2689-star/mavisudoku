'use client';
import { useCallback, useEffect, useState } from 'react';
import type { Arkadas } from '../sunucu/arkadas.ts';

/** Başka yerlerden (çevrimiçi listesi, rakipler) arkadaş eklemek için; liste kendini yeniler */
export async function arkadasEkleIstek(rumuz: string): Promise<string | null> {
  const r = await fetch('/api/arkadas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rumuz }) });
  const v = await r.json().catch(() => ({}));
  if (!r.ok) return v.hata ?? 'Eklenemedi, tekrar dene.';
  window.dispatchEvent(new Event('ms-arkadas'));
  return null;
}

export function ArkadasListesi({ davetEt, bekle }: { davetEt: (rumuz: string) => Promise<void>; bekle: boolean }) {
  const [liste, setListe] = useState<Arkadas[] | null>(null);
  const [yeni, setYeni] = useState('');
  const [mesaj, setMesaj] = useState<{ tur: 'hata' | 'iyi'; metin: string } | null>(null);
  const [menu, setMenu] = useState<string | null>(null);

  const yenile = useCallback(async () => {
    try { const r = await fetch('/api/arkadas', { cache: 'no-store' }); if (r.ok) setListe(await r.json()); } catch { /* sonra */ }
  }, []);
  useEffect(() => {
    void yenile();
    const t = setInterval(() => { if (!document.hidden) void yenile(); }, 20_000);
    const dinle = () => void yenile();
    window.addEventListener('ms-arkadas', dinle);
    return () => { clearInterval(t); window.removeEventListener('ms-arkadas', dinle); };
  }, [yenile]);

  const ekle = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = yeni.trim();
    if (!r) return;
    const hata = await arkadasEkleIstek(r);
    setMesaj(hata ? { tur: 'hata', metin: hata } : { tur: 'iyi', metin: `${r.replace(/^@/, '')} arkadaşlarına eklendi.` });
    if (!hata) setYeni('');
  };
  const kaldir = async (r: string) => {
    setMenu(null);
    await fetch(`/api/arkadas?rumuz=${encodeURIComponent(r)}`, { method: 'DELETE' });
    setMesaj({ tur: 'iyi', metin: `${r} listenden çıkarıldı.` });
    void yenile();
  };

  const cevrimici = liste?.filter((a) => a.cevrimici).length ?? 0;
  return (
    <section className="kart" aria-labelledby="ark-b" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <h2 id="ark-b" style={{ margin: 0 }}>Arkadaşların</h2>
        {liste && liste.length > 0 && <span className="kart-alt" style={{ margin: 0 }}>{cevrimici} çevrimiçi</span>}
      </div>
      <form className="ark-ekle" onSubmit={(e) => void ekle(e)}>
        <label htmlFor="ark-rumuz" className="gorunmez">Arkadaşının rumuzu</label>
        <input id="ark-rumuz" value={yeni} onChange={(e) => setYeni(e.target.value)} placeholder="Rumuzla arkadaş ekle" autoComplete="off" maxLength={30} />
        <button type="submit" className="ikincil-btn">Ekle</button>
      </form>
      {mesaj && <p className={mesaj.tur === 'hata' ? 'uyari' : 'bilgi'} role="status" style={{ margin: 0 }}>{mesaj.metin}</p>}
      {liste === null ? null : liste.length === 0 ? (
        <p style={{ margin: 0, color: 'var(--soluk)', fontSize: 14.5 }}>Henüz arkadaş eklemedin. Rumuzla ekleyebilir ya da rakiplerinin yanındaki "Arkadaş ekle"ye dokunabilirsin.</p>
      ) : (
        <ul className="ark-liste">
          {liste.map((a) => (
            <li key={a.rumuz} className="ark-satir">
              <span className={`ark-nokta${a.cevrimici ? ' acik' : ''}`} aria-hidden="true" />
              <span className="ark-ad">{a.rumuz}</span>
              <span className="ark-durum">{a.macta ? 'Maçta' : a.cevrimici ? 'Çevrimiçi' : 'Çevrimdışı'}</span>
              <button type="button" className="btn-mavi" disabled={bekle || a.macta} onClick={() => void davetEt(a.rumuz)}
                title={a.cevrimici ? undefined : 'Çevrimdışı; bildirimleri açıksa davetin ona bildirim olarak gider'}>Davet et</button>
              <div className="cv-menu">
                <button type="button" className="cv-daha" aria-label={`${a.rumuz} için diğer seçenekler`} aria-expanded={menu === a.rumuz} onClick={() => setMenu(menu === a.rumuz ? null : a.rumuz)}>⋯</button>
                {menu === a.rumuz && <div className="cv-acilir"><button type="button" onClick={() => void kaldir(a.rumuz)}>Listeden çıkar</button></div>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
