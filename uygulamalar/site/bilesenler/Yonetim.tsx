'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const gonder = (govde: object) => fetch('/api/yonetim', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) }).then((x) => x.json()).catch(() => ({ hata: 'Bağlantı hatası.' }));

export function YonetimGiris({ kapali }: { kapali: boolean }) {
  const router = useRouter();
  const [sifre, setSifre] = useState('');
  const [hata, setHata] = useState('');
  const gir = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await gonder({ islem: 'giris', sifre });
    if (r.hata) setHata(r.hata); else router.refresh();
  };
  return (
    <form onSubmit={gir} className="kart" style={{ padding: 32, maxWidth: 420, display: 'grid', gap: 14 }}>
      <h1 className="h3">Yönetim paneli</h1>
      {kapali ? <p className="uyari">Panel kapalı. Sunucuda YONETIM_SIFRESI (en az 10 karakter) ayarlanmalı.</p> : <>
        <label className="alan">Şifre<input type="password" value={sifre} onChange={(e) => setSifre(e.target.value)} autoComplete="current-password" autoFocus /></label>
        <button type="submit" className="dugme" style={{ justifySelf: 'start' }}>Giriş</button>
        {hata && <p role="alert" style={{ color: 'var(--kirmizi)' }}>{hata}</p>}
      </>}
    </form>
  );
}

export function Cikis() {
  const router = useRouter();
  return <button type="button" className="dugme dugme-gri dugme-kucuk" onClick={async () => { await gonder({ islem: 'cikis' }); router.refresh(); }}>Çıkış</button>;
}

/** Satır işlemi: onay ister, sonra sayfayı yeniler */
export function Islem({ islem, id, etiket, onay, rumuz }: { islem: 'sonucSil' | 'oyuncuSil' | 'rumuz' | 'sikayetKapat' | 'sikayetAc' | 'hataKapat' | 'hataAc'; id: string | number; etiket: string; onay?: string; rumuz?: string }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  const calis = async () => {
    let ek: object = {};
    if (islem === 'rumuz') {
      const yeni = window.prompt('Yeni rumuz', rumuz ?? '');
      if (!yeni || yeni === rumuz) return;
      ek = { rumuz: yeni };
    } else if (onay && !window.confirm(onay)) return;
    setBekle(true);
    const r = await gonder({ islem, id, ...ek });
    setBekle(false);
    if (r.hata) window.alert(r.hata); else router.refresh();
  };
  return <button type="button" className="yon-islem" onClick={calis} disabled={bekle}>{etiket}</button>;
}
